import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

const TransactionItem = ({ item }) => {
  const [isDetailVisible, setIsDetailVisible] = useState(false);

  return (
    <View>
      {/* صف الجدول الرئيسي */}
      <TouchableOpacity 
        onPress={() => setIsDetailVisible(true)}
        style={tw`flex-row items-center py-5 px-2 border-b border-slate-50`}
      >
        <View style={[tw`w-12 h-12 rounded-2xl items-center justify-center`, { backgroundColor: item.color }]}>
          <Feather name={item.icon} size={20} color={item.iconColor} />
        </View>

        <View style={tw`flex-1 ml-4`}>
          <Text style={tw`text-sm font-black text-slate-900`}>{item.name}</Text>
          <Text style={tw`text-[10px] text-slate-400 font-bold uppercase tracking-tight`}>{item.category} • {item.date}</Text>
        </View>

        <Text style={tw`text-sm font-black ${item.amount.startsWith('+') ? 'text-emerald-500' : 'text-slate-900'}`}>
          {item.amount}
        </Text>
      </TouchableOpacity>

      {/* مودال التفاصيل الموسع */}
      <Modal visible={isDetailVisible} animationType="slide" transparent>
        <View style={tw`flex-1 justify-end bg-black/50`}>
          <View style={tw`bg-white rounded-t-[50px] p-8 shadow-2xl`}>
            <View style={tw`w-12 h-1.5 bg-slate-200 rounded-full self-center mb-8`} />

            <View style={tw`items-center mb-8`}>
              <View style={[tw`w-20 h-20 rounded-3xl items-center justify-center mb-4 shadow-sm`, { backgroundColor: item.color }]}>
                <Feather name={item.icon} size={35} color={item.iconColor} />
              </View>
              <Text style={tw`text-3xl font-black text-slate-900 mb-1`}>{item.amount}</Text>
              <Text style={tw`text-slate-400 font-bold uppercase text-[10px] tracking-widest`}>{item.category}</Text>
            </View>

            {/* تفاصيل العملية المفصلة */}
            <View style={tw`bg-slate-50 rounded-[35px] p-7 mb-8`}>
              <DetailRow label="Vendor" value={item.vendor} />
              <DetailRow label="Date & Time" value={item.date} />
              <DetailRow label="Reference No" value={item.ref} />
              <DetailRow label="Payment Via" value={item.paymentMethod} />
              <DetailRow label="Status" value="Successful" valueColor="text-emerald-500" />
            </View>

            <View style={tw`flex-row gap-4`}>
              <TouchableOpacity 
                onPress={() => setIsDetailVisible(false)}
                style={tw`flex-1 bg-slate-100 py-4.5 rounded-2xl items-center`}
              >
                <Text style={tw`text-slate-500 font-black`}>Dismiss</Text>
              </TouchableOpacity>
              <TouchableOpacity style={tw`flex-2 bg-slate-900 py-4.5 rounded-2xl items-center flex-row justify-center shadow-xl shadow-slate-900/30`}>
                <Feather name="download" size={16} color="white" style={tw`mr-2`} />
                <Text style={tw`text-white font-black`}>Get PDF Receipt</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// مكون فرعي للأسطر داخل المودال
const DetailRow = ({ label, value, valueColor = "text-slate-900" }) => (
  <View style={tw`flex-row justify-between mb-5`}>
    <Text style={tw`text-slate-400 font-bold text-[11px] uppercase tracking-tighter`}>{label}</Text>
    <Text style={[tw`font-black text-[11px]`, tw`${valueColor}`]}>{value}</Text>
  </View>
);

export default TransactionItem;