import { Stack } from "expo-router";

export default function CustomerLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="home" />
            <Stack.Screen name="explore" />
            <Stack.Screen name="bookings" />
            <Stack.Screen name="profile" />
        </Stack>
    );
}