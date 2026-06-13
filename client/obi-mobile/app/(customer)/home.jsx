import { View, Text, TouchableOpacity, StatusBar, ScrollView, Image, TextInput } from "react-native";
import { Ionicons, FontAwesome5, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";

const CATEGORIES = [
    { id: "1", name: "Electrician", icon: "flash", library: "Ionicons" },
    { id: "2", name: "Plumber", icon: "pipe-wrench", library: "MaterialCommunityIcons" },
    { id: "3", name: "Carpenter", icon: "hammer", library: "FontAwesome5" },
    { id: "4", name: "Painter", icon: "brush", library: "MaterialCommunityIcons" },
    { id: "5", name: "Welder", icon: "tools", library: "FontAwesome5" }, // Fixed invalid name
    { id: "6", name: "Tailor", icon: "content-cut", library: "MaterialIcons" },
    { id: "7", name: "Mason", icon: "home-work", library: "MaterialIcons" },
    { id: "8", name: "Mechanic", icon: "tools", library: "FontAwesome5" },
];

const FEATURED_ARTISANS = [
    {
        id: "1",
        name: "Kofi Mensah",
        profession: "Master Electrician",
        jobs: "124 Jobs",
        rating: 4.9,
        distance: "2.4 km away",
        price: "₵150.00",
        image: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80",
    },
    {
        id: "2",
        name: "Ama Serwaa",
        profession: "Interior Designer",
        jobs: "86 Jobs",
        rating: 4.8,
        distance: "3.1 km away",
        price: "₵200.00",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    }
];

export default function CustomerDashboard() {
    const [searchQuery, setSearchQuery] = useState("");

    const renderIcon = (cat) => {
        const props = { name: cat.icon, size: 24, color: "#0A2564" };
        if (cat.library === "MaterialCommunityIcons") return <MaterialCommunityIcons {...props} />;
        if (cat.library === "FontAwesome5") return <FontAwesome5 {...props} />;
        if (cat.library === "MaterialIcons") return <MaterialIcons {...props} />;
        return <Ionicons {...props} />;
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />

            {/* DASHBOARD HEADER */}
            <View style={{
                paddingTop: 50,
                paddingHorizontal: 20,
                paddingBottom: 12,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <Image
                        source={{ uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" }}
                        style={{ width: 44, height: 44, borderRadius: 22 }}
                    />
                    <View>
                        <Text style={{ fontSize: 13, color: "#64748b", fontWeight: "500" }}>Welcome back</Text>
                        <Text style={{ fontSize: 18, fontWeight: "800", color: "#0A2564" }}>Hello Elijah 👋</Text>
                    </View>
                </View>
                <TouchableOpacity style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center" }}>
                    <Ionicons name="notifications" size={20} color="#0A2564" />
                    <View style={{ position: "absolute", top: 10, right: 11, width: 8, height: 8, borderRadius: 4, backgroundColor: "#ef4444" }} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>

                {/* SEARCH BAR ELEMENT */}
                <View style={{ paddingHorizontal: 20, marginTop: 12, marginBottom: 20 }}>
                    <View style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: "#f1f5f9",
                        borderRadius: 12,
                        height: 50,
                        paddingLeft: 14,
                        overflow: "hidden"
                    }}>
                        <Ionicons name="search-outline" size={20} color="#64748b" />
                        <TextInput
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholder="What service do you need?"
                            placeholderTextColor="#94a3b8"
                            style={{ flex: 1, height: "100%", paddingHorizontal: 10, fontSize: 14, color: "#111" }}
                        />
                        <TouchableOpacity style={{ backgroundColor: "#0A2564", height: "100%", paddingHorizontal: 20, justifyContent: "center", alignItems: "center" }}>
                            <Text style={{ color: "white", fontWeight: "700", fontSize: 14 }}>Find</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* CATEGORIES GRID */}
                <View style={{ marginBottom: 24, paddingHorizontal: 20 }}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <Text style={{ fontSize: 20, fontWeight: "800", color: "#111" }}>Categories</Text>
                        <TouchableOpacity>
                            <Text style={{ fontSize: 14, color: "#0A2564", fontWeight: "600" }}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 16 }}>
                        {CATEGORIES.map((category) => (
                            <TouchableOpacity
                                key={category.id}
                                style={{ width: "22%", alignItems: "center" }}
                            >
                                <View style={{ width: 56, height: 56, borderRadius: 12, backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center", marginBottom: 6 }}>
                                    {renderIcon(category)}
                                </View>
                                <Text style={{ fontSize: 12, fontWeight: "600", color: "#333", textAlign: "center" }}>{category.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* SEASON SPECIAL BANNER */}
                <View style={{ paddingHorizontal: 20, marginBottom: 28 }}>
                    <View style={{ backgroundColor: "#1E3A8A", borderRadius: 16, padding: 20 }}>
                        <Text style={{ color: "#93C5FD", fontSize: 12, fontWeight: "700", letterSpacing: 1, marginBottom: 6 }}>SEASON SPECIAL</Text>
                        <Text style={{ color: "white", fontSize: 24, fontWeight: "800", lineHeight: 30, marginBottom: 8 }}>
                            20% off your first{"\n"}home renovation{"\n"}booking
                        </Text>
                        <Text style={{ color: "#BFDBFE", fontSize: 13, marginBottom: 16, lineHeight: 18 }}>
                            Book a verified artisan today and get premium service with insurance coverage.
                        </Text>
                        <TouchableOpacity style={{ backgroundColor: "#047857", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, alignSelf: "flex-start" }}>
                            <Text style={{ color: "white", fontWeight: "700", fontSize: 14 }}>Claim Offer</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* FEATURED ARTISANS SECTION */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginBottom: 16 }}>
                        <Text style={{ fontSize: 20, fontWeight: "800", color: "#111" }}>Featured Artisans</Text>
                        <View style={{ flexDirection: "row", gap: 8 }}>
                            <TouchableOpacity style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center" }}>
                                <Ionicons name="chevron-back" size={16} color="#64748b" />
                            </TouchableOpacity>
                            <TouchableOpacity style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center" }}>
                                <Ionicons name="chevron-forward" size={16} color="#64748b" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20, paddingRight: 8 }}>
                        {FEATURED_ARTISANS.map((artisan) => (
                            <View
                                key={artisan.id}
                                style={{
                                    backgroundColor: "white",
                                    borderRadius: 16,
                                    width: 260,
                                    marginRight: 16,
                                    borderWidth: 1,
                                    borderColor: "#f1f5f9",
                                    overflow: "hidden"
                                }}
                            >
                                <View style={{ height: 140, backgroundColor: "#e2e8f0" }}>
                                    <Image source={{ uri: artisan.image }} style={{ width: "100%", height: "100%" }} />
                                    <View style={{ position: "absolute", top: 12, left: 12, backgroundColor: "#047857", flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 20 }}>
                                        <Ionicons name="checkmark-circle" size={12} color="white" />
                                        <Text style={{ color: "white", fontSize: 11, fontWeight: "700" }}>Verified</Text>
                                    </View>
                                </View>

                                {/* FIXED: Swapped web div for Native View wrapper */}
                                <View style={{ padding: 14 }}>
                                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                                        <Text style={{ fontSize: 16, fontWeight: "800", color: "#111" }}>{artisan.name}</Text>
                                        <View style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
                                            <FontAwesome5 name="star" size={12} color="#FBBF24" solid />
                                            <Text style={{ fontSize: 13, fontWeight: "700", color: "#111" }}>{artisan.rating}</Text>
                                        </View>
                                    </View>

                                    <Text style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>{artisan.profession} • {artisan.jobs}</Text>

                                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 8, marginBottom: 14 }}>
                                        <Ionicons name="location-outline" size={14} color="#64748b" />
                                        <Text style={{ fontSize: 12, color: "#64748b" }}>{artisan.distance}</Text>
                                    </View>

                                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderTopWidth: 1, borderTopColor: "#f1f5f9", paddingTop: 12 }}>
                                        <View>
                                            <Text style={{ fontSize: 11, color: "#94a3b8" }}>Starting at</Text>
                                            <Text style={{ fontSize: 16, fontWeight: "800", color: "#0A2564" }}>{artisan.price}</Text>
                                        </View>
                                        <TouchableOpacity style={{ backgroundColor: "#0A2564", paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 }}>
                                            <Text style={{ color: "white", fontWeight: "700", fontSize: 13 }}>Book Now</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* TRUST BADGES ROW */}
                <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10, paddingHorizontal: 20, marginTop: 10 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#f1f5f9", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 }}>
                        <Ionicons name="shield-checkmark" size={14} color="#047857" />
                        <Text style={{ fontSize: 12, fontWeight: "600", color: "#475569" }}>Secure Payment</Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#f1f5f9", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 }}>
                        <Ionicons name="shield" size={14} color="#047857" />
                        <Text style={{ fontSize: 12, fontWeight: "600", color: "#475569" }}>Insured Services</Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#f1f5f9", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 }}>
                        <Ionicons name="headset" size={14} color="#047857" />
                        <Text style={{ fontSize: 12, fontWeight: "600", color: "#475569" }}>24/7 Support</Text>
                    </View>
                </View>

            </ScrollView>

            {/* BOTTOM NAVIGATION BAR */}
            <View style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 74,
                backgroundColor: "white",
                flexDirection: "row",
                justifyContent: "space-around",
                alignItems: "center",
                borderTopWidth: 1,
                borderTopColor: "#f1f5f9",
                paddingBottom: 12
            }}>
                <TouchableOpacity style={{ alignItems: "center" }}>
                    <View style={{ backgroundColor: "#4ADE80", paddingVertical: 4, paddingHorizontal: 16, borderRadius: 20, flexDirection: "row", alignItems: "center", gap: 4 }}>
                        <Ionicons name="home" size={20} color="#0A2564" />
                        <Text style={{ fontSize: 12, fontWeight: "700", color: "#0A2564" }}>Home</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={{ alignItems: "center" }}>
                    <Ionicons name="search-outline" size={22} color="#64748b" />
                    <Text style={{ fontSize: 11, fontWeight: "500", color: "#64748b", marginTop: 2 }}>Search</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ alignItems: "center" }}>
                    <Ionicons name="briefcase-outline" size={22} color="#64748b" />
                    <Text style={{ fontSize: 11, fontWeight: "500", color: "#64748b", marginTop: 2 }}>Jobs</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ alignItems: "center" }}>
                    <Ionicons name="wallet-outline" size={22} color="#64748b" />
                    <Text style={{ fontSize: 11, fontWeight: "500", color: "#64748b", marginTop: 2 }}>Wallet</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ alignItems: "center" }}>
                    <Ionicons name="person-outline" size={22} color="#64748b" />
                    <Text style={{ fontSize: 11, fontWeight: "500", color: "#64748b", marginTop: 2 }}>Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}