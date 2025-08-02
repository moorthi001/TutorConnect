import { Text, View } from "react-native";
import StudentRegistration from "@/components/forms/StudentRegistration";

export default function Registration() {
  return (
    <View  style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
       <StudentRegistration />
    </View>
  );
}
