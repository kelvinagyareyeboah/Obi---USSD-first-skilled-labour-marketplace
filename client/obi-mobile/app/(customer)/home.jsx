import { View, Text, ScrollView, TextInput, TouchableOpacity, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
    const categories = [
        { name: "Electrician", icon: "flash-outline" },
        { name: "Plumber", icon: "build-outline" },
        { name: "Carpenter", icon: "hammer-outline" },
        { name: "Painter", icon: "brush-outline" },
        { name: "Welder", icon: "construct-outline" },
        { name: "Tailor", icon: "cut-outline" },
        { name: "Mason", icon: "business-outline" },
        { name: "Mechanic", icon: "settings-outline" },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: "#fbfbfb" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* 1. FIXED TOP HEADER BAR (Static out of ScrollView) */}
            <View style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingHorizontal: 20,
                paddingTop: 60,
                paddingBottom: 16,
                backgroundColor: "#FFFFFF",
                borderBottomWidth: 1,
                borderBottomColor: "#E2E8F0"
            }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: "#cbd5e1" }} />
                    <View>
                        <Text style={{ fontSize: 13, color: "#64748b" }}>Welcome back</Text>
                        <Text style={{ fontSize: 22, fontWeight: "800", color: "#0A2564" }}>Hello Elijah 👋</Text>
                    </View>
                </View>
                <TouchableOpacity style={{ padding: 10, backgroundColor: "#F1F5F9", borderRadius: 50 }} activeOpacity={0.7}>
                    <Ionicons name="notifications" size={22} color="#EF4444" />
                </TouchableOpacity>
            </View>

            {/* 2. SCROLLABLE MAIN CONTENT */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: 20, paddingBottom: 120 }}
            >
                {/* SEARCH BAR */}
                <View style={{ flexDirection: "row", paddingHorizontal: 20, gap: 12, marginBottom: 24 }}>
                    <View style={{ flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#f1f5f9", borderRadius: 12, paddingHorizontal: 16 }}>
                        <Ionicons name="search-outline" size={20} color="#94a3b8" style={{ marginRight: 8 }} />
                        <TextInput placeholder="What service do you need?" placeholderTextColor="#94a3b8" style={{ flex: 1, height: 52, fontSize: 15, color: "#111" }} />
                    </View>
                    <TouchableOpacity style={{ backgroundColor: "#0A2564", paddingHorizontal: 24, justifyContent: "center", alignItems: "center", borderRadius: 12 }} activeOpacity={0.9}>
                        <Text style={{ color: "white", fontWeight: "700", fontSize: 15 }}>Find</Text>
                    </TouchableOpacity>
                </View>

                {/* CATEGORIES SECTION */}
                <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <Text style={{ fontSize: 20, fontWeight: "800", color: "#111" }}>Categories</Text>
                        <TouchableOpacity activeOpacity={0.7}>
                            <Text style={{ color: "#2563eb", fontWeight: "600", fontSize: 14 }}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
                        {categories.map((item, index) => (
                            <View key={index} style={{ width: "22%", alignItems: "center", marginBottom: 12 }}>
                                <TouchableOpacity style={{ width: 60, height: 60, backgroundColor: "#f1f5f9", borderRadius: 12, justifyContent: "center", alignItems: "center", marginBottom: 6 }} activeOpacity={0.8}>
                                    <Ionicons name={item.icon} size={24} color="#0A2564" />
                                </TouchableOpacity>
                                <Text style={{ fontSize: 12, color: "#334155", fontWeight: "600", textAlign: "center" }} numberOfLines={1}>
                                    {item.name}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* PROMOTIONAL BANNER */}
                <View style={{ marginHorizontal: 20, backgroundColor: "#1B3A6B", borderRadius: 16, padding: 20, marginBottom: 24 }}>
                    <Text style={{ color: "#93c5fd", fontSize: 12, fontWeight: "700", marginBottom: 4 }}>SEASON SPECIAL</Text>
                    <Text style={{ color: "white", fontSize: 22, fontWeight: "800", marginBottom: 8, lineHeight: 28 }}>20% off your first booking</Text>
                    <Text style={{ color: "#bfdbfe", fontSize: 14, marginBottom: 16, lineHeight: 20 }}>Book a verified artisan today and get premium insured service.</Text>
                    <TouchableOpacity style={{ backgroundColor: "#059669", alignSelf: "flex-start", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 }} activeOpacity={0.8}>
                        <Text style={{ color: "white", fontWeight: "700", fontSize: 14 }}>Claim Offer</Text>
                    </TouchableOpacity>
                </View>

                {/* FEATURED ARTISANS */}
                <View style={{ paddingHorizontal: 20 }}>
                    <Text style={{ fontSize: 20, fontWeight: "800", color: "#111" }}>Featured Artisans</Text>

                    <View style={{ backgroundColor: "white", borderRadius: 16, borderWidth: 1, borderColor: "#e2e8f0", overflow: "hidden" }}>
                        <View style={{ width: "100%", height: 160, backgroundColor: "#cbd5e1" }}>
                            <View style={{ position: "absolute", top: 12, left: 12, backgroundColor: "#059669", flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 }}>
                                <Ionicons name="checkmark-circle" size={14} color="white" />
                                <Text style={{ color: "white", fontSize: 11, fontWeight: "700" }}>Verified</Text>
                            </View>
                        </View>
                        <View style={{ padding: 16 }}>
                            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                                <Text style={{ fontSize: 18, fontWeight: "800", color: "#111" }}>Kofi Mensah</Text>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                                    <Ionicons name="star" size={16} color="#f59e0b" />
                                    <Text style={{ fontSize: 14, fontWeight: "700", color: "#111" }}>4.9</Text>
                                </View>
                            </View>
                            <Text style={{ fontSize: 14, color: "#64748b", marginBottom: 12 }}>Master Electrician • 124 Jobs</Text>
                            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                                <View>
                                    <Text style={{ fontSize: 11, color: "#94a3b8" }}>Starting at</Text>
                                    <Text style={{ fontSize: 18, fontWeight: "800", color: "#0A2564" }}>₵150.00</Text>
                                </View>
                                <TouchableOpacity style={{ backgroundColor: "#0A2564", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 }} activeOpacity={0.8}>
                                    <Text style={{ color: "white", fontWeight: "700", fontSize: 14 }}>Book Now</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}