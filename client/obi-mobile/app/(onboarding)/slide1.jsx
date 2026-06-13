import { View, Text, TouchableOpacity, StatusBar, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function Slide1() {
    const router = useRouter();

    return (
        <View style={{ flex: 1, backgroundColor: "#1B3A6B" }}>
            <StatusBar barStyle="light-content" backgroundColor="#1B3A6B" />

            {/* Top image section */}
            <View style={{ paddingHorizontal: 24, paddingTop: 48, paddingBottom: 40 }}>
                <View style={{ borderRadius: 20, overflow: "hidden" }}>
                    <Image
                        source={require("../../assets/plumber.png")}
                        style={{ width: "100%", height: 260 }}
                        resizeMode="cover"
                    />
                    {/* Verified Pro badge */}
                    <View style={{
                        position: "absolute", top: 14, right: 14,
                        backgroundColor: "#1D9E75", borderRadius: 20,
                        paddingVertical: 6, paddingHorizontal: 12,
                        flexDirection: "row", alignItems: "center", gap: 4
                    }}>
                        <Ionicons name="checkmark-circle" size={14} color="white" />
                        <Text style={{ color: "white", fontSize: 12, fontWeight: "600" }}> Verified Pro</Text>
                    </View>
                </View>

                {/* Plumbers nearby pill */}
                <View style={{
                    position: "absolute", bottom: 20, left: 36,
                    backgroundColor: "white", borderRadius: 30,
                    paddingVertical: 10, paddingHorizontal: 16,
                    flexDirection: "row", alignItems: "center", gap: 10,
                    elevation: 6
                }}>
                    <View style={{
                        backgroundColor: "#1B3A6B", borderRadius: 20,
                        width: 34, height: 34, alignItems: "center", justifyContent: "center"
                    }}>
                        <Ionicons name="build" size={16} color="white" />
                    </View>
                    <Text style={{ color: "#1B3A6B", fontSize: 14, fontWeight: "600" }}>Plumbers nearby</Text>
                </View>
            </View>

            {/* Bottom white sheet */}
            <View style={{
                flex: 1, backgroundColor: "white",
                borderTopLeftRadius: 32, borderTopRightRadius: 32,
                paddingHorizontal: 24, paddingTop: 32
            }}>
                <Text style={{ fontSize: 28, fontWeight: "800", color: "#1B3A6B", textAlign: "center", lineHeight: 36, marginBottom: 12 }}>
                    Find Trusted Professionals{" "}
                    <Text style={{ color: "#1D9E75" }}>Near You</Text>
                </Text>

                <Text style={{ fontSize: 14, color: "#666", textAlign: "center", lineHeight: 22, marginBottom: 24 }}>
                    Access Ghana's top artisans. From expert{" "}
                    <Text style={{ color: "#1B3A6B", fontWeight: "600" }}>Plumbers</Text>
                    {" "}and Electricians to skilled{" "}
                    <Text style={{ color: "#1B3A6B", fontWeight: "600" }}>Carpenters</Text>
                    {" "}and Tailors.
                </Text>

                {/* Tags */}
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 28 }}>
                    {[
                        { icon: <Ionicons name="flash" size={13} color="#333" />, label: "Electricians" },
                        { icon: <MaterialIcons name="carpenter" size={13} color="#333" />, label: "Carpenters" },
                        { icon: <MaterialIcons name="content-cut" size={13} color="#333" />, label: "Tailors" },
                        { icon: <Ionicons name="add" size={13} color="#333" />, label: "More" },
                    ].map((tag) => (
                        <View key={tag.label} style={{
                            flexDirection: "row", alignItems: "center", gap: 6,
                            borderWidth: 1, borderColor: "#ddd", borderRadius: 20,
                            paddingVertical: 8, paddingHorizontal: 14
                        }}>
                            {tag.icon}
                            <Text style={{ fontSize: 13, color: "#333", fontWeight: "500" }}>{tag.label}</Text>
                        </View>
                    ))}
                </View>

                {/* Dots */}
                <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, marginBottom: 20 }}>
                    <View style={{ width: 24, height: 8, borderRadius: 4, backgroundColor: "#1B3A6B" }} />
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ddd" }} />
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ddd" }} />
                </View>

                {/* Next button */}
                <TouchableOpacity
                    onPress={() => router.push("/(onboarding)/slide2")}
                    style={{
                        backgroundColor: "#1B3A6B", borderRadius: 14,
                        paddingVertical: 18, alignItems: "center", marginBottom: 16
                    }}
                >
                    <Text style={{ color: "white", fontSize: 17, fontWeight: "700" }}>Next  →</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push("/(onboarding)/role")} style={{ alignItems: "center" }}>
                    <Text style={{ color: "#999", fontSize: 14 }}>Skip onboarding</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}