// Decides which screens to show: Login when logged out, the four tabs when logged in.
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import CheckMessageScreen from "../screens/CheckMessageScreen";
import ReportScreen from "../screens/ReportScreen";
import FeedScreen from "../screens/FeedScreen";
import ReportDetailsScreen from "../screens/ReportDetailsScreen";
import { colors } from "../theme";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Home: "search",
  Message: "chatbubble-ellipses-outline",
  Report: "flag-outline",
  Feed: "list-outline",
};

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: colors.primary, background: colors.background },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 13, fontWeight: "600" },
        headerTitleStyle: { fontWeight: "700" },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "ScamShield", tabBarLabel: "Check" }} />
      <Tab.Screen name="Message" component={CheckMessageScreen} options={{ title: "Check a message", tabBarLabel: "Message" }} />
      <Tab.Screen name="Report" component={ReportScreen} options={{ title: "Report a scam", tabBarLabel: "Report" }} />
      <Tab.Screen name="Feed" component={FeedScreen} options={{ title: "Scam feed", tabBarLabel: "Feed" }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, initializing } = useAuth();

  // While Firebase checks whether someone is already logged in, show a spinner.
  if (initializing) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen name="Tabs" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="ReportDetails" component={ReportDetailsScreen} options={{ title: "Report details", headerBackTitle: "Back" }} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
