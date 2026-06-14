import { View, Text, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
    // Structured menu groupings for a clean layout
    const menuItems = [
        {
            sectionTitle: "Account Settings",
            items: [
                { id: "personal", label: "Personal Information", icon: "person-outline", color: "#0A2564" },
                { id: "notifications", label: "Notification Preferences", icon: "notifications-outline", color: "#0A2564" },
                { id: "security", label: "Login & Security", icon: "shield-checkmark-outline", color: "#0A2564" },
            ]
        },
        {
            sectionTitle: "Support & Legal",
            items: [
                { id: "help", label: "Help Center & Support", icon: "help-circle-outline", color: "#0A2564" },
                { id: "terms", label: "Terms of Service", icon: "document-text-outline", color: "#0A2564" },
                { id: "privacy", label: "Privacy Policy", icon: "lock-closed-outline", color: "#0A2564" },
            ]
        }
    ];

    return (
        <View style={{ flex: 1, backgroundColor: "#FBFBFB" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* STATIC TOP PROFILE HEADER */}
            <View style={{
                backgroundColor: "#FFFFFF",
                paddingHorizontal: 20,
                paddingTop: 60,
                paddingBottom: 24,
                borderBottomWidth: 1,
                borderBottomColor: "#E2E8F0",
                alignItems: "center"
            }}>
                {/* Large Profile Image Placeholder */}
                <View style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: "#CBD5E1",
                    marginBottom: 12,
                    justifyContent: "center",
                    alignItems: "center",
                    borderWidth: 3,
                    borderColor: "#E2E8F0"
                }}>
                    <Ionicons name="person" size={36} color="#94A3B8" />
                </View>

                <Text style={{ fontSize: 20, fontWeight: "800", color: "#0A2564", marginBottom: 2 }}>Elijah 👋</Text>
                <Text style={{ fontSize: 14, color: "#64748B", fontWeight: "500" }}>elijah@example.com</Text>
            </View>

            {/* SCROLLABLE MENU ROWS */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120, paddingTop: 16 }}
            >
                {menuItems.map((section, sectionIdx) => (
                    <View key={sectionIdx} style={{ marginBottom: 24 }}>
                        {/* Section Label */}
                        <Text style={{
                            fontSize: 13,
                            fontWeight: "700",
                            color: "#94A3B8",
                            textTransform: "uppercase",
                            letterSpacing: 0.5,
                            paddingHorizontal: 20,
                            marginBottom: 8
                        }}>
                            {section.sectionTitle}
                        </Text>

                        {/* White Row Container */}
                        <View style={{ backgroundColor: "#FFFFFF", borderTopWidth: 1, borderBottomWidth: 1, borderColor: "#E2E8F0" }}>
                            {section.items.map((item, itemIdx) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={{
                                        flexDirection: "row",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        paddingVertical: 16,
                                        paddingHorizontal: 20,
                                        borderBottomWidth: itemIdx === section.items.length - 1 ? 0 : 1,
                                        borderBottomColor: "#F1F5F9"
                                    }}
                                    activeOpacity={0.7}
                                >
                                    <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
                                        <Ionicons name={item.icon} size={22} color={item.color} />
                                        <Text style={{ fontSize: 15, fontWeight: "600", color: "#111111" }}>{item.label}</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ))}

                {/* LOGOUT BUTTON CONTAINER */}
                <View style={{ marginTop: 8, paddingHorizontal: 20 }}>
                    <TouchableOpacity style={{
                        backgroundColor: "#FFFFFF",
                        borderWidth: 1,
                        borderColor: "#FCA5A5",
                        borderRadius: 12,
                        height: 52,
                        justifyContent: "center",
                        alignItems: "center",
                        flexDirection: "row",
                        gap: 8
                    }} activeOpacity={0.8}>
                        <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                        <Text style={{ color: "#EF4444", fontWeight: "700", fontSize: 15 }}>Log Out</Text>
                    </TouchableOpacity>

                    {/* App Version Tag */}
                    <Text style={{ textAlign: "center", color: "#94A3B8", fontSize: 12, marginTop: 16, fontWeight: "500" }}>
                        Version 1.0.0 (Beta)
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}