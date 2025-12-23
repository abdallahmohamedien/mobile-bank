import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import tw from 'twrnc';

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: tw`bg-white border-t-0 h-20 pb-5 shadow-lg`,
        tabBarActiveTintColor: '#3B82F6',
      }}
    >
      <Tabs.Screen
        name="index" // يفتح ملف index.jsx
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Feather name="home" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="statistics" // يفتح ملف statistics.jsx
        options={{
          title: 'Stats',
          tabBarIcon: ({ color }) => <Feather name="bar-chart-2" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cards" // يفتح ملف cards.jsx
        options={{
          title: 'Cards',
          tabBarIcon: ({ color }) => <Feather name="credit-card" size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile" // يفتح ملف profile.jsx
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Feather name="user" size={22} color={color} />,
        }}
      />
    </Tabs>
  );
}
export default TabLayout