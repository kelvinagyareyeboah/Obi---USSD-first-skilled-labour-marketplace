import { View } from "react-native";
import { Slot, useSegments } from "expo-router";
import BottomNavbar from "../../components/BottomNavbar";

export default function CustomerLayout() {
    const segments = useSegments();

    // Reads the active sub-route automatically from the file system path
    // e.g., if path is /(customer)/explore, activeTab becomes "explore"
    const activeTab = segments[segments.length - 1] || "home";

    return (
        <View style={{ flex: 1, backgroundColor: "#FBFBFB" }}>
            {/* Slot swaps out the inner pages (home, explore, bookings, etc.) 
                without unmounting this master layout shell structure.
            */}
            <View style={{ flex: 1 }}>
                <Slot />
            </View>

            {/* The Navbar lives here permanently so it never flashes or re-renders */}
            <BottomNavbar activeTab={activeTab} />
        </View>
    );
}