import React from 'react';
import { View, StyleSheet } from 'react-native';
import TravelHeader from '../components/TravelHeader';
import ProfileInfo from '../components/ProfileInfo';

export default function ProfileScreen({ navigation, favoriteCount }) {
  return (
    <View style={styles.container}>
      <TravelHeader
        title="Thông tin cá nhân"
        subtitle="Hồ sơ sinh viên"
        onOpenDrawer={() => navigation.openDrawer()}
      />
      <View style={styles.body}>
        <ProfileInfo
          name="A Nguyên"
          className="CD_CNTT18B"
          major="Công nghệ thông tin"
          school="Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang"
          location="Nha Trang, Khánh Hòa"
          favCount={favoriteCount}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  body: { flex: 1, padding: 16, justifyContent: 'center' },
});