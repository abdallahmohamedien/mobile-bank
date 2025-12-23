import React from 'react';
import { View, Text } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

const CreditCard = ({ balance, number, expiry }) => {
  return (
    <View style={tw`bg-slate-900 rounded-[40px] p-8 mt-4`}>
      <Text style={tw`text-blue-400 text-[10px] font-black uppercase mb-1`}>Total Balance</Text>
      <Text style={tw`text-white text-3xl font-black mb-10`}>${balance}</Text>
      <View style={tw`flex-row justify-between items-end`}>
        <Text style={tw`text-white font-medium tracking-widest`}>{number}</Text>
        <Text style={tw`text-white font-bold`}>{expiry}</Text>
      </View>
    </View>
  );
};
export default CreditCard