import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';
import VirtualCard from '../../components/VirtualCard';

const Cards = () => {
  const handleSecurityAction = (title) => {
    Alert.alert("Security", `Are you sure you want to ${title}?`);
  };

  return (
    <ScrollView style={tw`flex-1 bg-[#F8FAFC] px-6 pt-16`} showsVerticalScrollIndicator={false}>
      <Text style={tw`text-3xl font-black text-slate-900 mb-8`}>My Cards</Text>

      <VirtualCard />

      <View style={tw`mt-8 bg-white rounded-[35px] p-6 border border-slate-50 shadow-sm`}>
        <Text style={tw`text-slate-400 text-[10px] font-black uppercase mb-6`}>Quick Controls</Text>
        
        <CardOption icon="lock" label="Lock Card" onPress={() => handleSecurityAction('lock your card')} />
        <CardOption icon="hash" label="Change PIN" onPress={() => handleSecurityAction('change PIN')} />
        <CardOption icon="eye-off" label="Hide Details" />
        <CardOption icon="slash" label="Report Lost" color="text-red-500" onPress={() => handleSecurityAction('report as lost')} />
      </View>

      <View style={tw`h-24`} />
    </ScrollView>
  );
}
export default Cards

const CardOption = ({ icon, label, color = "text-slate-700", onPress }) => (
  <TouchableOpacity onPress={onPress} style={tw`flex-row items-center justify-between py-4 border-b border-slate-50 last:border-0`}>
    <View style={tw`flex-row items-center`}>
      <View style={tw`w-10 h-10 bg-slate-50 rounded-xl items-center justify-center mr-4`}>
        <Feather name={icon} size={18} color="#64748B" />
      </View>
      <Text style={tw`text-sm font-bold ${color}`}>{label}</Text>
    </View>
    <Feather name="chevron-right" size={16} color="#CBD5E1" />
  </TouchableOpacity>
);
