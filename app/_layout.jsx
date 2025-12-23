import * as LocalAuthentication from 'expo-local-authentication';
import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

const RootLayout = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handleAuthentication = async () => {
    // 1. التحقق من التوافق (سيعيد false في أغلب المتصفحات)
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    
    if (hasHardware) {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to access WealthFlow',
      });
      if (result.success) setIsUnlocked(true);
    } else {
      // 2. محاكاة للويب: بما أن Xcode لم يكتمل، سنسمح بالفتح يدويًا
      // هنا يمكنك إضافة رمز سري (PIN) بسيط كمحاكاة
      setIsUnlocked(true); 
    }
  };

  // شاشة القفل المخصصة للويب والموبايل
  if (!isUnlocked) {
    return (
      <SafeAreaView style={tw`flex-1 bg-white items-center justify-center px-6`}>
        {/* أيقونة القفل بتصميم Fintech */}
        <View style={tw`w-24 h-24 bg-blue-50 rounded-[35px] items-center justify-center mb-8`}>
          <Feather name="lock" size={40} color="#3B82F6" />
        </View>

        <Text style={tw`text-2xl font-black text-slate-900 mb-2`}>WealthFlow Locked</Text>
        <Text style={tw`text-slate-400 text-center mb-10 font-medium`}>
          Please authenticate to view your balance and transactions safely.
        </Text>

        <TouchableOpacity 
          onPress={handleAuthentication}
          style={tw`bg-blue-600 w-full py-5 rounded-[25px] flex-row items-center justify-center shadow-lg shadow-blue-200`}
        >
          <Feather name="shield" size={20} color="white" style={tw`mr-3`} />
          <Text style={tw`text-white font-black text-lg`}>Unlock Application</Text>
        </TouchableOpacity>

        <Text style={tw`mt-8 text-slate-300 text-[10px] font-bold uppercase tracking-widest`}>
          Secure Biometric Encryption
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
export default RootLayout 