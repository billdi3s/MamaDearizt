import React from "react";
import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Button } from "@/components/Button";
import { useAuth } from "@/context/AuthContext";
import { Role } from "@/types";

/**
 * The demo login screen.
 *
 * Four buttons, one per role. No password screen — the whole point of the
 * MVP is to demonstrate role-based UX, so we skip straight to "pick a hat".
 */
export const LoginScreen: React.FC = () => {
  const { loginAs } = useAuth();

  const roles: { role: Role; label: string; subtitle: string; variant: "primary" | "ghost" | "neon" }[] = [
    { role: "admin", label: "Admin", subtitle: "Owner / everything unlocked", variant: "primary" },
    { role: "manager", label: "Manager", subtitle: "Schedules, drinks, social", variant: "primary" },
    { role: "staff", label: "Staff", subtitle: "Bartenders & barbacks", variant: "ghost" },
    { role: "band", label: "Band", subtitle: "Read-only: just your gigs", variant: "ghost" },
  ];

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        className="px-6"
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero marquee — the one bit of "logo" we have until real art lands. */}
        <View className="mt-12 items-center">
          <Text
            className="text-center text-5xl font-bold text-neon-pink"
            style={{ fontFamily: "Georgia" }}
          >
            MAMA
          </Text>
          <Text
            className="text-center text-5xl font-bold text-neon-amber"
            style={{ fontFamily: "Georgia" }}
          >
            DEARIZT
          </Text>
          <View className="mt-3 h-[2px] w-32 bg-whiskey-500" />
          <Text className="mt-3 text-center text-base uppercase tracking-[6px] text-bone-muted">
            Austin · TX · Est. Whenever
          </Text>
        </View>

        <View className="mt-12">
          <Text
            className="mb-4 text-center text-xl text-bone"
            style={{ fontFamily: "Georgia" }}
          >
            Who are you tonight?
          </Text>

          {/* Render the four demo role buttons. gap via mt-4 on each. */}
          {roles.map((r, i) => (
            <View key={r.role} className={i === 0 ? "" : "mt-4"}>
              <Button
                label={r.label}
                subtitle={r.subtitle}
                onPress={() => loginAs(r.role)}
                variant={r.variant}
              />
            </View>
          ))}
        </View>

        <Text className="mt-auto mb-4 pt-12 text-center text-sm text-bone-muted">
          Demo build — tap a role to enter. No passwords, no suits.
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
};
