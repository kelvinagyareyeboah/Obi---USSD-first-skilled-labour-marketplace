import { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, StatusBar } from "react-native";
import { Ionicons, FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";

export default function ExploreScreen() {
    // 1. FILTER STATE MANAGEMENT
    const [isRatingFilterActive, setIsRatingFilterActive] = useState(true);

    // 2. ARTISAN LIST DATA
    const artisans = [
        { id: 1, name: "Kofi Mensah", specialty: "Master Electrician", rating: "4.9", jobs: "120+ Jobs", distance: "2km away", price: "₵150" },
        { id: 2, name: "Emmanuel Boateng", specialty: "Industrial Electrician", rating: "4.8", jobs: "85+ Jobs", distance: "4.5km away", price: "₵120" },
        { id: 3, name: "Kwame Appiah", specialty: "Residential Specialist", rating: "4.7", jobs: "200+ Jobs", distance: "1.2km away", price: "₵180" },
        { id: 4, name: "Samuel Osei", specialty: "Maintenance Pro", rating: "4.9", jobs: "150+ Jobs", distance: "3.8km away", price: "₵140" },
        { id: 5, name: "David Tetteh", specialty: "Solar & Backup Systems", rating: "4.6", jobs: "60+ Jobs", distance: "5.1km away", price: "₵200" },
        { id: 6, name: "Isaac Quansah", specialty: "Emergency Repair", rating: "5.0", jobs: "45+ Jobs", distance: "0.8km away", price: "₵175" },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: "#FBFBFB" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* HEADER BAR (FIXED - NO MENU ICON) */}
            <View style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingHorizontal: 16,
                paddingTop: 60,
                paddingBottom: 16,
                backgroundColor: "#FFFFFF",
                borderBottomWidth: 1,
                borderBottomColor: "#E2E8F0"
            }}>
                <Text style={{ fontSize: 20, fontWeight: "800", color: "#0A2564", letterSpacing: -0.5 }}>OBI Marketplace</Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <TouchableOpacity style={{ padding: 4 }} activeOpacity={0.7}>
                        <Ionicons name="notifications-outline" size={24} color="#0A2564" />
                    </TouchableOpacity>
                    {/* User profile avatar placeholder */}
                    <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#CBD5E1" }} />
                </View>
            </View>

            {/* MAIN SCROLLABLE WRAPPER */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 140 }}
            >
                {/* SEARCH INPUT BOX */}
                <View style={{ paddingHorizontal: 16, marginTop: 16, gap: 12 }}>
                    <View style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: "#FFFFFF",
                        borderRadius: 12,
                        paddingHorizontal: 16,
                        height: 52,
                        borderWidth: 1,
                        borderColor: "#E2E8F0"
                    }}>
                        <Ionicons name="search-outline" size={20} color="#94A3B8" style={{ marginRight: 10 }} />
                        <TextInput
                            placeholder="Available Electricians"
                            placeholderTextColor="#94A3B8"
                            style={{ flex: 1, fontSize: 15, color: "#111111", fontWeight: "500" }}
                        />
                    </View>

                    {/* SEARCH BUTTON */}
                    <TouchableOpacity style={{
                        backgroundColor: "#0A2564",
                        height: 48,
                        borderRadius: 12,
                        justifyContent: "center",
                        alignItems: "center",
                        flexDirection: "row",
                        gap: 8
                    }} activeOpacity={0.9}>
                        <MaterialCommunityIcons name="tune-variant" size={18} color="#FFFFFF" />
                        <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 15 }}>Search</Text>
                    </TouchableOpacity>
                </View>

                {/* HORIZONTAL FILTER PILLS */}
                <View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 16, gap: 8, marginTop: 16, marginBottom: 20 }}
                    >
                        {/* Active/Togglable Rating Pill */}
                        <TouchableOpacity
                            onPress={() => setIsRatingFilterActive(!isRatingFilterActive)}
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 6,
                                backgroundColor: isRatingFilterActive ? "#66F9BA" : "#F1F5F9",
                                paddingHorizontal: 14,
                                paddingVertical: 8,
                                borderRadius: 20,
                                borderWidth: 1,
                                borderColor: isRatingFilterActive ? "#4ADE80" : "#E2E8F0"
                            }}
                            activeOpacity={0.8}
                        >
                            <Text style={{ fontSize: 13, fontWeight: "600", color: "#0A2564" }}>Rating: 4.5+</Text>
                            {isRatingFilterActive && <Ionicons name="close" size={14} color="#0A2564" />}
                        </TouchableOpacity>

                        {/* Distance Pill */}
                        <TouchableOpacity style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 4,
                            backgroundColor: "#F1F5F9",
                            paddingHorizontal: 14,
                            paddingVertical: 8,
                            borderRadius: 20,
                            borderWidth: 1,
                            borderColor: "#E2E8F0"
                        }} activeOpacity={0.8}>
                            <Text style={{ fontSize: 13, fontWeight: "600", color: "#64748B" }}>Distance</Text>
                            <Ionicons name="chevron-down" size={14} color="#64748B" />
                        </TouchableOpacity>

                        {/* Price Pill */}
                        <TouchableOpacity style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 4,
                            backgroundColor: "#F1F5F9",
                            paddingHorizontal: 14,
                            paddingVertical: 8,
                            borderRadius: 20,
                            borderWidth: 1,
                            borderColor: "#E2E8F0"
                        }} activeOpacity={0.8}>
                            <Text style={{ fontSize: 13, fontWeight: "600", color: "#64748B" }}>Price</Text>
                            <Ionicons name="chevron-down" size={14} color="#64748B" />
                        </TouchableOpacity>
                    </ScrollView>
                </View>

                {/* RESULTS HEADER INFO */}
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", paddingHorizontal: 16, marginBottom: 16 }}>
                    <Text style={{ fontSize: 20, fontWeight: "800", color: "#111111", flex: 1, lineHeight: 26 }}>
                        Found 12{"\n"}Electricians near you
                    </Text>
                    <View style={{ flexDirection: "row", gap: 4, marginTop: 4 }}>
                        <Text style={{ fontSize: 13, color: "#64748B" }}>Sort by:</Text>
                        <Text style={{ fontSize: 13, fontWeight: "700", color: "#0A2564" }}>Recommended</Text>
                    </View>
                </View>

                {/* ARTISAN CARDS LIST */}
                <View style={{ paddingHorizontal: 16, gap: 16 }}>
                    {artisans.map((artisan) => (
                        <View key={artisan.id} style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: 16,
                            borderWidth: 1,
                            borderColor: "#E2E8F0",
                            padding: 14,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.02,
                            shadowRadius: 2,
                            elevation: 1
                        }}>
                            <View style={{ flexDirection: "row", gap: 14 }}>
                                {/* Profile Avatar Box */}
                                <View style={{ width: 64, height: 64, borderRadius: 12, backgroundColor: "#E2E8F0", position: "relative" }}>
                                    {/* Green Verified Badge */}
                                    <View style={{
                                        position: "absolute",
                                        bottom: -4,
                                        right: -4,
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: 10,
                                        padding: 1
                                    }}>
                                        <Ionicons name="checkmark-circle" size={16} color="#059669" />
                                    </View>
                                </View>

                                {/* Center Info details */}
                                <View style={{ flex: 1 }}>
                                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                                        <Text style={{ fontSize: 16, fontWeight: "700", color: "#111111" }}>{artisan.name}</Text>

                                        {/* Rating Display */}
                                        <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#FEF3C7", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, gap: 4 }}>
                                            <FontAwesome name="star" size={12} color="#D97706" />
                                            <Text style={{ fontSize: 12, fontWeight: "700", color: "#D97706" }}>{artisan.rating}</Text>
                                        </View>
                                    </View>

                                    <Text style={{ fontSize: 13, color: "#64748B", marginBottom: 6 }}>{artisan.specialty}</Text>

                                    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                                        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                                            <Ionicons name="checkmark-circle-outline" size={14} color="#64748B" />
                                            <Text style={{ fontSize: 12, color: "#64748B", fontWeight: "500" }}>{artisan.jobs}</Text>
                                        </View>
                                        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                                            <Ionicons name="location-outline" size={14} color="#64748B" />
                                            <Text style={{ fontSize: 12, color: "#64748B", fontWeight: "500" }}>{artisan.distance}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>

                            {/* Separator Divider */}
                            <View style={{ height: 1, backgroundColor: "#F1F5F9", marginVertical: 12 }} />

                            {/* Card Footer Section */}
                            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                                <View>
                                    <Text style={{ fontSize: 11, color: "#94A3B8", fontWeight: "500" }}>Starting at</Text>
                                    <Text style={{ fontSize: 18, fontWeight: "800", color: "#0A2564", marginTop: 1 }}>{artisan.price}</Text>
                                </View>
                                <TouchableOpacity style={{ backgroundColor: "#0A2564", paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 }} activeOpacity={0.8}>
                                    <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 13 }}>View Profile</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>

                {/* LOAD MORE BUTTON */}
                <TouchableOpacity style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    backgroundColor: "#E2E8F0",
                    marginHorizontal: 16,
                    height: 44,
                    borderRadius: 12,
                    marginTop: 20
                }} activeOpacity={0.7}>
                    <Text style={{ color: "#0A2564", fontWeight: "700", fontSize: 14 }}>Load more artisans</Text>
                    <Ionicons name="chevron-down" size={16} color="#0A2564" />
                </TouchableOpacity>
            </ScrollView>

            {/* FLOATING ACTION MAP BUTTON */}
            <TouchableOpacity style={{
                position: "absolute",
                bottom: 40, // Bumped slightly for layout breathing room without navigation shell clash
                right: 16,
                backgroundColor: "#0A2564",
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 24,
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 4,
                elevation: 6
            }} activeOpacity={0.9}>
                <Ionicons name="map-outline" size={18} color="#FFFFFF" />
                <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 14 }}>Map View</Text>
            </TouchableOpacity>
        </View>
    );
}