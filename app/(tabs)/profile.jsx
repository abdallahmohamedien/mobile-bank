import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

const Profile = () => {
  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView style={tw`flex-1 bg-[#F8FAFC] px-6 pt-16`} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={tw`items-center mb-10`}>
        <View style={tw`w-24 h-24 bg-blue-500 rounded-[35px] items-center justify-center mb-4 shadow-xl border-4 border-white`}>
          <Text style={tw`text-white text-3xl font-black`}>MA</Text>
        </View>
        <Text style={tw`text-2xl font-black text-slate-900`}>Mohamed Ahmed</Text>
        <Text style={tw`text-slate-400 font-bold text-xs uppercase tracking-widest mt-1`}>Premium Account</Text>
      </View>

      {/* Settings Group */}
      <View style={tw`bg-white rounded-[35px] p-6 shadow-sm border border-slate-50 mb-6`}>
        <Text style={tw`text-slate-400 text-[10px] font-black uppercase mb-4`}>Preferences</Text>
        
        <View style={tw`flex-row justify-between items-center py-4 border-b border-slate-50`}>
          <View style={tw`flex-row items-center`}>
            <Feather name="bell" size={20} color="#64748B" style={tw`mr-4`} />
            <Text style={tw`font-bold text-slate-700`}>Push Notifications</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>

        <TouchableOpacity style={tw`flex-row items-center py-4 border-b border-slate-50`}>
          <Feather name="globe" size={20} color="#64748B" style={tw`mr-4`} />
          <Text style={tw`font-bold text-slate-700`}>Language</Text>
          <Text style={tw`ml-auto text-slate-400 text-sm`}>English</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`flex-row items-center py-4 text-red-500`}>
          <Feather name="log-out" size={20} color="#EF4444" style={tw`mr-4`} />
          <Text style={tw`font-bold text-red-500`}>Logout</Text>
        </TouchableOpacity>
      </View>
      
      <View style={tw`h-24`} />
    </ScrollView>
  );
}
export default Profile