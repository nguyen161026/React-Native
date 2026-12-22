import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  AppState,
  Alert,
  Linking,
  Platform,
  StyleSheet,
} from 'react-native';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import TripCard from './components/TripCard';
import { loadTrips, saveTrips } from './storage/tripStorage';
import { calculateDistanceKm, formatCoords, formatDuration } from './utils/geoUtils';
import { COLORS } from './styles/theme';

let fallbackClipboard = '';

async function writeClipboardSafe(text) {
  const value = text || '';
  fallbackClipboard = value;
  try {
    if (Clipboard?.setStringAsync) {
      await Clipboard.setStringAsync(value);
      return;
    }
  } catch (_) {}
  if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
    } catch (_) {}
  }
}

export default function App() {
  const [permissionStatus, setPermissionStatus] = useState('undetermined');
  const [currentLoc, setCurrentLoc] = useState(null);
  const [recordedAt, setRecordedAt] = useState('--:--:--');
  const [isTracking, setIsTracking] = useState(false);
  const [distanceKm, setDistanceKm] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [trips, setTrips] = useState([]);

  const watchRef = useRef(null);
  const pointsRef = useRef([]);
  const startTimeRef = useRef(null);
  const isTrackingRef = useRef(false);
  isTrackingRef.current = isTracking;

  const stopWatcherOnly = () => {
    if (watchRef.current) {
      watchRef.current.remove();
      watchRef.current = null;
    }
  };

  const startWatcher = async () => {
    stopWatcherOnly();
    try {
      watchRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 3000,
          distanceInterval: 5,
        },
        (pos) => {
          const { latitude, longitude, accuracy } = pos.coords;
          setCurrentLoc(pos.coords);
          setRecordedAt(new Date(pos.timestamp).toLocaleTimeString('vi-VN'));

          const prevPoints = pointsRef.current;
          if (prevPoints.length > 0) {
            const last = prevPoints[prevPoints.length - 1];
            const delta = calculateDistanceKm(last.latitude, last.longitude, latitude, longitude);
            if (delta >= 0.003) {
              setDistanceKm((prev) => prev + delta);
            }
          }
          pointsRef.current = [
            ...prevPoints,
            { latitude, longitude, accuracy: accuracy ?? 0 },
          ];
        }
      );
    } catch (_) {
      Alert.alert('Lỗi GPS', 'Không thể theo dõi vị trí trên thiết bị hiện tại.');
    }
  };

  const requestLocationPermission = async (showDeniedAlert = true) => {
    try {
      const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);

      if (status !== 'granted') {
        if (showDeniedAlert) {
          Alert.alert(
            'Từ chối quyền vị trí',
            'GPSApp cần quyền truy cập vị trí để ghi nhận hành trình. Bạn có thể bật lại trong Cài đặt.',
            [
              { text: 'Đóng', style: 'cancel' },
              ...(canAskAgain === false
                ? [{ text: 'Mở Cài đặt', onPress: () => Linking.openSettings() }]
                : []),
            ]
          );
        }
        return false;
      }

      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      setCurrentLoc(pos.coords);
      setRecordedAt(new Date(pos.timestamp).toLocaleTimeString('vi-VN'));
      return true;
    } catch (_) {
      setPermissionStatus('denied');
      if (showDeniedAlert) {
        Alert.alert('Không thể lấy vị trí', 'Vui lòng kiểm tra GPS hoặc quyền vị trí trên thiết bị.');
      }
      return false;
    }
  };

  useEffect(() => {
    let mounted = true;

    (async () => {
      const saved = await loadTrips();
      if (mounted) setTrips(saved);
      await requestLocationPermission(false);
    })();

    const appStateSub = AppState.addEventListener('change', async (nextState) => {
      if (nextState !== 'active') {
        stopWatcherOnly();
      } else if (isTrackingRef.current) {
        await startWatcher();
      }
    });

    return () => {
      mounted = false;
      appStateSub.remove();
      stopWatcherOnly();
    };
  }, []);

  useEffect(() => {
    if (!isTracking) return;
    const timer = setInterval(() => {
      setDurationSec((d) => d + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isTracking]);

  const handleStartTrip = async () => {
    const granted = await requestLocationPermission(true);
    if (!granted) return;

    pointsRef.current = currentLoc
      ? [
          {
            latitude: currentLoc.latitude,
            longitude: currentLoc.longitude,
            accuracy: currentLoc.accuracy ?? 0,
          },
        ]
      : [];
    startTimeRef.current = new Date();
    setDistanceKm(0);
    setDurationSec(0);
    setIsTracking(true);
    await startWatcher();
  };

  const handleStopTrip = async () => {
    stopWatcherOnly();
    setIsTracking(false);

    const endTime = new Date();
    const pts = pointsRef.current;
    const avgAccuracy =
      pts.length > 0
        ? Math.round(pts.reduce((sum, p) => sum + (p.accuracy || 0), 0) / pts.length)
        : 0;

    const newTrip = {
      id: String(Date.now()),
      title: `Hành trình ${new Date().toLocaleDateString('vi-VN')}`,
      startTime: startTimeRef.current
        ? startTimeRef.current.toLocaleTimeString('vi-VN')
        : '--:--:--',
      endTime: endTime.toLocaleTimeString('vi-VN'),
      durationSec,
      distanceKm,
      pointsCount: pts.length,
      avgAccuracy,
    };

    const nextTrips = [newTrip, ...trips];
    setTrips(nextTrips);
    await saveTrips(nextTrips);
    Alert.alert('Đã lưu hành trình', `Quãng đường: ${distanceKm.toFixed(2)} km`);
  };

  const handleCopyTrip = async (trip) => {
    const summary = [
      `GPSApp - ${trip.title}`,
      `Thời gian: ${trip.startTime} -> ${trip.endTime} (${formatDuration(trip.durationSec)})`,
      `Quãng đường: ${Number(trip.distanceKm || 0).toFixed(2)} km`,
      `Số điểm GPS: ${trip.pointsCount ?? 0} · Độ chính xác TB: ±${trip.avgAccuracy ?? 0} m`,
    ].join('\n');

    await writeClipboardSafe(summary);
    Alert.alert('Đã sao chép', 'Thông tin hành trình đã được lưu vào Clipboard.');
  };

  const handleDeleteTrip = (id) => {
    Alert.alert('Xác nhận xóa', 'Bạn có chắc muốn xóa hành trình này?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          const nextTrips = trips.filter((t) => t.id !== id);
          setTrips(nextTrips);
          await saveTrips(nextTrips);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>GPSApp — Nhật ký hành trình</Text>

      <View style={styles.panel}>
        <Text style={styles.status}>
          Quyền vị trí: {permissionStatus === 'granted' ? 'Đã cấp quyền' : 'Chưa cấp / Từ chối'}
        </Text>
        <Text style={styles.rowText}>Tọa độ hiện tại: {formatCoords(currentLoc)}</Text>
        <Text style={styles.rowText}>
          Độ chính xác: {currentLoc?.accuracy != null ? `±${Math.round(currentLoc.accuracy)} m` : '--'}
        </Text>
        <Text style={styles.rowText}>Thời gian ghi nhận: {recordedAt}</Text>

        {permissionStatus !== 'granted' && (
          <TouchableOpacity style={styles.permBtn} onPress={() => requestLocationPermission(true)}>
            <Text style={styles.permBtnText}>Cấp lại quyền vị trí</Text>
          </TouchableOpacity>
        )}

        <View style={styles.metrics}>
          <View style={styles.metricBox}>
            <Text style={styles.metricVal}>{distanceKm.toFixed(2)} km</Text>
            <Text style={styles.metricLbl}>Quãng đường</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricVal}>{formatDuration(durationSec)}</Text>
            <Text style={styles.metricLbl}>Thời gian</Text>
          </View>
        </View>

        {!isTracking ? (
          <TouchableOpacity style={styles.startBtn} onPress={handleStartTrip}>
            <Text style={styles.btnText}>Bắt đầu hành trình</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.stopBtn} onPress={handleStopTrip}>
            <Text style={styles.btnText}>Kết thúc hành trình</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.subHeading}>Lịch sử hành trình ({trips.length})</Text>
      <FlatList
        data={trips}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 28 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có hành trình nào được lưu.</Text>
        }
        renderItem={({ item }) => (
          <TripCard trip={item} onCopy={handleCopyTrip} onDelete={handleDeleteTrip} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 12,
  },
  panel: {
    backgroundColor: COLORS.glass,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    marginBottom: 16,
  },
  status: {
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 6,
  },
  rowText: {
    color: COLORS.text,
    fontSize: 14,
    marginBottom: 4,
  },
  permBtn: {
    marginTop: 6,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  permBtnText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  metrics: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 12,
  },
  metricBox: {
    flex: 1,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },
  metricVal: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  metricLbl: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  startBtn: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  stopBtn: {
    backgroundColor: COLORS.danger,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  subHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 10,
  },
  empty: {
    textAlign: 'center',
    color: COLORS.textMuted,
    marginTop: 24,
  },
});