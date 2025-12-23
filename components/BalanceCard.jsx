import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

const BalanceCard = ({ balance = 12450.00 }) => {
  const [isHidden, setIsHidden] = useState(false);
  const [currency, setCurrency] = useState('USD'); // الحالة الافتراضية للعملة

  // أسعار صرف وهمية للمحاكاة (بما أننا لا نستخدم API حالياً)
  const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    BTC: 0.000015,
  };

  // دالة ذكية لتنسيق الأرقام بناءً على العملة المختارة
  const formatCurrency = (amount) => {
    const safeAmount = isNaN(amount) || amount === null ? 0 : amount;
    const convertedAmount = safeAmount * exchangeRates[currency];

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      // لزيادة الدقة في حالة البيتكوين
      maximumFractionDigits: currency === 'BTC' ? 6 : 2,
    }).format(convertedAmount);
  };

  return (
    <View style={tw`bg-blue-600 p-8 rounded-[40px] mb-8 shadow-2xl`}>
      <View style={tw`flex-row justify-between items-center mb-6`}>
        <View>
          <Text style={tw`text-blue-100 font-bold text-xs uppercase tracking-widest`}>
            Total Balance
          </Text>
        </View>
        
        {/* محول العملات المصغر */}
        <View style={tw`flex-row bg-black/20 p-1 rounded-2xl`}>
          {['USD', 'EUR', 'BTC'].map((curr) => (
            <TouchableOpacity
              key={curr}
              onPress={() => setCurrency(curr)}
              style={tw`${currency === curr ? 'bg-white' : ''} px-3 py-1 rounded-xl`}
            >
              <Text style={tw`${currency === curr ? 'text-blue-600' : 'text-white'} text-[10px] font-black`}>
                {curr}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      <View style={tw`flex-row items-center justify-between`}>
        <Text style={tw`text-white text-3xl font-black`}>
          {isHidden ? "••••••••" : formatCurrency(balance)}
        </Text>
        
        <TouchableOpacity 
          onPress={() => setIsHidden(!isHidden)}
          style={tw`bg-white/10 p-3 rounded-2xl`}
        >
          <Feather name={isHidden ? "eye-off" : "eye"} size={20} color="white" />
        </TouchableOpacity>
      </View>
      
      <View style={tw`flex-row items-center mt-6 pt-4 border-t border-white/10`}>
        <View style={tw`bg-emerald-400 px-2 py-1 rounded-lg flex-row items-center`}>
          <Feather name="trending-up" size={12} color="white" />
          <Text style={tw`text-white text-[10px] font-bold ml-1`}>+2.5%</Text>
        </View>
        <Text style={tw`text-blue-100 text-[10px] ml-3 font-medium opacity-70`}>
          Last 24h Profit
        </Text>
      </View>
    </View>
  );
}

export default BalanceCard;