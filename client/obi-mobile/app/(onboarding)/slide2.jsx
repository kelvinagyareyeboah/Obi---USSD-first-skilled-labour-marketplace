import { View, Text, TouchableOpacity, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function Slide2() {
    const router = useRouter();

    return (
        <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

            {/* Moolre Secured badge */}
            <View style={{ alignItems: "center", paddingTop: 48, marginBottom: 24 }}>
                <View style={{
                    flexDirection: "row", alignItems: "center", gap: 6,
                    backgroundColor: "#1D9E75", borderRadius: 20,
                    paddingVertical: 6, paddingHorizontal: 14
                }}>
                    <Ionicons name="shield-checkmark" size={14} color="white" />
                    <Text style={{ color: "white", fontSize: 13, fontWeight: "600" }}>Moolre Secured</Text>
                </View>
            </View>

            {/* Image card */}
            <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
                <View style={{
                    backgroundColor: "#1B3A6B", borderRadius: 24,
                    height: 280, alignItems: "center", justifyContent: "center",
                    position: "relative", overflow: "hidden"
                }}>
                    {/* Background decorative circles */}
                    <View style={{
                        position: "absolute", width: 180, height: 180,
                        borderRadius: 90, backgroundColor: "rgba(255,255,255,0.08)"
                    }} />

                    {/* White circle */}
                    <View style={{
                        width: 140, height: 140, borderRadius: 70,
                        backgroundColor: "white", alignItems: "center", justifyContent: "center"
                    }}>
                        <Ionicons name="lock-closed" size={56} color="#1B3A6B" />
                    </View>

                    {/* Wallet badge left */}
                    <View style={{
                        position: "absolute", left: 32, top: "40%",
                        backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 12,
                        padding: 10
                    }}>
                        <MaterialCommunityIcons name="wallet-outline" size={22} color="white" />
                    </View>

                    {/* Money badge right */}
                    <View style={{
                        position: "absolute", right: 32, top: "35%",
                        backgroundColor: "#1D9E75", borderRadius: 12,
                        padding: 10
                    }}>
                        <MaterialCommunityIcons name="cash" size={22} color="white" />
                    </View>
                </View>
            </View>

            {/* Text */}
            <View style={{ paddingHorizontal: 24, alignItems: "center", marginBottom: 32 }}>
                <Text style={{ fontSize: 28, fontWeight: "800", color: "#1B3A6B", textAlign: "center", marginBottom: 12 }}>
                    Secure Payments
                </Text>
                <Text style={{ fontSize: 14, color: "#666", textAlign: "center", lineHeight: 22 }}>
                    Your money is safely held in our{" "}
                    <Text style={{ color: "#1B3A6B", fontWeight: "700" }}>Moolre Escrow Vault</Text>
                    {" "}until the work is completed to your satisfaction.
                </Text>
            </View>

            {/* Dots */}
            <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, marginBottom: 24 }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ddd" }} />
                <View style={{ width: 24, height: 8, borderRadius: 4, backgroundColor: "#1B3A6B" }} />
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ddd" }} />
            </View>

            {/* Continue button */}
            <View style={{ paddingHorizontal: 24 }}>
                <TouchableOpacity
                    onPress={() => router.push("/(onboarding)/slide3")}
                    style={{
                        backgroundColor: "#1B3A6B", borderRadius: 14,
                        paddingVertical: 18, alignItems: "center", marginBottom: 12
                    }}
                >
                    <Text style={{ color: "white", fontSize: 17, fontWeight: "700" }}>Continue to Guarantee  →</Text>
                </TouchableOpacity>

                {/* Guarantee card */}
                <View style={{
                    backgroundColor: "white", borderRadius: 14,
                    padding: 16, flexDirection: "row", alignItems: "center", gap: 14
                }}>
                    <View style={{
                        backgroundColor: "#1B3A6B", borderRadius: 20,
                        width: 38, height: 38, alignItems: "center", justifyContent: "center"
                    }}>
                        <Ionicons name="shield-checkmark" size={18} color="white" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 14, fontWeight: "700", color: "#1B3A6B", marginBottom: 2 }}>100% Satisfaction Guarantee</Text>
                        <Text style={{ fontSize: 12, color: "#666", lineHeight: 18 }}>Funds are only released once you confirm the job is done perfectly.</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}