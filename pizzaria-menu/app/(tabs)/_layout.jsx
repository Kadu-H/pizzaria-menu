import { Tabs } from 'expo-router';
import { Pizza, Coffee } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#d32f2f',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarActiveTintColor: '#d32f2f',
        tabBarInactiveTintColor: '#757575',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Pizzaria Delícia',
          tabBarLabel: 'Pizzas',
          tabBarIcon: ({ size, color }) => (
            <Pizza size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bebidas"
        options={{
          title: 'Bebidas',
          tabBarLabel: 'Bebidas',
          tabBarIcon: ({ size, color }) => (
            <Coffee size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}