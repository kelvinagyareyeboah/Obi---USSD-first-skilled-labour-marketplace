import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            {/* Main entry point */}
            <Stack.Screen name="index" />

            {/* Register the folder group layouts */}
            <Stack.Screen name="(onboarding)" />
            <Stack.Screen name="(auth)" />
        </Stack>
    );
}