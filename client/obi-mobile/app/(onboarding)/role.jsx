import { View, Text, TouchableOpacity, StatusBar, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";

export default function Role() {
    const router = useRouter();
    const [selected, setSelected] = useState(null);

    return (
        <View style={{ flex: 1, backgroundColor: "#f0f1f5" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#f0f1f5" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

                {/* Header */}
                <View style={{
                    flexDirection: "row", alignItems: "center", gap: 10,
                    paddingHorizontal: 24, paddingTop: 56, marginBottom: 32
                }}>
                    <Image
                        source={require("../../assets/obi.png")}
                        style={{ width: 36, height: 36, borderRadius: 10 }}
                        resizeMode="contain"
                    />
                    <Text style={{ fontSize: 18, fontWeight: "800", color: "#1B3A6B" }}>OBI Marketplace</Text>
                </View>

                {/* Title */}
                <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
                    <Text style={{ fontSize: 30, fontWeight: "800", color: "#1B3A6B", lineHeight: 38, marginBottom: 10 }}>
                        How would you like to use Obi?
                    </Text>
                    <Text style={{ fontSize: 14, color: "#777", lineHeight: 22 }}>
                        Select the profile type that best fits your needs. You can change this later in your account settings.
                    </Text>
                </View>

                {/* Cards */}
                <View style={{ paddingHorizontal: 24, gap: 16, marginBottom: 32 }}>

                    {/* Customer card */}
                    <TouchableOpacity
                        onPress={() => setSelected("customer")}
                        style={{
                            backgroundColor: "white", borderRadius: 18,
                            padding: 20, borderWidth: 2,
                            borderColor: selected === "customer" ? "#1B3A6B" : "transparent"
                        }}
                    >
                        <View style={{
                            width: 48, height: 48, borderRadius: 24,
                            backgroundColor: "#E8EAF6", alignItems: "center", justifyContent: "center",
                            marginBottom: 12
                        }}>
                            <Ionicons name="home-outline" size={24} color="#1B3A6B" />
                        </View>
                        <Text style={{ fontSize: 20, fontWeight: "800", color: "#1B3A6B", marginBottom: 8 }}>Customer</Text>
                        <Text style={{ fontSize: 14, color: "#666", lineHeight: 22 }}>
                            Hire artisans for your home projects, repairs, and maintenance. Access verified professionals in seconds.
                        </Text>
                    </TouchableOpacity>

                    {/* Artisan card */}
                    <TouchableOpacity
                        onPress={() => setSelected("artisan")}
                        style={{
                            backgroundColor: "white", borderRadius: 18,
                            padding: 20, borderWidth: 2,
                            borderColor: selected === "artisan" ? "#1D9E75" : "transparent"
                        }}
                    >
                        <View style={{
                            width: 48, height: 48, borderRadius: 24,
                            backgroundColor: "#1D9E75", alignItems: "center", justifyContent: "center",
                            marginBottom: 12
                        }}>
                            <MaterialCommunityIcons name="tools" size={24} color="white" />
                        </View>
                        <Text style={{ fontSize: 20, fontWeight: "800", color: "#1D9E75", marginBottom: 8 }}>Artisan</Text>
                        <Text style={{ fontSize: 14, color: "#666", lineHeight: 22 }}>
                            Find jobs and earn money. Showcase your skills, build your reputation, and manage your artisanal business.
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Continue button */}
                <View style={{ paddingHorizontal: 24, marginBottom: 16 }}>
                    <TouchableOpacity
                        onPress={() => { if (selected) router.push("/(auth)/sign-up"); }}
                        style={{
                            backgroundColor: selected ? "#1B3A6B" : "#bbb",
                            borderRadius: 14, paddingVertical: 18, alignItems: "center"
                        }}
                    >
                        <Text style={{ color: "white", fontSize: 17, fontWeight: "700" }}>Continue  →</Text>
                    </TouchableOpacity>
                </View>

                {/* Log in */}
                <View style={{ alignItems: "center", marginBottom: 32 }}>
                    <Text style={{ fontSize: 14, color: "#777" }}>
                        Already have an account?{" "}
                        <Text
                            onPress={() => router.push("/(auth)/sign-in")}
                            style={{ color: "#1B3A6B", fontWeight: "700" }}
                        >
                            Log in
                        </Text>
                    </Text>
                </View>

                {/* Footer badges */}
                <View style={{ alignItems: "center", gap: 10 }}>
                    {[
                        { icon: "shield-checkmark", label: "Verified Pro Network" },
                        { icon: "lock-closed", label: "Secure Escrow Payments" },
                        { icon: "star", label: "Top Rated Quality" },
                    ].map((item) => (
                        <View key={item.label} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                            <Ionicons name={item.icon} size={16} color="#1D9E75" />
                            <Text style={{ fontSize: 13, color: "#1D9E75", fontWeight: "600" }}>{item.label}</Text>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </View>
    );
}