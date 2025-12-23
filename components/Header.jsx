import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

const  Header = ({ name }) => {
  return (
    <View style={tw`px-6 pt-14 pb-4 flex-row justify-between items-center`}>
      <View>
        <Text style={tw`text-slate-400 text-xs font-bold uppercase tracking-widest`}>Welcome back,</Text>
        <Text style={tw`text-2xl font-black text-slate-900`}>{name}</Text>
      </View>
      <TouchableOpacity style={tw`w-12 h-12 rounded-full bg-slate-100 items-center justify-center border border-slate-200`}>
        <Feather name="bell" size={20} color="#0F172A" />
      </TouchableOpacity>
    </View>
  );
}

export default Header;