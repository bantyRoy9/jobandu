import React from "react";
import { Text } from "react-native";
import { Tabs } from "expo-router";
import { I18nProvider } from "@jobandu/i18n";

function TabIcon({ name }: { name: string }) {
  return <Text style={{ fontSize: 20 }}>{name}</Text>;
}

/**
 * Tab layout for the mobile app.
 * Wraps everything in I18nProvider for shared translations.
 */
export default function TabLayout() {
  return (
    <I18nProvider initialLocale="en">
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#0A1628",
            borderTopColor: "rgba(255,255,255,0.08)",
            height: 60,
            paddingBottom: 8,
          },
          tabBarActiveTintColor: "#22C55E",
          tabBarInactiveTintColor: "rgba(255,255,255,0.5)",
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "600",
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: () => <TabIcon name="🏠" />,
          }}
        />
        <Tabs.Screen
          name="jobs"
          options={{
            title: "Jobs",
            tabBarIcon: () => <TabIcon name="💼" />,
          }}
        />
        <Tabs.Screen
          name="apply"
          options={{
            title: "Apply",
            tabBarIcon: () => <TabIcon name="📝" />,
          }}
        />
        <Tabs.Screen
          name="more"
          options={{
            title: "More",
            tabBarIcon: () => <TabIcon name="☰" />,
          }}
        />
      </Tabs>
    </I18nProvider>
  );
}
