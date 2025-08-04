import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { Tabs } from "expo-router";
import TabIcon from "../../components/tabs/TabIcon";


export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          borderRadius: 0,
          marginHorizontal: 10,
          marginBottom: 40 ,
          position: 'absolute',
          height: 52,
          overflow: 'hidden',
          borderWidth: 1,
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
          shadowColor: '#030017',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 5,
          elevation: 8,
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#030017',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarItemStyle: {
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 5,
        },
      }}
    >
      <Tabs.Screen name="index" options={{
        headerShown: false,
        title: "Home",
        tabBarIcon: ({ focused }) => (
          <TabIcon
            IconComponent={Feather}
            name="home"
            title = "Home"
            focused = { focused }
            size={ 26}
        />
        ),
      }} />
      <Tabs.Screen name="search" options={{
        headerShown: false,
        title: "Search",

        tabBarIcon: ({ focused }) => (
          <TabIcon
            IconComponent={Feather}
            name="search"
            title = "Search"
            focused = { focused }
            size={ 26}
        />
        ),
      }} />
      <Tabs.Screen name="chat" options={{
        headerShown: false,
        title: "Chat",
        tabBarIcon: ({ focused }) => (
          <TabIcon
            IconComponent={Ionicons}
            name="chatbubble-ellipses-outline"
            focused={focused}
            title = "Chat"
        size = { 24}
          />
        ),
      }} />

      <Tabs.Screen name="profile" options={{
        headerShown: false,
        title: "Profile",
        tabBarIcon: ({ focused }) => (
          <TabIcon
            IconComponent={SimpleLineIcons}
            title = "Profile"
            name = "people"
            focused={ focused }
            size={ 24}
        />
        ),
      }} />
    </Tabs>
  );
} 