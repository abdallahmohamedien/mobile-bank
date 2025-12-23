import React from 'react';
import { View, Text } from 'react-native';
import tw from 'twrnc';

const ExpenseChart =() => {
  return (
    <View style={tw`bg-white p-6 rounded-[35px] border border-slate-100 shadow-sm mb-6 flex-1 mx-1`}>
      <Text style={tw`text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4`}>Expense Structure</Text>
      
      <View style={tw`items-center justify-center py-4`}>
        {/* محاكاة الدائرة - Donut Chart */}
        <View style={tw`w-32 h-32 rounded-full border-[12px] border-slate-100 items-center justify-center`}>
          <View style={[tw`absolute w-32 h-32 rounded-full border-[12px] border-blue-500`, { borderBottomColor: 'transparent', borderLeftColor: 'transparent', transform: [{ rotate: '45deg' }] }]} />
          <View style={[tw`absolute w-32 h-32 rounded-full border-[12px] border-emerald-400`, { borderTopColor: 'transparent', borderRightColor: 'transparent', transform: [{ rotate: '-15deg' }] }]} />
          
          <View style={tw`items-center`}>
             <Text style={tw`text-[10px] font-bold text-slate-400`}>Total</Text>
             <Text style={tw`text-sm font-black text-slate-800`}>$8,412</Text>
          </View>
        </View>

        <Text style={tw`mt-6 text-[11px] font-bold text-slate-800`}>Spending by Category</Text>
      </View>
    </View>
  );
}
export default ExpenseChart