import { View, Text, TouchableOpacity, StatusBar, ScrollView, Image, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { useState } from "react";

export default function SignIn() {
    const router = useRouter();
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [useEmail, setUseEmail] = useState(false);

    return (
        <View style={{ flex: 1, backgroundColor: "#f5f6fa" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#f5f6fa" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40, paddingTop: 56 }}>

                {/* Header Navigation row */}
                <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 24, marginBottom: 32 }}>
                    <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: "center" }}>
                        <Ionicons name="arrow-back" size={24} color="#111" />
                    </TouchableOpacity>

                    <View style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, marginRight: 40 }}>
                        <Image
                            source={require("../../assets/obi.png")}
                            style={{ width: 36, height: 36, borderRadius: 8 }}
                            resizeMode="contain"
                        />
                        <Text style={{ fontSize: 22, fontWeight: "800", color: "#1B3A6B", letterSpacing: 0.5 }}>OBI</Text>
                    </View>
                </View>

                {/* Welcome Typography Block */}
                <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
                    <Text style={{ fontSize: 32, fontWeight: "800", color: "#111", marginBottom: 8, letterSpacing: -0.5 }}>
                        Welcome Back
                    </Text>
                    <Text style={{ fontSize: 15, color: "#666", lineHeight: 22 }}>
                        Sign in to continue your journey with OBI.
                    </Text>
                </View>

                {/* Authentication Group */}
                <View style={{ paddingHorizontal: 24, gap: 24, marginBottom: 32 }}>

                    {/* Google OAuth Option */}
                    <TouchableOpacity style={{
                        flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 12,
                        borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 14, paddingVertical: 16, backgroundColor: "white",
                        shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.02, shadowRadius: 4, elevation: 1
                    }}>
                        <AntDesign name="google" size={20} color="#4285F4" />
                        <Text style={{ fontSize: 15, fontWeight: "700", color: "#333" }}>Continue with Google</Text>
                    </TouchableOpacity>

                    {/* Minimalist Divider Line */}
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <View style={{ flex: 1, height: 1, backgroundColor: "#e2e8f0" }} />
                        <Text style={{ paddingHorizontal: 16, fontSize: 12, color: "#94a3b8", fontWeight: "600", letterSpacing: 0.5 }}>OR</Text>
                        <View style={{ flex: 1, height: 1, backgroundColor: "#e2e8f0" }} />
                    </View>

                    {/* Toggle between Phone and Email entry */}
                    {!useEmail ? (
                        /* Phone Entry Block */
                        <View style={{ gap: 8 }}>
                            <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569", marginLeft: 2 }}>Phone Number</Text>

                            <View style={{
                                flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                borderRadius: 14, backgroundColor: "white", height: 58, overflow: "hidden"
                            }}>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingLeft: 16, paddingRight: 12 }}>
                                    <Image
                                        source={{ uri: "https://flagcdn.com/w40/gh.png" }}
                                        style={{ width: 24, height: 16, borderRadius: 2 }}
                                        resizeMode="cover"
                                    />
                                    <Text style={{ fontSize: 16, fontWeight: "700", color: "#111" }}>+233</Text>
                                    <View style={{ width: 1, height: 24, backgroundColor: "#cbd5e1", marginLeft: 8 }} />
                                </View>

                                <TextInput
                                    value={phoneNumber}
                                    onChangeText={setPhoneNumber}
                                    placeholder="20 123 4567"
                                    placeholderTextColor="#cbd5e1"
                                    keyboardType="phone-pad"
                                    style={{ flex: 1, height: "100%", fontSize: 16, color: "#111", fontWeight: "500", paddingHorizontal: 8 }}
                                />
                            </View>

                            <TouchableOpacity onPress={() => setUseEmail(true)} style={{ alignSelf: "flex-start", marginTop: 4, marginLeft: 2 }}>
                                <Text style={{ fontSize: 14, color: "#1B3A6B", fontWeight: "600" }}>Use Email instead</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
                                backgroundColor: "#0A2564", borderRadius: 14, paddingVertical: 18, marginTop: 12,
                                shadowColor: "#0A2564", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4
                            }}>
                                <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>Continue with Phone</Text>
                                <Ionicons name="chevron-forward" size={16} color="white" style={{ marginTop: 1 }} />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        /* Email Entry Block */
                        <View style={{ gap: 8 }}>
                            <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569", marginLeft: 2 }}>Email Address</Text>

                            <View style={{
                                flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                borderRadius: 14, backgroundColor: "white", height: 58, paddingHorizontal: 16
                            }}>
                                <Ionicons name="mail-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                <TextInput
                                    value={email}
                                    onChangeText={setEmail}
                                    placeholder="yourname@example.com"
                                    placeholderTextColor="#cbd5e1"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    style={{ flex: 1, height: "100%", fontSize: 16, color: "#111", fontWeight: "500" }}
                                />
                            </View>

                            <TouchableOpacity onPress={() => setUseEmail(false)} style={{ alignSelf: "flex-start", marginTop: 4, marginLeft: 2 }}>
                                <Text style={{ fontSize: 14, color: "#1B3A6B", fontWeight: "600" }}>Use Phone Number instead</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
                                backgroundColor: "#0A2564", borderRadius: 14, paddingVertical: 18, marginTop: 12,
                                shadowColor: "#0A2564", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4
                            }}>
                                <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>Continue with Email</Text>
                                <Ionicons name="chevron-forward" size={16} color="white" style={{ marginTop: 1 }} />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Clean Image Showcase (Text already baked inside the asset) */}
                <View style={{ paddingHorizontal: 24, marginBottom: 36 }}>
                    <View style={{ borderRadius: 20, overflow: "hidden", height: 160 }}>
                        <Image
                            source={require("../../assets/login.png")}
                            style={{ width: "100%", height: "100%" }}
                            resizeMode="cover"
                        />
                    </View>
                </View>

                {/* Fixed Footer Redirect Link */}
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 14, color: "#64748b" }}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => router.push("/signup")} style={{ paddingVertical: 4 }}>
                        <Text style={{ fontSize: 14, color: "#1B3A6B", fontWeight: "700" }}>Sign up</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    );
}