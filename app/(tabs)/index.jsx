import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, TextInput } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // استيراد الموجه

// تصحيح المسارات: نستخدم ../../ للخروج من مجلد (tabs) ثم مجلد app للوصول إلى components
import BalanceCard from '../../components/BalanceCard';
import VirtualCard from '../../components/VirtualCard';
import TransactionItem from '../../components/TransactionItem'; 
import ExpenseChart from '../../components/ExpenseChart';
import QuickTransfer from '../../components/QuickTransfer';

const TRANSACTIONS = [
  { 
    id: '1', 
    name: 'Apple Store Purchase', 
    vendor: 'Apple Inc, Cupertino',
    date: 'Dec 22, 2025 • 14:30', 
    amount: '-$1,200.00', 
    icon: 'shopping-cart', 
    color: '#FEE2E2', 
    iconColor: '#EF4444',
    category: 'Technology',
    ref: 'APL-99821455',
    paymentMethod: 'Virtual Card **** 3310'
  },
  { 
    id: '2',
    name: 'Monthly Salary', 
    vendor: 'Tech Solutions Corp',
    date: 'Dec 20, 2025 • 09:00', 
    amount: '+$5,000.00', 
    icon: 'arrow-down-left', 
    color: '#D1FAE5', 
    iconColor: '#10B981',
    category: 'Income',
    ref: 'SAL-00223190',
    paymentMethod: 'Direct Deposit'
  }
];

export default function Home() {
  
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = TRANSACTIONS.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const [modalVisible, setModalVisible] = useState(false);
const [selectedUser, setSelectedUser] = useState(null);

const handleUserPress = (user) => {
  setSelectedUser(user);
  setModalVisible(true);
};

  return (
    <ScrollView style={tw`flex-1 bg-[#F8FAFC] px-6 pt-12`} showsVerticalScrollIndicator={false}>
      
      {/* Header مع رابط لصفحة البروفايل */}
      <View style={tw`flex-row justify-between items-center mb-8`}>
        <View>
          <Text style={tw`text-2xl font-black text-slate-900 tracking-tighter`}>WealthFlow</Text>
          <Text style={tw`text-slate-400 text-[11px] font-bold uppercase tracking-widest`}>Mohamed Ahmed</Text>
        </View>
        <TouchableOpacity 
          onPress={() => router.push('/profile')}
          style={tw`w-12 h-12 bg-white rounded-2xl shadow-sm items-center justify-center border border-slate-100`}
        >
          <Feather name="user" size={20} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <BalanceCard  />
      
      <View style={tw`flex-row justify-between mb-2`}>
        <ExpenseChart />
      </View>

      <QuickTransfer />

      {/* الضغط على البطاقة يوجهك لصفحة Cards */}
      <TouchableOpacity onPress={() => router.push('/cards')}>
        <VirtualCard />
      </TouchableOpacity>

      {/* قسم العمليات مع البحث */}
      <View style={tw`mt-4 mb-6`}>
        <View style={tw`flex-row justify-between items-center mb-4`}>
          <Text style={tw`text-lg font-black text-slate-900`}>Recent Activity</Text>
          <TouchableOpacity onPress={() => router.push('/statistics')}>
             <Text style={tw`text-blue-600 text-xs font-bold`}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={tw`flex-row items-center bg-slate-100 px-4 py-3 rounded-2xl mb-4`}>
          <Feather name="search" size={16} color="#94A3B8" />
          <TextInput 
            placeholder="Search transactions..."
            style={tw`flex-1 ml-3 text-sm text-slate-900`}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={tw`bg-white rounded-[35px] px-4 py-2 border border-slate-50 shadow-sm`}>
          {filteredTransactions.map(item => (
            <TransactionItem key={item.id} item={item} />
          ))}
        </View>
      </View>
      
      <View style={tw`h-24`} />
      
    </ScrollView>
  );
}