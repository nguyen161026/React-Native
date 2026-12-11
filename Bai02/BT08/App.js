import React, { useState } from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen, { DESTINATIONS } from './screens/HomeScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import ProfileScreen from './screens/ProfileScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  const [favorites, setFavorites] = useState(['1', '2']);

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  function MainTabs() {
    return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#0F766E',
          tabBarInactiveTintColor: '#64748B',
          tabBarIcon: ({ color }) => {
            const icons = {
              Home: '🧭',
              Favorites: '❤️',
              Profile: '👤',
            };
            return <Text style={{ fontSize: 18, color }}>{icons[route.name]}</Text>;
          },
        })}
      >
        <Tab.Screen name="Home" options={{ title: 'Trang chủ' }}>
          {(props) => (
            <HomeScreen
              {...props}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Favorites" options={{ title: 'Yêu thích' }}>
          {(props) => (
            <FavoritesScreen
              {...props}
              destinations={DESTINATIONS}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Profile" options={{ title: 'Cá nhân' }}>
          {(props) => (
            <ProfileScreen {...props} favoriteCount={favorites.length} />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0F766E' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detail"
          options={{ title: 'Chi tiết địa điểm' }}
        >
          {(props) => (
            <DetailScreen
              {...props}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}