import React from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';
import tw from 'twrnc';
import ExpenseChart from '../../components/ExpenseChart';

const Statistics = () => {
  return (
    <ScrollView style={tw`flex-1 bg-[#F8FAFC] px-6 pt-16`} showsVerticalScrollIndicator={false}>
      <Text style={tw`text-3xl font-black text-slate-900 mb-2`}>Analytics</Text>
      <Text style={tw`text-slate-400 font-bold mb-8 uppercase text-[10px] tracking-widest`}>Financial Performance</Text>
      
      {/* بطاقات الملخص السريع */}
      <View style={tw`flex-row gap-4 mb-8`}>
        <View style={tw`flex-1 bg-white p-6 rounded-[30px] border border-slate-100 shadow-sm`}>
          <Text style={tw`text-slate-400 text-[10px] font-black mb-2 uppercase`}>Income</Text>
          <Text style={tw`text-emerald-500 text-xl font-black`}>+$8,500</Text>
        </View>
        <View style={tw`flex-1 bg-white p-6 rounded-[30px] border border-slate-100 shadow-sm`}>
          <Text style={tw`text-slate-400 text-[10px] font-black mb-2 uppercase`}>Spent</Text>
          <Text style={tw`text-red-500 text-xl font-black`}>-$3,240</Text>
        </View>
      </View>

      {/* الرسم البياني */}
      <View style={tw`bg-white p-4 rounded-[35px] border border-slate-100 shadow-sm mb-6`}>
         <ExpenseChart />
      </View>

      {/* مؤشر هدف الادخار */}
      <View style={tw`bg-slate-900 p-8 rounded-[40px] mb-10`}>
        <Text style={tw`text-white/50 text-[10px] font-black mb-2 uppercase`}>Monthly Saving Goal</Text>
        <Text style={tw`text-white text-2xl font-black mb-4`}>75% Achieved</Text>
        <View style={tw`w-full h-2 bg-white/10 rounded-full`}>
           <View style={tw`w-[75%] h-full bg-blue-500 rounded-full`} />
        </View>
      </View>
      
      <View style={tw`h-20`} />
    </ScrollView>
  );
}
export default Statistics