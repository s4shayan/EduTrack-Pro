import { Tabs } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{headerShown:false}}>
        <Tabs.Screen name='home'
        options={{tabBarLabel:'Home',tabBarIcon:({color})=><FontAwesome name="home" size={24} color={color} /> }}
        />
        <Tabs.Screen name='Register'
        options={{tabBarLabel:'Register',tabBarIcon:({color})=><FontAwesome name="user" size={24} color={color} /> }}
        />
        <Tabs.Screen name='Student'
        options={{tabBarLabel:'Student',tabBarIcon:({color})=><FontAwesome name="users" size={24} color={color} /> }}
        />
        
    </Tabs>
  );
}
