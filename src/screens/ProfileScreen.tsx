import React from "react";
import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { useAuth } from "@/context/AuthContext";
import { can, roleLabel } from "@/utils/permissions";

/**
 * The Profile tab. Shows who you're logged in as, what you can do,
 * and a big red "Sign Out" button to swap roles during demo.
 */
export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const permissions = [
    { label: "View schedule", ok: true },
    { label: "Sync to calendar", ok: can.syncCalendar(user.role) },
    { label: "Edit schedule", ok: can.editSchedule(user.role) },
    { label: "View Drink Bible", ok: can.viewDrinks(user.role) },
    { label: "Add new drinks", ok: can.addDrinks(user.role) },
    { label: "Use Social Engine", ok: can.useSocial(user.role) },
  ];

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 64 }}
      >
        <Text
          className="text-4xl font-bold text-bone"
          style={{ fontFamily: "Georgia" }}
        >
          Profile
        </Text>

        {/* Identity card */}
        <View className="mt-5 rounded-2xl border border-whiskey-500 bg-mahogany-700 p-5">
          <Text className="text-xs font-bold uppercase tracking-widest text-bone-muted">
            Signed in as
          </Text>
          <Text
            className="mt-1 text-3xl font-bold text-bone"
            style={{ fontFamily: "Georgia" }}
          >
            {user.name}
          </Text>
          <View className="mt-3 self-start rounded-full bg-neon-pink px-4 py-2">
            <Text className="text-sm font-bold uppercase tracking-widest text-mahogany-900">
              {roleLabel(user.role)}
            </Text>
          </View>
        </View>

        {/* Permissions matrix */}
        <View className="mt-8">
          <SectionHeader
            title="What you can do"
            subtitle="Access granted to your role"
          />
          {permissions.map((p) => (
            <View
              key={p.label}
              className="mb-2 flex-row items-center justify-between rounded-xl border border-mahogany-600 bg-mahogany-700 px-4 py-4"
            >
              <Text className="text-lg text-bone">{p.label}</Text>
              <Text
                className={`text-base font-bold ${p.ok ? "text-neon-cyan" : "text-bone-muted"}`}
              >
                {p.ok ? "✓ YES" : "— NO"}
              </Text>
            </View>
          ))}
        </View>

        <View className="mt-10">
          <Button label="Sign Out" onPress={logout} variant="ghost" />
        </View>

        <Text className="mt-8 text-center text-sm text-bone-muted">
          v0.1 · Mama Dearizt · Austin, TX
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
};
