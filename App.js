import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import AcademicsScreen from './src/screens/AcademicsScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import NoticesScreen from './src/screens/NoticesScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ExamScheduleScreen from './src/screens/ExamScheduleScreen';
import FeesScreen from './src/screens/FeesScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import IntroductionScreen from './src/screens/IntroductionScreen';
import SchemeInfoScreen from './src/screens/SchemeInfoScreen';
import TrainingScreen from './src/screens/TrainingScreen';
import PlacementInfoScreen from './src/screens/PlacementInfoScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Introduction" 
        component={IntroductionScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="SchemeInfo" 
        component={SchemeInfoScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Training" 
        component={TrainingScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="PlacementInfo" 
        component={PlacementInfoScreen} 
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

function AcademicsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="AcademicsMain" 
        component={AcademicsScreen} 
        options={{ title: 'Academics' }}
      />
      <Stack.Screen 
        name="ExamSchedule" 
        component={ExamScheduleScreen} 
        options={{ title: 'Exam Schedule' }}
      />
      <Stack.Screen 
        name="Fees" 
        component={FeesScreen} 
        options={{ title: 'Fee Details' }}
      />
      <Stack.Screen 
        name="Library" 
        component={LibraryScreen} 
        options={{ title: 'Library Services' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#1e3a8a" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Academics') {
              iconName = focused ? 'school' : 'school-outline';
            } else if (route.name === 'Results') {
              iconName = focused ? 'trophy' : 'trophy-outline';
            } else if (route.name === 'Notices') {
              iconName = focused ? 'notifications' : 'notifications-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#1e3a8a',
          tabBarInactiveTintColor: 'gray',
          headerStyle: {
            backgroundColor: '#1e3a8a',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeStack} 
          options={{ 
            title: 'RTMNU मुख्य',
            headerShown: false 
          }}
        />
        <Tab.Screen 
          name="Academics" 
          component={AcademicsStack} 
          options={{ 
            title: 'शैक्षणिक',
            headerShown: false 
          }}
        />
        <Tab.Screen 
          name="Results" 
          component={ResultsScreen} 
          options={{ title: 'परिणाम' }}
        />
        <Tab.Screen 
          name="Notices" 
          component={NoticesScreen} 
          options={{ title: 'सूचना' }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ title: 'प्रोफाइल' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
