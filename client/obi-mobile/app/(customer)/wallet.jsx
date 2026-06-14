import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { Ionicons, FontAwesome, FontAwesome6, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function WalletScreen() {
    const router = useRouter();
    // Manage active payment methods dynamically
    const [selectedMethod, setSelectedMethod] = useState("momo");

    return (
        <View style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* 1. FIXED CUSTOM HEADER BAR */}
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
                <TouchableOpacity onPress={() => router.back()} style={{ padding: 4 }}>
                    <Ionicons name="arrow-back" size={24} color="#0A2564" />
                </TouchableOpacity>

                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Text style={{ fontSize: 18, fontWeight: "800", color: "#0A2564" }}>Secure Checkout</Text>
                    <View style={{ backgroundColor: "#E8FDF4", flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 12 }}>
                        <Ionicons name="lock-closed" size={12} color="#059669" />
                        <Text style={{ color: "#059669", fontSize: 11, fontWeight: "700" }}>Encrypted</Text>
                    </View>
                </View>

                {/* Avatar Placeholder */}
                <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#CBD5E1" }} />
            </View>

            {/* 2. SCROLLABLE CONTAINER */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 16, paddingBottom: 60 }} // Reduced bottom padding now that the navbar is removed
            >
                {/* MOOLRE INTEGRATION CARD */}
                <View style={{ backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E2E8F0" }}>
                    <View style={{ width: 44, height: 44, backgroundColor: "#0A2564", borderRadius: 8, justifyContent: "center", alignItems: "center" }}>
                        <Ionicons name="wallet" size={22} color="#FFFFFF" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 16, fontWeight: "700", color: "#0A2564" }}>Moolre Integration</Text>
                        <Text style={{ fontSize: 12, color: "#64748B" }}>Powering secure pan-African transactions</Text>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 4 }}>
                            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: "#059669" }} />
                            <Text style={{ fontSize: 11, color: "#059669", fontWeight: "600" }}>Verified Provider</Text>
                        </View>
                    </View>
                </View>

                {/* DEPOSIT AMOUNT BOX */}
                <View style={{ backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", borderWidth: 1, borderColor: "#E2E8F0", marginBottom: 20 }}>
                    <View style={{ backgroundColor: "#0A2564", padding: 16 }}>
                        <Text style={{ color: "#94A3B8", fontSize: 11, fontWeight: "600", marginBottom: 4 }}>TOTAL DEPOSIT AMOUNT</Text>
                        <Text style={{ color: "#FFFFFF", fontSize: 24, fontWeight: "800" }}>GH₵ 450.00 <Text style={{ fontSize: 14, fontWeight: "400", color: "#94A3B8" }}>GHS</Text></Text>
                    </View>
                    <View style={{ padding: 16, gap: 12 }}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                            <Text style={{ color: "#64748b", fontSize: 14, fontWeight: "500" }}>Payment Status</Text>
                            <View style={{ backgroundColor: "#EFF6FF", paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 }}>
                                <Text style={{ color: "#1D4ED8", fontSize: 12, fontWeight: "700" }}>Awaiting Escrow</Text>
                            </View>
                        </View>
                        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={{ color: "#64748b", fontSize: 14 }}>Service Fee</Text>
                            <Text style={{ color: "#111827", fontSize: 14, fontWeight: "600" }}>GH₵ 15.00</Text>
                        </View>
                        <View style={{ height: 1, backgroundColor: "#E2E8F0", marginVertical: 4 }} />
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                            <Text style={{ color: "#111827", fontSize: 15, fontWeight: "700" }}>Total to Pay</Text>
                            <Text style={{ color: "#0A2564", fontSize: 18, fontWeight: "800" }}>GH₵ 465.00</Text>
                        </View>
                    </View>
                </View>

                {/* PAYMENT METHODS */}
                <Text style={{ fontSize: 16, fontWeight: "800", color: "#0A2564", marginBottom: 12 }}>Choose Payment Method</Text>

                {/* Mobile Money */}
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setSelectedMethod("momo")}
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: 12,
                        padding: 16,
                        borderWidth: selectedMethod === "momo" ? 2 : 1,
                        borderColor: selectedMethod === "momo" ? "#0A2564" : "#E2E8F0",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 12
                    }}
                >
                    <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
                        <View style={{ width: 40, height: 40, backgroundColor: "#F1F5F9", borderRadius: 8, justifyContent: "center", alignItems: "center" }}>
                            <Ionicons name="phone-portrait-outline" size={20} color={selectedMethod === "momo" ? "#0A2564" : "#4A5568"} />
                        </View>
                        <View>
                            <Text style={{ fontSize: 15, fontWeight: selectedMethod === "momo" ? "700" : "600", color: "#111827" }}>Mobile Money</Text>
                            <View style={{ flexDirection: "row", gap: 4, marginTop: 4 }}>
                                <View style={{ width: 16, height: 12, backgroundColor: "#FFCC00", borderRadius: 2 }} />
                                <View style={{ width: 16, height: 12, backgroundColor: "#E50000", borderRadius: 2 }} />
                                <View style={{ width: 16, height: 12, backgroundColor: "#00A2E8", borderRadius: 2 }} />
                            </View>
                        </View>
                    </View>
                    {selectedMethod === "momo" ? (
                        <Ionicons name="checkmark-circle" size={22} color="#0A2564" />
                    ) : (
                        <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: "#CBD5E1" }} />
                    )}
                </TouchableOpacity>

                {/* Credit/Debit Card */}
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setSelectedMethod("card")}
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: 12,
                        padding: 16,
                        borderWidth: selectedMethod === "card" ? 2 : 1,
                        borderColor: selectedMethod === "card" ? "#0A2564" : "#E2E8F0",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 12
                    }}
                >
                    <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
                        <View style={{ width: 40, height: 40, backgroundColor: "#F1F5F9", borderRadius: 8, justifyContent: "center", alignItems: "center" }}>
                            <Ionicons name="card-outline" size={20} color={selectedMethod === "card" ? "#0A2564" : "#4A5568"} />
                        </View>
                        <View>
                            <Text style={{ fontSize: 15, fontWeight: selectedMethod === "card" ? "700" : "600", color: "#111827" }}>Credit / Debit Card</Text>
                            <Text style={{ fontSize: 12, color: "#64748B" }}>Visa, Mastercard, Maestro</Text>
                        </View>
                    </View>
                    {selectedMethod === "card" ? (
                        <Ionicons name="checkmark-circle" size={22} color="#0A2564" />
                    ) : (
                        <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: "#CBD5E1" }} />
                    )}
                </TouchableOpacity>

                {/* Bank Transfer */}
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setSelectedMethod("bank")}
                    style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: 12,
                        padding: 16,
                        borderWidth: selectedMethod === "bank" ? 2 : 1,
                        borderColor: selectedMethod === "bank" ? "#0A2564" : "#E2E8F0",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 24
                    }}
                >
                    <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
                        <View style={{ width: 40, height: 40, backgroundColor: "#F1F5F9", borderRadius: 8, justifyContent: "center", alignItems: "center" }}>
                            <FontAwesome name="bank" size={18} color={selectedMethod === "bank" ? "#0A2564" : "#4A5568"} />
                        </View>
                        <View>
                            <Text style={{ fontSize: 15, fontWeight: selectedMethod === "bank" ? "700" : "600", color: "#111827" }}>Bank Transfer</Text>
                            <Text style={{ fontSize: 12, color: "#64748B" }}>Direct deposit via Moolre Switch</Text>
                        </View>
                    </View>
                    {selectedMethod === "bank" ? (
                        <Ionicons name="checkmark-circle" size={22} color="#0A2564" />
                    ) : (
                        <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: "#CBD5E1" }} />
                    )}
                </TouchableOpacity>

                {/* ESCROW GUARANTEE AND ACTION BUTTON */}
                <View style={{ backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: "#E2E8F0", overflow: "hidden", marginBottom: 16 }}>
                    <View style={{ backgroundColor: "#E8FDF4", padding: 12, flexDirection: "row", alignItems: "center", gap: 8 }}>
                        <Ionicons name="shield-checkmark" size={16} color="#059669" />
                        <Text style={{ color: "#059669", fontWeight: "700", fontSize: 13 }}>Secure Escrow Payment</Text>
                    </View>
                    <View style={{ padding: 16 }}>
                        <Text style={{ color: "#4A5568", fontSize: 13, lineHeight: 18, marginBottom: 16 }}>
                            Your payment will be held securely in escrow until the job is completed. Once you confirm satisfaction, the funds are released to the artisan.
                        </Text>

                        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 20 }}>
                            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#CBD5E1" }} />
                            <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                                <View>
                                    <Text style={{ fontSize: 15, fontWeight: "700", color: "#111827" }}>Kwame Mensah</Text>
                                    <Text style={{ fontSize: 13, color: "#64748B" }}>Master Plumber</Text>
                                </View>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
                                    <FontAwesome name="star" size={14} color="#F59E0B" />
                                    <Text style={{ fontSize: 13, fontWeight: "700", color: "#111827" }}>4.9</Text>
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity style={{ backgroundColor: "#046A38", paddingVertical: 16, borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }}>
                            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "700" }}>Pay Deposit</Text>
                            <FontAwesome6 name="lock" size={14} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* COMPLIANCE FOOTER */}
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12, paddingHorizontal: 4 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                        <FontAwesome6 name="lock" size={10} color="#94A3B8" />
                        <Text style={{ fontSize: 10, fontWeight: "700", color: "#64748B" }}>SSL ENCRYPTED</Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                        <MaterialCommunityIcons name="shield-check" size={12} color="#94A3B8" />
                        <Text style={{ fontSize: 10, fontWeight: "700", color: "#64748B" }}>PCI COMPLIANT</Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                        <MaterialCommunityIcons name="headset" size={12} color="#94A3B8" />
                        <Text style={{ fontSize: 10, fontWeight: "700", color: "#64748B" }}>24/7 SUPPORT</Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}