import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons, FontAwesome6 } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function BottomNavbar({ activeTab }) {
    const router = useRouter();

    const tabs = [
        { name: "home", label: "Home", icon: "home" },
        { name: "explore", label: "Explore", icon: "search" },
        { name: "bookings", label: "Bookings", icon: "briefcase", fa: true },
        { name: "wallet", label: "Wallet", icon: "wallet" },
        { name: "profile", label: "Profile", icon: "person" },
    ];

    return (
        <View
            style={{
                flexDirection: "row",
                justifyContent: "space-around",
                alignItems: "center",
                height: 75,
                backgroundColor: "#F8F8FA",
                borderTopWidth: 1,
                borderTopColor: "#E5E7EB",
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
            }}
        >
            {tabs.map((tab) => {
                const active = activeTab === tab.name;

                return (
                    <TouchableOpacity
                        key={tab.name}
                        // Changed from .push() to .replace() for clean, seamless tab cycling
                        onPress={() => router.replace(`/(customer)/${tab.name}`)}
                        activeOpacity={0.8}
                        style={{ alignItems: "center" }}
                    >
                        <View
                            style={
                                active
                                    ? {
                                        backgroundColor: "#5BE3A4",
                                        paddingHorizontal: 14,
                                        paddingVertical: 5,
                                        borderRadius: 16,
                                        alignItems: "center",
                                    }
                                    : { alignItems: "center" }
                            }
                        >
                            {tab.fa ? (
                                <FontAwesome6
                                    name={tab.icon}
                                    size={active ? 16 : 18}
                                    color="#0A2564"
                                />
                            ) : (
                                <Ionicons
                                    name={active ? tab.icon : `${tab.icon}-outline`}
                                    size={active ? 18 : 20}
                                    color="#0A2564"
                                />
                            )}

                            <Text
                                style={{
                                    fontSize: active ? 10 : 11,
                                    fontWeight: active ? "700" : "600",
                                    color: "#0A2564",
                                    marginTop: 2,
                                }}
                            >
                                {tab.label}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}