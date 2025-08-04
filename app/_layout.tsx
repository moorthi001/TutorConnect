import Header from "@/components/common/Header";
import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{
        headerShown: true,
        headerBackTitle: '',
        title: '',
        header: () => <Header />,
        headerStyle: { backgroundColor: 'lightblue' }
      }} />
      <Stack.Screen name="login" options={{headerShown: false, headerBackTitle: ""}} />
      <Stack.Screen name="student/registration" options={{headerShown: true, headerBackTitle: "back", title: "Student Registration"}} />
      <Stack.Screen name="auth/login" options={{headerShown: true, headerBackTitle: "back", title: "Login"}} />
    </Stack>
  );
}
