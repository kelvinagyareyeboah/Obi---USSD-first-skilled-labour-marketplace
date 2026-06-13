import { View, Text, TouchableOpacity, StatusBar, ScrollView, Image } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";

export default function Role() {
    const router = useRouter();

    // Correct Object destructuring for Expo Router params if you need them
    const params = useLocalSearchParams();

    // Correct Array destructuring for useState
    const [selected, setSelected] = useState(null);

    const handleContinue = () => {
        if (selected) {
            router.push("/signup");
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#f0f1f5" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#f0f1f5" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

                {/* Header */}
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 24, paddingTop: 56, marginBottom: 32 }}>
                    <Image
                        source={require("../../assets/obi.png")}
                        style={{ width: 48, height: 48, borderRadius: 12 }}
                        resizeMode="contain"
                    />
                    <Text style={{ fontSize: 20, fontWeight: "800", color: "#1B3A6B" }}>OBI Marketplace</Text>
                </View>

                {/* Title */}
                <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
                    <Text style={{ fontSize: 30, fontWeight: "800", color: "#1B3A6B", lineHeight: 38, marginBottom: 10 }}>
                        How would you like to use Obi?
                    </Text>
                    <Text style={{ fontSize: 14, color: "#777", lineHeight: 22 }}>
                        Select the profile type that best fits your needs.
                    </Text>
                </View>

                {/* Cards */}
                <View style={{ paddingHorizontal: 24, gap: 16, marginBottom: 32 }}>
                    {/* Customer */}
                    <TouchableOpacity
                        onPress={() => setSelected("customer")}
                        style={{
                            backgroundColor: "white", borderRadius: 18, padding: 20, borderWidth: 2,
                            borderColor: selected === "customer" ? "#1B3A6B" : "transparent"
                        }}
                    >
                        <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: "#E8EAF6", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                            <Ionicons name="home-outline" size={24} color="#1B3A6B" />
                        </View>
                        <Text style={{ fontSize: 20, fontWeight: "800", color: "#1B3A6B", marginBottom: 8 }}>Customer</Text>
                        <Text style={{ fontSize: 14, color: "#666", lineHeight: 22 }}>
                            Hire artisans for your home projects, repairs, and maintenance.
                        </Text>
                    </TouchableOpacity>

                    {/* Artisan */}
                    <TouchableOpacity
                        onPress={() => setSelected("artisan")}
                        style={{
                            backgroundColor: "white", borderRadius: 18, padding: 20, borderWidth: 2,
                            borderColor: selected === "artisan" ? "#1D9E75" : "transparent"
                        }}
                    >
                        <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: "#1D9E75", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                            <MaterialCommunityIcons name="tools" size={24} color="white" />
                        </View>
                        <Text style={{ fontSize: 20, fontWeight: "800", color: "#1D9E75", marginBottom: 8 }}>Artisan</Text>
                        <Text style={{ fontSize: 14, color: "#666", lineHeight: 22 }}>
                            Find jobs, showcase your skills, and manage your business.
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Continue button */}
                <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
                    <TouchableOpacity
                        onPress={handleContinue}
                        disabled={!selected}
                        style={{ backgroundColor: selected ? "#1B3A6B" : "#bbb", borderRadius: 14, paddingVertical: 18, alignItems: "center" }}
                    >
                        <Text style={{ color: "white", fontSize: 17, fontWeight: "700" }}>Continue  →</Text>
                    </TouchableOpacity>
                </View>

                {/* Fixed Footer Link Layout */}
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 14, color: "#777" }}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => router.push("/login")} style={{ paddingVertical: 4 }}>
                        <Text style={{ fontSize: 14, color: "#1B3A6B", fontWeight: "700" }}>Log in</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    );
}