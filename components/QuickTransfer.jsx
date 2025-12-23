import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Modal, ScrollView } from 'react-native';
import tw from 'twrnc';
import { Feather } from '@expo/vector-icons';

const QuickTransfer =() => {
  const [step, setStep] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [amount, setAmount] = useState('');
  
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isPassModalVisible, setIsPassModalVisible] = useState(false);
  const [password, setPassword] = useState('');
  
  const [recipients, setRecipients] = useState([
    { id: 1, name: 'Ali', initial: 'A', color: 'bg-orange-50', textColor: 'text-orange-600' },
    { id: 2, name: 'Sara', initial: 'S', color: 'bg-blue-50', textColor: 'text-blue-600' },
    { id: 3, name: 'Omar', initial: 'O', color: 'bg-emerald-50', textColor: 'text-emerald-600' },
  ]);

  const selectedUser = recipients.find(u => u.id === selectedId);

  const handleConfirmTransfer = () => {
    if (password === "1234") { 
      setIsPassModalVisible(false);
      setStep(3);
      setPassword('');
    } else {
      alert("Wrong Password! Try 1234");
    }
  };

  return (
    <View style={tw`bg-white p-6 rounded-[35px] border border-slate-100 shadow-sm mb-6 flex-1 mx-1`}>
      
      <View style={tw`flex-row justify-between items-center mb-6`}>
        <Text style={tw`text-slate-800 text-[10px] font-black uppercase tracking-tighter`}>Quick Transfer</Text>
        <View style={tw`flex-row gap-1`}>
          <View style={tw`h-1.5 rounded-full ${step === 1 ? 'w-5 bg-blue-600' : 'w-1.5 bg-slate-200'}`} />
          <View style={tw`h-1.5 rounded-full ${step === 2 ? 'w-5 bg-blue-600' : 'w-1.5 bg-slate-200'}`} />
          <View style={tw`h-1.5 rounded-full ${step === 3 ? 'w-5 bg-blue-600' : 'w-1.5 bg-slate-200'}`} />
        </View>
      </View>

      {step === 1 && (
        <View style={tw`flex-row justify-between mb-8`}>
          {recipients.map((user) => (
            <TouchableOpacity key={user.id} onPress={() => { setSelectedId(user.id); setStep(2); }} style={tw`items-center`}>
              <View style={tw`${user.color} w-12 h-12 rounded-2xl items-center justify-center mb-2`}>
                <Text style={tw`${user.textColor} font-black text-lg`}>{user.initial}</Text>
              </View>
              <Text style={tw`text-slate-500 font-bold text-[10px]`}>{user.name}</Text>
            </TouchableOpacity>
          ))}
          
          <TouchableOpacity onPress={() => setIsAddModalVisible(true)} style={tw`items-center`}>
            <View style={tw`w-12 h-12 rounded-2xl border-2 border-dashed border-slate-200 items-center justify-center mb-2`}>
              <Feather name="plus" size={18} color="#94A3B8" />
            </View>
            <Text style={tw`text-slate-400 text-[10px] font-bold`}>New</Text>
          </TouchableOpacity>
        </View>
      )}

      {step === 2 && (
        <View style={tw`items-center mb-6`}>
          <Text style={tw`text-slate-400 text-[9px] font-black mb-2 uppercase`}>Sending to {selectedUser?.name}</Text>
          <View style={tw`flex-row items-center`}>
            <Text style={tw`text-2xl font-black text-slate-300 mr-1`}>$</Text>
            <TextInput
              keyboardType="numeric"
              placeholder="0.00"
              value={amount}
              onChangeText={setAmount}
              style={tw`text-3xl font-black text-slate-900`}
            />
          </View>
        </View>
      )}

      {step === 3 && (
        <View style={tw`items-center py-4`}>
          <View style={tw`w-12 h-12 bg-emerald-100 rounded-full items-center justify-center mb-2`}>
            <Feather name="check" size={24} color="#10B981" />
          </View>
          <Text style={tw`text-slate-900 font-black text-xs`}>Success!</Text>
        </View>
      )}

      <TouchableOpacity 
        onPress={() => {
          if (step === 2 && amount) setIsPassModalVisible(true);
          else if (step === 3) { setStep(1); setAmount(''); setSelectedId(null); }
        }}
        style={tw`${(step === 2 && amount) || step === 3 ? 'bg-slate-900' : 'bg-slate-100'} py-4 rounded-2xl items-center`}
      >
        <Text style={tw`${(step === 2 && amount) || step === 3 ? 'text-white' : 'text-slate-400'} font-black text-[11px] uppercase`}>
          {step === 2 ? 'Send Money' : step === 3 ? 'Done' : 'Select Recipient'}
        </Text>
      </TouchableOpacity>

      <Modal visible={isAddModalVisible} animationType="slide" transparent>
        <View style={tw`flex-1 justify-end bg-black/50`}>
          <View style={tw`bg-white p-8 rounded-t-[40px]`}>
            <Text style={tw`text-xl font-black text-slate-900 mb-6`}>New Recipient</Text>
            <TextInput placeholder="Full Name" style={tw`bg-slate-50 p-4 rounded-2xl mb-4 border border-slate-100`} />
            <TextInput placeholder="Account Number" keyboardType="numeric" style={tw`bg-slate-50 p-4 rounded-2xl mb-6 border border-slate-100`} />
            <TouchableOpacity onPress={() => setIsAddModalVisible(false)} style={tw`bg-blue-600 py-4 rounded-2xl items-center`}>
              <Text style={tw`text-white font-black`}>Add Account</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={isPassModalVisible} animationType="fade" transparent>
        <View style={tw`flex-1 justify-center items-center bg-black/60 px-6`}>
          <View style={tw`bg-white w-full p-8 rounded-[40px] items-center`}>
            <View style={tw`w-16 h-16 bg-slate-100 rounded-full items-center justify-center mb-6`}>
              <Feather name="lock" size={30} color="#0F172A" />
            </View>
            <Text style={tw`text-xl font-black text-slate-900 mb-2`}>Security Check</Text>
            <Text style={tw`text-slate-400 text-center mb-6`}>Enter your card PIN to send ${amount}</Text>
            
            <TextInput 
              secureTextEntry
              keyboardType="numeric"
              maxLength={4}
              placeholder="****"
              value={password}
              onChangeText={setPassword}
              style={tw`bg-slate-50 w-full text-center text-2xl font-black p-4 rounded-2xl mb-6 border border-slate-200`}
            />

            <View style={tw`flex-row gap-3 w-full`}>
              <TouchableOpacity onPress={() => setIsPassModalVisible(false)} style={tw`flex-1 py-4 items-center`}>
                <Text style={tw`text-slate-400 font-bold`}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleConfirmTransfer} style={tw`flex-2 bg-slate-900 py-4 rounded-2xl items-center shadow-lg`}>
                <Text style={tw`text-white font-black`}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}
export default QuickTransfer