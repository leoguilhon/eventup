import "react-native-gesture-handler";
import React from "react";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider, useAuth } from "./src/state/auth/AuthContext";

import HomeScreen from "./src/screens/HomeScreen";
import TeamScreen from "./src/screens/TeamScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import MyEventsScreen from "./src/screens/MyEventsScreen";
import ProfilePhotoScreen from "./src/screens/ProfilePhotoScreen"; // 👈 novo

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function PublicTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#0b162f", borderTopColor: "rgba(255,255,255,0.08)" },
        tabBarActiveTintColor: "#6FB8FF",
        tabBarInactiveTintColor: "rgba(255,255,255,0.7)",
      }}
    >
      <Tab.Screen name="Eventos" component={HomeScreen} />
      <Tab.Screen name="Nossa Equipe" component={TeamScreen} />
    </Tab.Navigator>
  );
}

function PrivateTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#0b162f", borderTopColor: "rgba(255,255,255,0.08)" },
        tabBarActiveTintColor: "#6FB8FF",
        tabBarInactiveTintColor: "rgba(255,255,255,0.7)",
      }}
    >
      <Tab.Screen name="Eventos" component={HomeScreen} />
      <Tab.Screen name="Meus Eventos" component={MyEventsScreen} />
      <Tab.Screen name="Nossa Equipe" component={TeamScreen} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#07172e" },
        headerTintColor: "#e8f2ff",
      }}
    >
      <Stack.Screen name="Tabs" component={isAuthenticated ? PrivateTabs : PublicTabs} options={{ headerShown: false }} />

      {/* Auth */}
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Entrar" }} />
      <Stack.Screen name="Cadastro" component={RegisterScreen} options={{ title: "Cadastro" }} />

      {/* Interno: foto de perfil */}
      <Stack.Screen
        name="FotoPerfil"
        component={ProfilePhotoScreen}
        options={{ title: "Foto de Perfil" }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <StatusBar barStyle="light-content" />
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
