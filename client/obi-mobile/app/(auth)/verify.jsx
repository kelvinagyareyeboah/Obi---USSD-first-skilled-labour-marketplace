import { View, Text, TouchableOpacity, StatusBar, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState, useRef } from "react";

export default function Verify() {
    const router = useRouter();
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const inputs = useRef([]);

    const handleChangeText = (text, index) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        if (text && index < 3) {
            inputs.current[index + 1].focus();
        }
    };

    const handleKeyPress = (e, index) => {
        if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    const handleVerify = () => {
        if (isSubmitting) return;

        const verificationCode = otp.join("");
        if (verificationCode.length < 4) {
            alert("Please fill out all digits of the verification code.");
            return;
        }

        setIsSubmitting(true);

        // Force replace clear out to customer tree
        router.replace("/(customer)/home");
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#fbfbfb" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#fbfbfb" />

            {/* FIXED HEADER */}
            <View style={{
                flexDirection: "row",
                alignItems: "center",
                paddingTop: 60,
                paddingBottom: 16,
                paddingHorizontal: 20,
                borderBottomWidth: 1,
                borderBottomColor: "#f1f5f9",
                backgroundColor: "#fbfbfb"
            }}>
                <TouchableOpacity onPress={() => router.back()} style={{ padding: 4 }} disabled={isSubmitting}>
                    <Ionicons name="arrow-back" size={24} color="#1B3A6B" />
                </TouchableOpacity>
                <View style={{ flex: 1, alignItems: "center", marginRight: 24 }}>
                    <Text style={{ fontSize: 20, fontWeight: "800", color: "#1B3A6B" }}>OBI Marketplace</Text>
                </View>
            </View>

            {/* MAIN CONTAINER */}
            <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: "center", alignItems: "center", bottom: 40 }}>
                <Text style={{ fontSize: 28, fontWeight: "800", color: "#111", marginBottom: 12, textAlign: "center" }}>
                    Verify Your Number
                </Text>
                <Text style={{ fontSize: 15, color: "#666", textAlign: "center", marginBottom: 32, lineHeight: 22 }}>
                    Enter the 4-digit code sent to <Text style={{ fontWeight: "700", color: "#1B3A6B" }}>+233 55 ••• ••••</Text>
                </Text>

                {/* OTP Input Fields */}
                <View style={{ flexDirection: "row", justifyContent: "center", gap: 16, marginBottom: 32 }}>
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(el) => (inputs.current[index] = el)}
                            value={digit}
                            onChangeText={(text) => handleChangeText(text, index)}
                            onKeyPress={(e) => handleKeyPress(e, index)}
                            keyboardType="number-pad"
                            maxLength={1}
                            selectTextOnFocus
                            editable={!isSubmitting}
                            style={{
                                width: 64,
                                height: 74,
                                borderWidth: 1.5,
                                borderColor: digit ? "#1B3A6B" : "#cbd5e1",
                                borderRadius: 16,
                                backgroundColor: isSubmitting ? "#f1f5f9" : "white",
                                fontSize: 24,
                                fontWeight: "700",
                                color: "#111",
                                textAlign: "center",
                                shadowColor: "#000",
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.02,
                                shadowRadius: 4,
                                elevation: 1
                            }}
                        />
                    ))}
                </View>

                <Text style={{ fontSize: 14, color: "#475569", fontWeight: "600", marginBottom: 40 }}>
                    Resend code in <Text style={{ color: "#0A2564", fontWeight: "700" }}>00:44</Text>
                </Text>

                <TouchableOpacity
                    onPress={handleVerify}
                    disabled={isSubmitting}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        backgroundColor: isSubmitting ? "#64748b" : "#0A2564",
                        borderRadius: 14,
                        width: "100%",
                        paddingVertical: 18,
                        marginBottom: 16
                    }}
                >
                    <Text style={{ color: "white", fontSize: 16, fontWeight: "700" }}>
                        {isSubmitting ? "Processing..." : "Verify & Continue"}
                    </Text>
                    {!isSubmitting && <Ionicons name="arrow-forward" size={16} color="white" />}
                </TouchableOpacity>

                {/* Secure Badge */}
                <View style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    backgroundColor: "#DCFCE7",
                    borderWidth: 1,
                    borderColor: "#BBF7D0",
                    borderRadius: 20,
                    paddingVertical: 8,
                    paddingHorizontal: 16
                }}>
                    <Ionicons name="shield-checkmark" size={16} color="#16A34A" />
                    <Text style={{ fontSize: 13, fontWeight: "700", color: "#15803D" }}>
                        Secure Verification via OBI Systems
                    </Text>
                </View>
            </View>
        </View>
    );
}