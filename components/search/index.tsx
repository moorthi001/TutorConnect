import React from 'react';
import {
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
} from 'react-native';

import Header from '../common/Header';
import SearchSection from '../home/SearchSection';

export default function SearchComponent() {


  const handleSearch = (params: { subject: string, location: string }) => {
    console.log('handleSearch', params);
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50 w-full">
      <StatusBar barStyle="dark-content" />

      <Header />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6 py-8 pb-20">
          <SearchSection onSearch={handleSearch} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
