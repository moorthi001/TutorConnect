import { Text, View } from "react-native";
import HomeComponent from "../../components/home";

export default function Index() {
  return (
    <View  style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
       <HomeComponent />
    </View>
  );
}
