import { View, Text, TouchableOpacity, StatusBar, ScrollView, Image, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { useState } from "react";

export default function SignUp() {
    const router = useRouter();
    const [mode, setMode] = useState("menu");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [location, setLocation] = useState("");

    const handleRegisterWithEmail = () => {
        if (!email) return alert("Please enter your email address");
        // Navigate to verify with email configurations
        router.push({
            pathname: "/verify",
            params: { type: "email", target: email }
        });
    };

    const handleRegisterWithPhone = () => {
        if (!phoneNumber) return alert("Please enter your phone number");
        // Navigate to verify with phone configurations
        router.push({
            pathname: "/verify",
            params: { type: "phone", target: `+233 ${phoneNumber}` }
        });
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#f5f6fa" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#f5f6fa" />

            {/* FIXED HEADER SECTION (Does not move) */}
            <View style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                paddingTop: 60,
                paddingBottom: 16,
                backgroundColor: "#f5f6fa"
            }}>
                <Image
                    source={require("../../assets/obi.png")}
                    style={{ width: 48, height: 48, borderRadius: 12 }}
                    resizeMode="contain"
                />
                <Text style={{ fontSize: 24, fontWeight: "800", color: "#1B3A6B", letterSpacing: 0.5 }}>OBI Marketplace</Text>
            </View>

            {/* SCROLLABLE FORM SECTION */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
            >
                {/* Main Content Card */}
                <View style={{
                    backgroundColor: "white", borderRadius: 24, paddingVertical: 32, paddingHorizontal: 20,
                    marginHorizontal: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.05, shadowRadius: 10, elevation: 3, marginBottom: 24, marginTop: 12
                }}>

                    {/* Header Text */}
                    <Text style={{ fontSize: 22, fontWeight: "800", color: "#111", textAlign: "center", marginBottom: 6 }}>
                        Join the OBI Community
                    </Text>
                    <Text style={{ fontSize: 14, color: "#666", textAlign: "center", marginBottom: 28 }}>
                        Connecting expert artisans with trusted clients.
                    </Text>

                    {mode === "menu" && (
                        /* STEP 1: INITIAL OPTIONS MENU */
                        <View style={{ gap: 14 }}>
                            <TouchableOpacity style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 12,
                                borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 14, paddingVertical: 16, backgroundColor: "#f8fafc"
                            }}>
                                <AntDesign name="google" size={20} color="#4285F4" />
                                <Text style={{ fontSize: 15, fontWeight: "700", color: "#333" }}>Continue with Google</Text>
                            </TouchableOpacity>

                            <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 10 }}>
                                <View style={{ flex: 1, height: 1, backgroundColor: "#e2e8f0" }} />
                                <Text style={{ paddingHorizontal: 16, fontSize: 12, color: "#94a3b8", fontWeight: "600", letterSpacing: 0.5 }}>OR</Text>
                                <View style={{ flex: 1, height: 1, backgroundColor: "#e2e8f0" }} />
                            </View>

                            <TouchableOpacity onPress={() => setMode("email")} style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "space-between",
                                borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 14, padding: 16, backgroundColor: "#f8fafc"
                            }}>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                                    <Ionicons name="mail-outline" size={20} color="#64748b" />
                                    <Text style={{ fontSize: 15, fontWeight: "700", color: "#333" }}>Sign up with Email</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => setMode("phone")} style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "space-between",
                                borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 14, padding: 16, backgroundColor: "#f8fafc"
                            }}>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                                    <Ionicons name="phone-portrait-outline" size={20} color="#64748b" />
                                    <Text style={{ fontSize: 15, fontWeight: "700", color: "#333" }}>Sign up with Phone</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
                            </TouchableOpacity>

                            {/* Social Proof Pill */}
                            <View style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10,
                                backgroundColor: "#f1f5f9", borderRadius: 14, paddingVertical: 12, paddingHorizontal: 16, marginTop: 10
                            }}>
                                <Image
                                    source={require("../../assets/avatars.png")}
                                    style={{ width: 76, height: 28 }}
                                    resizeMode="contain"
                                />
                                <Text style={{ fontSize: 13, fontWeight: "600", color: "#475569" }}>
                                    Join 2,000+ verified artisans
                                </Text>
                            </View>
                        </View>
                    )}

                    {mode === "email" && (
                        /* STEP 2A: EMAIL INPUT FORM */
                        <View style={{ gap: 16 }}>
                            {/* Email */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Email Address</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, paddingHorizontal: 16
                                }}>
                                    <Ionicons name="mail-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                    <TextInput
                                        value={email}
                                        onChangeText={setEmail}
                                        placeholder="yourname@example.com"
                                        placeholderTextColor="#cbd5e1"
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500" }}
                                    />
                                </View>
                            </View>

                            {/* Location */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Location</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, paddingHorizontal: 16
                                }}>
                                    <Ionicons name="location-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                    <TextInput
                                        value={location}
                                        onChangeText={setLocation}
                                        placeholder="e.g. Accra, Ghana"
                                        placeholderTextColor="#cbd5e1"
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500" }}
                                    />
                                </View>
                            </View>

                            {/* Password */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Password</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, paddingHorizontal: 16
                                }}>
                                    <Ionicons name="lock-closed-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                    <TextInput
                                        value={password}
                                        onChangeText={setPassword}
                                        placeholder="••••••••"
                                        placeholderTextColor="#cbd5e1"
                                        secureTextEntry
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500" }}
                                    />
                                </View>
                            </View>

                            {/* Confirm Password */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Confirm Password</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, paddingHorizontal: 16
                                }}>
                                    <Ionicons name="lock-closed-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                    <TextInput
                                        value={confirmPassword}
                                        onChangeText={setConfirmPassword}
                                        placeholder="••••••••"
                                        placeholderTextColor="#cbd5e1"
                                        secureTextEntry
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500" }}
                                    />
                                </View>
                            </View>

                            <TouchableOpacity onPress={() => setMode("menu")} style={{ alignSelf: "flex-start", marginLeft: 2, marginTop: 4 }}>
                                <Text style={{ fontSize: 14, color: "#1B3A6B", fontWeight: "600" }}>← Go back</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handleRegisterWithEmail} style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
                                backgroundColor: "#0A2564", borderRadius: 14, paddingVertical: 16, marginTop: 8
                            }}>
                                <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>Register with Email</Text>
                                <Ionicons name="chevron-forward" size={16} color="white" />
                            </TouchableOpacity>
                        </View>
                    )}

                    {mode === "phone" && (
                        /* STEP 2B: PHONE INPUT FORM */
                        <View style={{ gap: 16 }}>
                            {/* Phone */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Phone Number</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, overflow: "hidden"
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
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500", paddingHorizontal: 8 }}
                                    />
                                </View>
                            </View>

                            {/* Location */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Location</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, paddingHorizontal: 16
                                }}>
                                    <Ionicons name="location-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                    <TextInput
                                        value={location}
                                        onChangeText={setLocation}
                                        placeholder="e.g. Accra, Ghana"
                                        placeholderTextColor="#cbd5e1"
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500" }}
                                    />
                                </View>
                            </View>

                            {/* Password */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Password</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, paddingHorizontal: 16
                                }}>
                                    <Ionicons name="lock-closed-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                    <TextInput
                                        value={password}
                                        onChangeText={setPassword}
                                        placeholder="••••••••"
                                        placeholderTextColor="#cbd5e1"
                                        secureTextEntry
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500" }}
                                    />
                                </View>
                            </View>

                            {/* Confirm Password */}
                            <View style={{ gap: 6 }}>
                                <Text style={{ fontSize: 14, fontWeight: "700", color: "#475569" }}>Confirm Password</Text>
                                <View style={{
                                    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#cbd5e1",
                                    borderRadius: 14, backgroundColor: "white", height: 54, paddingHorizontal: 16
                                }}>
                                    <Ionicons name="lock-closed-outline" size={20} color="#64748b" style={{ marginRight: 12 }} />
                                    <TextInput
                                        value={confirmPassword}
                                        onChangeText={setConfirmPassword}
                                        placeholder="••••••••"
                                        placeholderTextColor="#cbd5e1"
                                        secureTextEntry
                                        style={{ flex: 1, height: "100%", fontSize: 15, color: "#111", fontWeight: "500" }}
                                    />
                                </View>
                            </View>

                            <TouchableOpacity onPress={() => setMode("menu")} style={{ alignSelf: "flex-start", marginLeft: 2, marginTop: 4 }}>
                                <Text style={{ fontSize: 14, color: "#1B3A6B", fontWeight: "600" }}>← Go back</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handleRegisterWithPhone} style={{
                                flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
                                backgroundColor: "#0A2564", borderRadius: 14, paddingVertical: 16, marginTop: 8
                            }}>
                                <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>Register with Phone</Text>
                                <Ionicons name="chevron-forward" size={16} color="white" />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Bottom Redirection Link */}
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginBottom: 16 }}>
                    <Text style={{ fontSize: 14, color: "#64748b" }}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => router.push("/login")} style={{ paddingVertical: 4 }}>
                        <Text style={{ fontSize: 14, color: "#1B3A6B", fontWeight: "700" }}>Log in</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    );
}