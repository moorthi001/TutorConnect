import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface AuthModalProps {
  visible: boolean;
  onClose: () => void;
  anchorPosition?: { top: number; right: number };
}

export default function AuthModal({ visible, onClose, anchorPosition }: AuthModalProps) {
  const router = useRouter();

  const handleNavigation = (route: string) => {
    onClose();
    router.push(route as any);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable 
        className="flex-1 bg-black/50" 
        onPress={onClose}
      >
        <View 
          className="absolute bg-white rounded-xl shadow-lg border border-gray-200 min-w-[320px] max-w-[380px]"
          style={{
            top: anchorPosition?.top || 60,
            right: anchorPosition?.right || 16,
          }}
        >
          {/* Tooltip Arrow */}
          <View className="absolute -top-2 right-4 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white" />
          
          {/* Header */}
          <View className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <Text className="text-lg font-bold text-gray-800">Account</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View className="p-4">
            {/* Menu Items */}
            <View className="space-y-2">
              {/* Login */}
              <TouchableOpacity
                className="flex-row items-center p-3 rounded-lg hover:bg-gray-50"
                onPress={() => handleNavigation('/auth/login')}
              >
                <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3">
                  <Ionicons name="log-in-outline" size={20} color="#374151" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-gray-800">Login</Text>
                  <Text className="text-sm text-gray-500">Sign in to your account</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
              </TouchableOpacity>


              {/* Student Registration */}
              <TouchableOpacity
                className="flex-row items-center p-3 rounded-lg hover:bg-gray-50"
                onPress={() => handleNavigation('/student/registration')}
              >
                <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3">
                  <Ionicons name="school-outline" size={20} color="#374151" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-gray-800">Student Registration</Text>
                  <Text className="text-sm text-gray-500">Register to find tutors</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
} 