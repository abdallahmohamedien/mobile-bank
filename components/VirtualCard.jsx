import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

 const VirtualCard=()=> {
  // حالة لإظهار أو إخفاء رقم البطاقة
  const [isNumberVisible, setIsNumberVisible] = useState(false);
  // حالة لتحديد ما إذا كانت البطاقة نشطة أم مقفلة
  const [isActive, setIsActive] = useState(true);

  // الرقم الحقيقي للبطاقة (يظهر عند الضغط على Info)
  const fullCardNumber = "4455 8899 2233 3310";
  const hiddenCardNumber = "**** **** **** 3310";

  return (
    <View style={tw`bg-white p-6 rounded-[35px] border border-slate-100 shadow-sm mb-6`}>
      
      {/* الـ Header مع حالة الـ Active التفاعلية */}
      <View style={tw`flex-row justify-between items-center mb-6`}>
        <View style={tw`flex-row items-center`}>
          <Feather name="credit-card" size={18} color="#3B82F6" />
          <Text style={tw`font-black text-slate-800 ml-2`}>Virtual Card</Text>
        </View>
        
        {/* تغيير لون وشكل الحالة بناءً على الـ State */}
        <View style={tw`${isActive ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'} px-3 py-1 rounded-lg border`}>
           <Text style={tw`${isActive ? 'text-emerald-500' : 'text-red-500'} text-[9px] font-black uppercase tracking-widest`}>
             ● {isActive ? 'Active' : 'Locked'}
           </Text>
        </View>
      </View>
      
      {/* منطقة البطاقة السوداء - تتأثر بالشفافية إذا كانت مقفلة */}
      <View style={[tw`bg-[#111827] p-7 rounded-[30px] mb-5`, !isActive && { opacity: 0.5 }]}>
        <View style={tw`flex-row justify-between items-start mb-6`}>
           <Text style={tw`text-white/40 text-[9px] font-bold tracking-widest`}>PREMIUM DEBIT</Text>
           <View style={tw`w-10 h-7 bg-amber-500/20 rounded-md border border-amber-500/30`} />
        </View>
        
        {/* عرض الرقم بناءً على حالة الـ Info */}
        <Text style={tw`text-white text-2xl font-medium tracking-[4px] mb-8`}>
          {isNumberVisible ? fullCardNumber : hiddenCardNumber}
        </Text>
        
        <View style={tw`flex-row justify-between items-end`}>
          <View>
            <Text style={tw`text-white/30 text-[8px] font-bold uppercase mb-1`}>Card Holder</Text>
            <Text style={tw`text-white text-[12px] font-bold tracking-wide`}>MOHAMED AHMED</Text>
          </View>
          <Text style={tw`text-white text-[12px] font-bold`}>12/26</Text>
        </View>
      </View>

      {/* منطقة الأزرار التفاعلية */}
      <View style={tw`flex-row gap-3`}>
        
        {/* زر الـ Lock: يقوم بتبديل حالة النشاط */}
        <TouchableOpacity 
          onPress={() => setIsActive(!isActive)}
          style={tw`flex-1 flex-row items-center justify-center ${!isActive ? 'bg-red-500' : 'bg-slate-50'} py-4 rounded-2xl border border-slate-100`}
        >
          <Feather name={isActive ? "lock" : "unlock"} size={16} color={isActive ? "#64748B" : "white"} />
          <Text style={tw`${isActive ? 'text-slate-600' : 'text-white'} text-[11px] font-bold ml-2`}>
            {isActive ? 'Lock' : 'Unlock'}
          </Text>
        </TouchableOpacity>

        {/* زر الـ Info: يقوم بإظهار وإخفاء الأرقام */}
        <TouchableOpacity 
          onPress={() => setIsNumberVisible(!isNumberVisible)}
          style={tw`flex-1 flex-row items-center justify-center ${isNumberVisible ? 'bg-blue-600' : 'bg-slate-50'} py-4 rounded-2xl border border-slate-100`}
        >
          <Feather name={isNumberVisible ? "eye-off" : "eye"} size={16} color={isNumberVisible ? "white" : "#64748B"} />
          <Text style={tw`${isNumberVisible ? 'text-white' : 'text-slate-600'} text-[11px] font-bold ml-2`}>
            {isNumberVisible ? 'Hide' : 'Info'}
          </Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
}
export default VirtualCard 