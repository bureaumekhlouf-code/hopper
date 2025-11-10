import React, { useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { checkAuth } from '../store/slices/authSlice';
import SplashScreen from '../screens/auth/SplashScreen';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, loading } = useAppSelector(s => s.auth);

  useEffect(()=>{ dispatch(checkAuth()); }, [dispatch]);

  if (loading) return <SplashScreen />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? <Stack.Screen name="Main" component={MainNavigator}/> : <Stack.Screen name="Auth" component={AuthNavigator}/>}
    </Stack.Navigator>
  );
}
