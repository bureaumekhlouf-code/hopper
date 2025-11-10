import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
const Tab = createBottomTabNavigator();
function Placeholder(){ return <Text>Placeholder</Text>; }
export default function MainNavigator(){
  return (
    <Tab.Navigator screenOptions={{ headerShown:false }}>
      <Tab.Screen name="Home" component={Placeholder}/>
      <Tab.Screen name="Report" component={Placeholder}/>
      <Tab.Screen name="Profile" component={Placeholder}/>
    </Tab.Navigator>
  );
}
