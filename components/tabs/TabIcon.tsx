import React from "react";
import { View, Text } from "react-native";
import type { ComponentType } from "react";
import Feather from '@expo/vector-icons/Feather';

// Props for the TabIcon component
interface TabIconProps {
    /**
     * A React Native Vector Icons component (e.g. MaterialIcons, Ionicons)
     * that has the standard signature `(props: { name: string; size: number; color: string })`.
     */
    IconComponent: ComponentType<any>;
    /**
     * Icon name to render.
     */
    name: string;
    /**
     * Whether the tab is currently focused/active.
     */
    focused: boolean;
    /**
     * Icon size (defaults to 24).
     */
    size?: number;
    /**
     * Optional badge count to display in the top-right corner of the icon.
     */
    badgeCount?: number;
    title?: string;
}

/**
 * Reusable icon component for the bottom tab bar.
 * Uses Tailwind (nativewind) classes for styling.
 */
const TabIcon: React.FC<TabIconProps> = ({
    IconComponent,
    name,
    focused,
    size = 24,
    title,
    badgeCount = 0,
}) => {
    const color = focused ? "#ffff" : "black";

    return focused ? (
        <View className="flex flex-row w-full flex-1 min-w-[112px] min-h-14  overflow-hidden  items-center
         justify-center w-12 h-12 bg-primary">
            {/* Render the main icon */}
            <IconComponent name={name} size={24} color="white" />
           
            {/* Optional badge */}
            {badgeCount > 0 && (
                <View className="items-center justify-center">
                    <Text className="text-[10px] font-bold text-white">
                        {badgeCount > 99 ? "99+" : badgeCount}
                    </Text>
                </View>
            )}
        </View>
    ) : (
        <View className="flex flex-row w-full flex-1 min-w-[112px] min-h-14  overflow-hidden  items-center justify-center w-12 h-12 ">
            <IconComponent name={name} size={size} color={color} />
        </View>
    );
};

export default TabIcon; 