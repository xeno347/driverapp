import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TasksScreen from '../screens/TasksScreen';
import RequestsScreen from '../screens/RequestsScreen';
import HomeScreen from '../screens/HomeScreen';
import VehiclesScreen from '../screens/VehiclesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import Icon from 'react-native-vector-icons/Feather';
import { View, Text, StyleSheet } from 'react-native';
import useThemeColors from '../theme/useThemeColors';
import ThemeToggle from '../components/ThemeToggle';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  const colors = useThemeColors();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: route.name === 'Profile',
        headerTitle: route.name === 'Profile' ? 'DRIVER PROFILE' : undefined,
        headerTitleStyle: { color: colors.textPrimary, fontWeight: 'bold', textTransform: 'uppercase', fontSize: 16 },
        headerStyle: { backgroundColor: colors.background, borderBottomWidth: 1, borderBottomColor: colors.border },
        headerRight: route.name === 'Profile' ? () => <ThemeToggle /> : undefined,
        tabBarShowLabel: true,
          tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: colors.card,
            borderTopColor: 'transparent',
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 16,
            borderRadius: 32,
            height: 72,
            shadowColor: 'rgba(0,0,0,0.12)',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.12,
            shadowRadius: 16,
            elevation: 16,
          },
        ],
        tabBarIcon: ({ focused }) => {
          let iconName = '';
          let iconSize = 26;
          switch (route.name) {
            case 'Tasks': iconName = 'check-square'; break;
            case 'Requests': iconName = 'inbox'; break;
            case 'Home': iconName = 'home'; iconSize = 34; break;
            case 'Vehicles': iconName = 'truck'; break;
            case 'Profile': iconName = 'user'; break;
          }
          if (route.name === 'Home') {
            return (
              <View style={styles.homeButtonWrapper}>
                <View style={[
                  styles.homeButton,
                  {
                    backgroundColor: colors.background,
                    borderWidth: 4,
                    borderColor: colors.primary,
                  },
                ]}>
                  <Icon name={iconName} size={iconSize} color={colors.primary} />
                </View>
              </View>
            );
          }
          return <Icon name={iconName} size={iconSize} color={focused ? colors.primary : colors.textMuted} />;
        },
        tabBarLabel: ({ focused }) => {
          let label = route.name;
          if (route.name === 'Home') return null;
          return (
            <Text style={{
              color: focused ? colors.primary : colors.textSecondary,
              fontSize: 13,
              fontWeight: focused ? 'bold' : 'normal',
              marginBottom: 4,
              letterSpacing: 0.5,
              textTransform: 'uppercase',
            }}>{label}</Text>
          );
        },
      })}
      initialRouteName="Home"
    >
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Requests" component={RequestsScreen} />
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Vehicles" component={VehiclesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    // Overridden by screenOptions for Figma style
  },
  homeButtonWrapper: {
    position: 'absolute',
    top: -32,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: 72,
    height: 72,
    zIndex: 10,
  },
  homeButton: {
    backgroundColor: undefined,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(0,0,0,0.16)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 16,
    borderWidth: 3,
    borderColor: undefined,
  },
  homeButtonActive: {
    backgroundColor: undefined,
    borderColor: undefined,
  },
});

export default MainTabNavigator;
