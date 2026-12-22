import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import EventHistoryCard from './components/EventHistoryCard';

function formatTime(date = new Date()) {
  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function App() {
  const appStateRef = useRef(AppState.currentState);
  const lastBackgroundRef = useRef(null);
  const lastNetKeyRef = useRef('');

  const [appState, setAppState] = useState(AppState.currentState);
  const [isConnected, setIsConnected] = useState(true);
  const [isInternetReachable, setIsInternetReachable] = useState(null);
  const [connectionType, setConnectionType] = useState('unknown');
  const [lastBackgroundAt, setLastBackgroundAt] = useState('--:--:--');
  const [lastForegroundAt, setLastForegroundAt] = useState('--:--:--');
  const [events, setEvents] = useState([]);

  const pushEvent = (label, detail) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label,
      detail,
      time: formatTime(),
    };
    setEvents((prev) => [entry, ...prev].slice(0, 5));
  };

  const applyNetState = (state, forceLog = false) => {
    const connected = Boolean(state.isConnected);
    const type = state.type || 'unknown';
    const reachable = state.isInternetReachable ?? null;
    const key = `${connected}|${type}|${reachable}`;

    setIsConnected(connected);
    setConnectionType(type);
    setIsInternetReachable(reachable);

    if (forceLog || key !== lastNetKeyRef.current) {
      lastNetKeyRef.current = key;
      const reachText =
        reachable === null ? 'chưa rõ' : reachable ? 'có internet' : 'không tới internet';
      pushEvent(
        connected ? 'Có kết nối mạng' : 'Mất kết nối mạng',
        `Loại: ${type} · ${reachText}`
      );
    }
  };

  useEffect(() => {
    const appSub = AppState.addEventListener('change', (nextState) => {
      const prevState = appStateRef.current;
      const nowStr = formatTime();

      if (
        (prevState === 'active' || prevState === 'inactive') &&
        (nextState === 'background' || nextState === 'inactive')
      ) {
        if (nextState === 'background') {
          lastBackgroundRef.current = Date.now();
          setLastBackgroundAt(nowStr);
          pushEvent('Chuyển sang Background', `Từ ${prevState} -> ${nextState}`);
        }
      }

      if (nextState === 'active' && prevState !== 'active') {
        setLastForegroundAt(nowStr);
        const bgDuration = lastBackgroundRef.current
          ? ` (vắng ${Math.max(0, Math.round((Date.now() - lastBackgroundRef.current) / 1000))}s)`
          : '';
        pushEvent('Quay lại Foreground', `Từ ${prevState} -> active${bgDuration}`);
      }

      appStateRef.current = nextState;
      setAppState(nextState);
    });

    NetInfo.fetch().then((state) => applyNetState(state, true));

    const netSub = NetInfo.addEventListener((state) => {
      applyNetState(state, false);
    });

    return () => {
      appSub.remove();
      netSub();
    };
  }, []);

  const networkColor = isConnected ? '#16a34a' : '#dc2626';
  const networkBg = isConnected ? '#dcfce7' : '#fee2e2';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>DeviceStateApp</Text>
          <Text style={styles.subtitle}>Giám sát AppState & kết nối mạng theo thời gian thực</Text>
        </View>

        <View style={[styles.statusCard, { backgroundColor: networkBg, borderColor: networkColor }]}>
          <View style={styles.badgeRow}>
            <View style={[styles.dot, { backgroundColor: networkColor }]} />
            <Text style={[styles.netTitle, { color: networkColor }]}>
              {isConnected ? 'Đang có kết nối mạng' : 'Mất kết nối mạng'}
            </Text>
          </View>
          <Text style={styles.meta}>Loại kết nối: {connectionType}</Text>
          <Text style={styles.meta}>
            Kiểm tra internet:{' '}
            {isInternetReachable === null
              ? 'Không xác định'
              : isInternetReachable
              ? 'Đạt'
              : 'Bị chặn / không đạt'}
          </Text>
          <Text style={styles.meta}>Trạng thái ứng dụng: {appState}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Mốc thời gian vòng đời</Text>
          <Text style={styles.meta}>Chuyển sang background: {lastBackgroundAt}</Text>
          <Text style={styles.meta}>Quay lại foreground: {lastForegroundAt}</Text>
        </View>

        <EventHistoryCard events={events} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#eef6f3',
  },
  container: {
    padding: 16,
    gap: 14,
  },
  header: {
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#cbd5e1',
  },
  statusCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  netTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  meta: {
    fontSize: 14,
    color: '#334155',
    marginTop: 3,
  },
});