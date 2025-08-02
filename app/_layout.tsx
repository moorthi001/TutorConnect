import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{headerShown: false}} />
      <Stack.Screen name="login" options={{headerShown: false}} />
      <Stack.Screen name="student/registration" options={{headerShown: true, title: "Student Registration"}} />
      <Stack.Screen name="auth/login" options={{headerShown: true, title: "Login"}} />
    </Stack>
  );
}
