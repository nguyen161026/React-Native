import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { styles } from '../styles';

export default function DetailModal({ place, onClose }) {
  return (
    <Modal visible={!!place} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          {place && (
            <>
              <Text style={styles.modalCategory}>
                {place.category} · ★ {place.rating}
              </Text>
              <Text style={styles.modalTitle}>{place.name}</Text>
              <Text style={styles.modalDesc}>{place.desc}</Text>
              <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.85}>
                <Text style={styles.closeBtnText}>Đóng</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}