import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  gradeLevel: string;
  subjectsOfInterest: string;
  learningGoals: string;
}

const gradeOptions = [
  { label: 'Select grade level', value: '' },
  { label: 'Elementary (K-5)', value: 'elementary' },
  { label: 'Middle School (6-8)', value: 'middle' },
  { label: 'High School (9-12)', value: 'high' },
  { label: 'College/University', value: 'college' },
  { label: 'Adult Learning', value: 'adult' },
];

const subjectOptions = [
  { label: 'Select subjects', value: '' },
  { label: 'Mathematics', value: 'mathematics' },
  { label: 'Science', value: 'science' },
  { label: 'English/Language Arts', value: 'english' },
  { label: 'History/Social Studies', value: 'history' },
  { label: 'Languages', value: 'languages' },
  { label: 'Programming/Computer Science', value: 'programming' },
  { label: 'Arts & Music', value: 'arts' },
  { label: 'Test Preparation', value: 'test_prep' },
];

export default function StudentRegistration() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    gradeLevel: '',
    subjectsOfInterest: '',
    learningGoals: '',
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }

    if (!formData.gradeLevel) {
      newErrors.gradeLevel = 'Please select a grade level';
    }

    if (!formData.subjectsOfInterest) {
      newErrors.subjectsOfInterest = 'Please select subjects of interest';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log('Form submitted:', formData);
      Alert.alert(
        'Success!',
        'Student account created successfully.',
        [{ text: 'OK' }]
      );
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        gradeLevel: '',
        subjectsOfInterest: '',
        learningGoals: '',
      });
    }
  };

  const isFormValid = formData.firstName.trim() && 
                     formData.lastName.trim() && 
                     formData.email.trim() && 
                     formData.phoneNumber.trim() && 
                     formData.gradeLevel && 
                     formData.subjectsOfInterest;

  return (
    <SafeAreaView className="flex-1 bg-white w-full">
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-8">
        {/* Header */}
        <Text className="text-2xl font-bold text-gray-800 mb-6">
          Student Registration
        </Text>

        {/* First Name */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">
          First Name
          </Text>
          <TextInput
            placeholder="Enter first name"
            value={formData.firstName}
            onChangeText={(value) => handleInputChange('firstName', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            className="bg-white border border-gray-200 rounded-lg py-4 px-4 text-gray-700 outline-primary"
            placeholderTextColor="#9ca3af"
          />
          {errors.firstName && (
            <Text className="text-red-500 text-xs mt-1">{errors.firstName}</Text>
          )}
        </View>

        {/* Last Name */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">
          Last Name
          </Text>
          <TextInput
            placeholder="Enter last name"
            value={formData.lastName}
            onChangeText={(value) => handleInputChange('lastName', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            className="bg-white border border-gray-200 rounded-lg py-4 px-4 text-gray-700 outline-primary"
            placeholderTextColor="#9ca3af"
          />
          {errors.lastName && (
            <Text className="text-red-500 text-xs mt-1">{errors.lastName}</Text>
          )}
        </View>

        {/* Email Address */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Email Address
          </Text>
          <TextInput
            placeholder="Enter email address"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            className="bg-white border border-gray-200 rounded-lg py-4 px-4 text-gray-700 outline-primary"
            placeholderTextColor="#9ca3af"
          />
          {errors.email && (
            <Text className="text-red-500 text-xs mt-1">{errors.email}</Text>
          )}
        </View>

        {/* Phone Number */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </Text>
          <TextInput
            placeholder="Enter phone number"
            value={formData.phoneNumber}
            onChangeText={(value) => handleInputChange('phoneNumber', value)}
            keyboardType="phone-pad"
            className="bg-white border border-gray-200 rounded-lg py-4 px-4 text-gray-700 outline-primary"
            placeholderTextColor="#9ca3af"
          />
          {errors.phoneNumber && (
            <Text className="text-red-500 text-xs mt-1">{errors.phoneNumber}</Text>
          )}
        </View>

          {/* Grade Level */}
          <View className="flex-1 mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Grade Level
            </Text>
            <View className="bg-white border border-gray-200 rounded-lg">
              <Picker
                selectedValue={formData.gradeLevel}
                onValueChange={(value: string) => handleInputChange('gradeLevel', value)}
                style={{ height: 50 }}
                className="outline-primary"
              >
                {gradeOptions.map((option) => (
                  <Picker.Item
                    key={option.value}
                    label={option.label}
                    value={option.value}
                  />
                ))}
              </Picker>
            </View>
            {errors.gradeLevel && (
              <Text className="text-red-500 text-xs mt-1">{errors.gradeLevel}</Text>
            )}
          </View>

          {/* Subjects of Interest */}
          <View className="flex-1 mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Subjects of Interest
            </Text>
            <View className="bg-white border border-gray-200 rounded-lg">
              <Picker
                selectedValue={formData.subjectsOfInterest}
                onValueChange={(value: string) => handleInputChange('subjectsOfInterest', value)}
                style={{ height: 50 }}
                className="outline-primary"
              >
                {subjectOptions.map((option) => (
                  <Picker.Item
                    key={option.value}
                    label={option.label}
                    value={option.value}
                  />
                ))}
              </Picker>
            </View>
            {errors.subjectsOfInterest && (
              <Text className="text-red-500 text-xs mt-1">{errors.subjectsOfInterest}</Text>
            )}
          </View>

        {/* Learning Goals */}
        <View className="mb-6">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Learning Goals
          </Text>
          <TextInput
            placeholder="Describe your learning goals and objectives"
            value={formData.learningGoals}
            onChangeText={(value) => handleInputChange('learningGoals', value)}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            className="bg-white border border-gray-200 rounded-lg py-4 px-4 text-gray-700 min-h-[100px] outline-primary"
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          className={`py-4 rounded-lg ${isFormValid ? 'bg-primary' : 'bg-gray-300'}`}
          onPress={handleSubmit}
          disabled={!isFormValid}
        >
          <Text className={`text-center font-semibold outline-primary text-lg ${isFormValid ? 'text-white' : 'text-gray-500'}`}>
            Create Student Account
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
} 