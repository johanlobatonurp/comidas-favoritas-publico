import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import MainDrawerNavigator from "./navigation/MainDrawerNavigator";
import FloatingChatButton from "./components/FloatingChatButton";

// React Context API
import FavoriteContextProvider from "./store/context/favorite-context";
import ThemeProvider from "./store/context/theme-context";

// Redux Toolkit
//import { Provider } from "react-redux";
//import { store } from "./store/redux/favorite-redux";

export default function App() {
  return (
    <>
      <StatusBar style="white" />
      <ThemeProvider>
        <FavoriteContextProvider>
          {/*<Provider store={store}> //Redux */}
          <NavigationContainer>
            <View style={{ flex: 1 }}>
              <MainDrawerNavigator />
              <FloatingChatButton />
            </View>
          </NavigationContainer>
          {/* </Provider> */}
        </FavoriteContextProvider>
      </ThemeProvider>
    </>
  );
}
