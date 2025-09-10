import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import JournalScreen from "../screens/JournalScreen";
import ProfileScreen from "../screens/ProfileScreen";
import FeedScreen from "../screens/FeedScreen";
import PacksScreen from "../screens/PacksScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = "compass";
            if (route.name === "Home") iconName = "compass";
            else if (route.name === "Journal") iconName = "book";
            else if (route.name === "Profile") iconName = "person";
            else if (route.name === "Feed") iconName = "people";
            else if (route.name === "Packs") iconName = "gift";
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Journal" component={JournalScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
        <Tab.Screen name="Feed" component={FeedScreen} />
        <Tab.Screen name="Packs" component={PacksScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
