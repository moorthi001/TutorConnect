import React, { useState } from 'react';
import {
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import Header from '../common/Header';
import TitleSection from './TitleSection';
import SearchSection from './SearchSection';
import PopularSubjects from './PopularSubjects';
import FeaturedTutors from './FeaturedTutors';
import { useRouter } from 'expo-router';

export default function HomeComponent() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  // Refresh component when tab is focused
  useFocusEffect(
    React.useCallback(() => {
      console.log('Home tab focused - refreshing');
      setRefreshKey(prev => prev + 1);
    }, [])
  );

  const handleSearch = (params: { subject: string, location: string }) => {
    console.log('handleSearch', params);
    router.push({ pathname: '/search', params: { subject: params.subject, location: params.location } });
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50 w-full" key={refreshKey}>
      <StatusBar barStyle="dark-content" />
      
      <Header />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6 py-8 pb-20">
          <TitleSection />
          <SearchSection onSearch={handleSearch} />
          <PopularSubjects />
          <FeaturedTutors />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
