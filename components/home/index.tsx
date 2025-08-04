import { useFocusEffect } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';
import FeaturedTutors from './FeaturedTutors';
import PopularSubjects from './PopularSubjects';
import SearchSection from './SearchSection';
import TitleSection from './TitleSection';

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
    <SafeAreaView className="flex-1 bg-gray-50 w-full mt-12" key={refreshKey}>
      <StatusBar barStyle="dark-content" />
      
      {/* <Header /> */}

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
