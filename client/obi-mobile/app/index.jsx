import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
    const [loading, setLoading] = useState(true);
    const [hasOnboarded, setHasOnboarded] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [role, setRole] = useState(null);

    useEffect(() => {
        checkState();
    }, []);

    const checkState = async () => {
        try {
            const onboarded = await AsyncStorage.getItem("hasOnboarded");
            const token = await AsyncStorage.getItem("userToken");
            const userRole = await AsyncStorage.getItem("userRole");

            setHasOnboarded(!!onboarded);
            setIsLoggedIn(!!token);
            setRole(userRole);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-white">
                <ActivityIndicator size="large" color="#1D9E75" />
            </View>
        );
    }

    // Not onboarded yet — show onboarding
    if (!hasOnboarded) {
        return <Redirect href="/(onboarding)/splash" />;
    }

    // Onboarded but not logged in — go to sign in
    if (!isLoggedIn) {
        return <Redirect href="/(auth)/sign-in" />;
    }

    // Logged in — go to the right dashboard based on role
    if (role === "artisan") {
        return <Redirect href="/(artisan)/home" />;
    }

    return <Redirect href="/(customer)/home" />;
}