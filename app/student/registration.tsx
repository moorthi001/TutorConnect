import StudentRegistration from "@/components/forms/StudentRegistration";
import { View } from "react-native";

export default function Registration() {
  return (
    <View  style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
       <StudentRegistration />
    </View>
  );
}
