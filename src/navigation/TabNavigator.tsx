import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View } from "react-native";
import { ScheduleScreen } from "@/screens/ScheduleScreen";
import { DrinksScreen } from "@/screens/DrinksScreen";
import { SocialScreen } from "@/screens/SocialScreen";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { useAuth } from "@/context/AuthContext";
import { can } from "@/utils/permissions";

const Tab = createBottomTabNavigator();

/**
 * Role-aware bottom tabs.
 *
 * - Band sees: Schedule + Profile (read-only, filtered).
 * - Staff sees: Schedule + Drinks + Profile.
 * - Manager / Admin see everything.
 *
 * The tabs are defined once and hidden per role — that way the nav stays
 * a single source of truth even as more roles/tabs land later.
 */
export const TabNavigator: React.FC = () => {
  const { user } = useAuth();
  if (!user) return null;

  const showDrinks = can.viewDrinks(user.role);
  const showSocial = can.useSocial(user.role);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#120806",
          borderTopColor: "#3a251a",
          borderTopWidth: 1,
          height: 76,
          paddingTop: 8,
          paddingBottom: 16,
        },
        tabBarActiveTintColor: "#ff3ea5",
        tabBarInactiveTintColor: "#c9bfa7",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
          letterSpacing: 1.2,
        },
      }}
    >
      <Tab.Screen
        name="Schedule"
        component={ScheduleScreen}
        options={{
          tabBarLabel: "SCHEDULE",
          tabBarIcon: ({ color }) => <TabGlyph glyph="☉" color={color} />,
        }}
      />
      {showDrinks ? (
        <Tab.Screen
          name="Drinks"
          component={DrinksScreen}
          options={{
            tabBarLabel: "DRINKS",
            tabBarIcon: ({ color }) => <TabGlyph glyph="◈" color={color} />,
          }}
        />
      ) : null}
      {showSocial ? (
        <Tab.Screen
          name="Social"
          component={SocialScreen}
          options={{
            tabBarLabel: "SOCIAL",
            tabBarIcon: ({ color }) => <TabGlyph glyph="♪" color={color} />,
          }}
        />
      ) : null}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: "PROFILE",
          tabBarIcon: ({ color }) => <TabGlyph glyph="✦" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

/** Tiny glyph as a stand-in icon — no asset pipeline needed for MVP. */
const TabGlyph: React.FC<{ glyph: string; color: string }> = ({
  glyph,
  color,
}) => (
  <View className="items-center justify-center">
    <Text style={{ color, fontSize: 22 }}>{glyph}</Text>
  </View>
);
