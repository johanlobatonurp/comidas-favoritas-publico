import { createDrawerNavigator } from "@react-navigation/drawer";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MealsStackNavigator from "./MealsStackNavigator";
import FavoritesScreen from "../screens/FavoritesScreen";
import ThemeSelectorScreen from "../screens/ThemeSelectorScreen";
import ChatScreen from "../screens/ChatScreen";
import { useTheme } from "../store/context/theme-context";

const Drawer = createDrawerNavigator();

function MainDrawerNavigator() {
  const { theme } = useTheme();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.primary },
        headerTintColor: theme.white,
        sceneContainerStyle: { backgroundColor: theme.backgroundGray },
        drawerContentStyle: { backgroundColor: theme.backgroundGreenLight },
        drawerInactiveTintColor: theme.textDarkGray,
        drawerActiveTintColor: theme.primary,
        drawerActiveBackgroundColor: theme.accentGreen,
      }}
    >
      <Drawer.Screen
        name="MealsCategories"
        component={MealsStackNavigator}
        options={{
          title: "Comidas Peruanas",
          drawerLabel: "Todas las Comidas",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="restaurant" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="restaurant" size={24} color={theme.white} />
              <Text
                style={{
                  color: theme.white,
                  fontSize: 18,
                  fontWeight: "bold",
                  marginLeft: 8,
                }}
              >
                Comidas Peruanas
              </Text>
            </View>
          ),
        }}
      />
      <Drawer.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          drawerLabel: "Mis Comidas Favoritas",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="heart" size={24} color={theme.white} />
              <Text
                style={{
                  color: theme.white,
                  fontSize: 18,
                  fontWeight: "bold",
                  marginLeft: 8,
                }}
              >
                Mis Comidas Favoritas
              </Text>
            </View>
          ),
        }}
      />
      <Drawer.Screen
        name="ThemeSelector"
        component={ThemeSelectorScreen}
        options={{
          drawerLabel: "Seleccionar Tema",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="color-palette" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="color-palette" size={24} color={theme.white} />
              <Text
                style={{
                  color: theme.white,
                  fontSize: 18,
                  fontWeight: "bold",
                  marginLeft: 8,
                }}
              >
                Seleccionar Tema
              </Text>
            </View>
          ),
        }}
      />
      <Drawer.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          drawerLabel: "Chat",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="chatbubbles" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="chatbubbles" size={24} color={theme.white} />
              <Text
                style={{
                  color: theme.white,
                  fontSize: 18,
                  fontWeight: "bold",
                  marginLeft: 8,
                }}
              >
                Chat
              </Text>
            </View>
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

export default MainDrawerNavigator;
