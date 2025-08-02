import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AuthModal from './AuthModal';

export default function Header() {
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleMenuPress = () => {
    setShowAuthModal(true);
  };

  const handleCloseModal = () => {
    setShowAuthModal(false);
  };

  return (
    <>
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
        <View className="flex-row items-center">
          <Ionicons name="school" size={28} color="#1f2937" />
          <Text className="text-xl font-bold text-gray-800 ml-2">TutorConnect</Text>
        </View>
        <TouchableOpacity onPress={handleMenuPress}>
          <Ionicons name="menu" size={28} color="#1f2937" />
        </TouchableOpacity>
      </View>

      <AuthModal
        visible={showAuthModal}
        onClose={handleCloseModal}
        anchorPosition={{ top: 60, right: 16 }}
      />
    </>
  );
} 