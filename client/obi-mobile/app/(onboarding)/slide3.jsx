import { View, Text, TouchableOpacity, StatusBar, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function Slide3() {
    const router = useRouter();

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <StatusBar barStyle="dark-content" backgroundColor="white" />

            {/* Header */}
            <View style={{
                flexDirection: "row", justifyContent: "space-between",
                alignItems: "center", paddingHorizontal: 24, paddingTop: 52, marginBottom: 20
            }}>
                {/* <Text style={{ fontSize: 20, fontWeight: "800", color: "#1B3A6B" }}>OBI</Text> */}
                <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
                    {/* <Ionicons name="notifications-outline" size={22} color="#1B3A6B" />
                    <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#ddd", overflow: "hidden" }}>
                        <View style={{ flex: 1, backgroundColor: "#c0a080" }} />
                    </View> */}
                </View>
            </View>

            {/* Image card */}
            <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
                <View style={{ borderRadius: 20, overflow: "hidden", position: "relative" }}>
                    <Image
                        source={require("../../assets/handshake.png")}
                        style={{ width: "100%", height: 240 }}
                        resizeMode="cover"
                    />
                    {/* Green check badge */}
                    <View style={{
                        position: "absolute", top: 14, right: 14,
                        backgroundColor: "#1D9E75", borderRadius: 20,
                        width: 36, height: 36, alignItems: "center", justifyContent: "center"
                    }}>
                        <Ionicons name="checkmark" size={20} color="white" />
                    </View>

                    {/* Escrow pill */}
                    <View style={{
                        position: "absolute", bottom: 14, left: 14,
                        backgroundColor: "white", borderRadius: 14,
                        paddingVertical: 10, paddingHorizontal: 14,
                        flexDirection: "row", alignItems: "center", gap: 10,
                        elevation: 4
                    }}>
                        <View style={{
                            backgroundColor: "#E8F7F2", borderRadius: 10,
                            width: 34, height: 34, alignItems: "center", justifyContent: "center"
                        }}>
                            <MaterialCommunityIcons name="cash" size={18} color="#1D9E75" />
                        </View>
                        <View>
                            <Text style={{ fontSize: 11, color: "#999" }}>Escrow Release</Text>
                            <Text style={{ fontSize: 13, fontWeight: "700", color: "#1B3A6B" }}>Funds Released</Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Text */}
            <View style={{ paddingHorizontal: 24, alignItems: "center", marginBottom: 32 }}>
                <Text style={{ fontSize: 28, fontWeight: "800", color: "#1B3A6B", textAlign: "center", lineHeight: 36, marginBottom: 12 }}>
                    Pay Only When{"\n"}Satisfied
                </Text>
                <Text style={{ fontSize: 14, color: "#666", textAlign: "center", lineHeight: 22 }}>
                    Your security is our priority. Funds are securely held and only released to the artisan after you confirm the job is complete.
                </Text>
            </View>

            {/* Dots */}
            <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, marginBottom: 24 }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ddd" }} />
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ddd" }} />
                <View style={{ width: 24, height: 8, borderRadius: 4, backgroundColor: "#1B3A6B" }} />
            </View>

            {/* Start button */}
            <View style={{ paddingHorizontal: 24 }}>
                <TouchableOpacity
                    onPress={() => router.push("/(onboarding)/role")}
                    style={{
                        backgroundColor: "#1B3A6B", borderRadius: 14,
                        paddingVertical: 18, alignItems: "center", marginBottom: 20
                    }}
                >
                    <Text style={{ color: "white", fontSize: 17, fontWeight: "700" }}>Start Using Obi  →</Text>
                </TouchableOpacity>

                {/* Footer badges */}
                <View style={{ flexDirection: "row", justifyContent: "center", gap: 24 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                        <Ionicons name="shield-checkmark" size={16} color="#1D9E75" />
                        <Text style={{ fontSize: 13, color: "#555" }}>Verified Artisans</Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                        <Ionicons name="lock-closed" size={16} color="#1D9E75" />
                        <Text style={{ fontSize: 13, color: "#555" }}>Secure Payments</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}