import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import MainDrawerNavigator from "./navigation/MainDrawerNavigator";
import FloatingChatButton from "./components/FloatingChatButton";
import ThemeProvider from "./store/context/theme-context";

export default function App() {
  return (
    <>
      <StatusBar style="white" />
      <ThemeProvider>
        <NavigationContainer>
          <View style={{ flex: 1 }}>
            <MainDrawerNavigator />
            <FloatingChatButton />
          </View>
        </NavigationContainer>
      </ThemeProvider>
    </>
  );
}