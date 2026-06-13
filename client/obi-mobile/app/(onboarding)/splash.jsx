import { View, Text, TouchableOpacity, StatusBar, Image } from "react-native";
import { useRouter } from "expo-router";

export default function Splash() {
    const router = useRouter();

    return (
        <View style={{ flex: 1, backgroundColor: "#1B3A6B" }}>
            <StatusBar barStyle="light-content" backgroundColor="#1B3A6B" />

            {/* Center content */}
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32 }}>

                {/* Logo */}
                <Image
                    source={require("../../assets/obi-logo.png")}
                    style={{ width: 300, height: 300, borderRadius: 22, marginBottom: 2 }}
                    resizeMode="contain"
                />

                {/* Headline */}
                <View style={{ alignItems: "center", marginTop: -10 }}>
                    <Text style={{ color: "white", fontSize: 28, fontWeight: "800", textAlign: "center", lineHeight: 36, marginBottom: 8 }}>
                        Find Skilled Artisans.
                    </Text>
                    <Text style={{ color: "#1D9E75", fontSize: 28, fontWeight: "800", textAlign: "center", lineHeight: 36, marginBottom: 12 }}>
                        Get Work Done Safely.
                    </Text>

                    {/* Subtitle */}
                    <Text style={{ color: "#A8C0E8", fontSize: 15, textAlign: "center", lineHeight: 22, marginBottom: 16 }}>
                        Connecting Ghanaian craft with modern demand.
                    </Text>

                    {/* Moolre badge */}
                    <View style={{
                        flexDirection: "row", alignItems: "center",
                        backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 20,
                        paddingVertical: 8, paddingHorizontal: 16
                    }}>
                        <Text style={{ color: "white", fontSize: 13, fontWeight: "500" }}>
                            ✦ Powered by Moolre Secure Payments
                        </Text>
                    </View>
                </View>
            </View>

            {/* Bottom section */}
            <View style={{ paddingHorizontal: 24, paddingBottom: 40 }}>

                {/* Get Started button */}
                <TouchableOpacity
                    onPress={() => router.push("/(onboarding)/slide1")}
                    style={{
                        backgroundColor: "white", borderRadius: 16,
                        paddingVertical: 18, alignItems: "center",
                        justifyContent: "center", marginBottom: 24
                    }}
                >
                    <Text style={{ color: "#1B3A6B", fontSize: 17, fontWeight: "700" }}>Get Started  →</Text>
                </TouchableOpacity>

                {/* Stats row */}
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", paddingHorizontal: 20 }}>
                    <Text style={{ color: "#A8C0E8", fontSize: 13, flex: 1, textAlign: "right" }}>⚙ 5k+ Artisans</Text>
                    <Text style={{ color: "#A8C0E8", marginHorizontal: 12 }}>|</Text>
                    <Text style={{ color: "#A8C0E8", fontSize: 13, flex: 1, textAlign: "left" }}>★ Top Rated</Text>
                </View>

            </View>
        </View>
    );
}