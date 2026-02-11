import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useStudentStore } from '../store/useStudentStore';
import { GlassCard } from '../components/GlassCard';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, X, Banknote, Landmark } from 'lucide-react-native';
import { cn } from '../utils/cn';

export default function PaymentsScreen() {
    const { t } = useTranslation();
    const { students, payments, markPayment } = useStudentStore();
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substring(0, 7));
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
    const [amount, setAmount] = useState('');

    const changeMonth = (delta: number) => {
        const [year, month] = selectedMonth.split('-').map(Number);
        let newMonth = month + delta;
        let newYear = year;
        if (newMonth > 12) { newMonth = 1; newYear++; }
        if (newMonth < 1) { newMonth = 12; newYear--; }
        setSelectedMonth(`${newYear}-${newMonth.toString().padStart(2, '0')}`);
    };

    const getPaymentRecord = (studentId: string) => {
        return payments.find(p => p.month === selectedMonth && p.studentId === studentId && p.status === 'paid');
    };

    const openPaymentModal = (studentId: string) => {
        const record = getPaymentRecord(studentId);
        setSelectedStudentId(studentId);
        setAmount(record?.amount || '');
        setIsModalVisible(true);
    };

    const handleSavePayment = () => {
        if (selectedStudentId) {
            markPayment(selectedMonth, selectedStudentId, 'paid', amount);
            setIsModalVisible(false);
            setAmount('');
        }
    };

    const totalCollected = payments
        .filter(p => p.month === selectedMonth && p.status === 'paid')
        .reduce((sum, p) => sum + (parseFloat(p.amount || '0') || 0), 0);

    return (
        <View className="flex-1 bg-white dark:bg-[#071033]">
            <View className="px-6 pt-8 flex-1">
                <View className="flex-row justify-between items-end mb-8">
                    <View>
                        <Text className="text-4xl font-black text-[#0b2447] dark:text-white tracking-tighter">
                            {t('payments')}
                        </Text>
                        <Text className="text-[#6b21a8] font-black uppercase text-[10px] tracking-widest mt-1">Finance Hub</Text>
                    </View>
                    <View className="items-end">
                        <Text className="text-gray-400 font-bold text-[10px] uppercase">Total Collected</Text>
                        <Text className="text-xl font-black text-[#22c55e]">{totalCollected} DZD</Text>
                    </View>
                </View>

                <View className="flex-row justify-between items-center mb-10 bg-gray-50 dark:bg-white/5 p-2 rounded-[30px] border border-gray-100 dark:border-white/5 shadow-sm">
                    <TouchableOpacity onPress={() => changeMonth(-1)} className="p-4 bg-white dark:bg-white/10 rounded-[24px] shadow-sm">
                        <ChevronLeft size={20} color="#6b21a8" strokeWidth={3} />
                    </TouchableOpacity>
                    <View className="flex-row items-center">
                        <Landmark size={18} color="#6b21a8" className="mr-3" strokeWidth={2.5} />
                        <Text className="text-lg font-black text-[#0b2447] dark:text-white">
                            {new Date(selectedMonth).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                        </Text>
                    </View>
                    <TouchableOpacity onPress={() => changeMonth(1)} className="p-4 bg-white dark:bg-white/10 rounded-[24px] shadow-sm">
                        <ChevronRight size={20} color="#6b21a8" strokeWidth={3} />
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={students}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        const paidRecord = getPaymentRecord(item.id);
                        const paid = !!paidRecord;
                        return (
                            <TouchableOpacity onPress={() => paid ? markPayment(selectedMonth, item.id, 'pending') : openPaymentModal(item.id)}>
                                <GlassCard
                                    className={cn(
                                        "mb-4 flex-row justify-between items-center py-6 px-6 rounded-[32px]",
                                        paid ? "border-l-8 border-l-[#22c55e]" : "border-l-8 border-l-[#ef4444]"
                                    )}
                                >
                                    <View className="flex-1 pr-4">
                                        <Text className="text-xl font-black text-[#0b2447] dark:text-white mb-1.5">{item.name}</Text>
                                        <View className="flex-row items-center">
                                            <View className={cn(
                                                "px-3 py-1 rounded-full",
                                                paid ? "bg-green-100 dark:bg-green-900/40" : "bg-red-100 dark:bg-red-900/40"
                                            )}>
                                                <Text className={cn(
                                                    "text-[10px] font-black uppercase tracking-widest",
                                                    paid ? "text-[#22c55e]" : "text-[#ef4444]"
                                                )}>
                                                    {paid ? t('paid') : t('pending')}
                                                </Text>
                                            </View>
                                            {paid && paidRecord.amount && (
                                                <Text className="text-lg font-black text-gray-400 dark:text-gray-200 ml-4">
                                                    {paidRecord.amount} <Text className="text-[10px]">DZD</Text>
                                                </Text>
                                            )}
                                        </View>
                                    </View>

                                    <View className="bg-gray-100 dark:bg-white/5 p-2 rounded-full">
                                        {paid ? (
                                            <CheckCircle2 size={32} color="#22c55e" strokeWidth={2.5} />
                                        ) : (
                                            <Circle size={32} color="#ef4444" strokeWidth={2.5} />
                                        )}
                                    </View>
                                </GlassCard>
                            </TouchableOpacity>
                        );
                    }}
                    ListEmptyComponent={
                        <View className="items-center justify-center mt-20 opacity-20">
                            <Banknote size={64} color="#6b21a8" />
                            <Text className="text-gray-500 mt-4 font-black uppercase text-lg tracking-widest">No students found</Text>
                        </View>
                    }
                />
            </View>

            <Modal visible={isModalVisible} animationType="slide" transparent>
                <View className="flex-1 justify-end bg-black/80">
                    <GlassCard rounded className="bg-white dark:bg-[#0c183a] p-10 h-[60%] rounded-t-[50px] border-0">
                        <View className="flex-row justify-between items-center mb-10">
                            <View>
                                <Text className="text-2xl font-black text-[#0b2447] dark:text-white uppercase tracking-tighter">{t('amountPaid')}</Text>
                                <Text className="text-[#6b21a8] font-black text-[10px] uppercase mt-1 tracking-widest">Transaction Record</Text>
                            </View>
                            <TouchableOpacity onPress={() => setIsModalVisible(false)} className="bg-gray-100 dark:bg-white/10 p-3 rounded-2xl">
                                <X size={24} color="#6b7280" strokeWidth={3} />
                            </TouchableOpacity>
                        </View>

                        <View className="bg-gray-50 dark:bg-white/5 p-8 border border-gray-100 dark:border-white/5 rounded-[40px] mb-12 items-center flex-row">
                            <View className="bg-purple-100 dark:bg-purple-900/40 p-4 rounded-3xl mr-6">
                                <Banknote size={32} color="#6b21a8" strokeWidth={2.5} />
                            </View>
                            <View className="flex-1">
                                <Text className="text-gray-400 font-bold text-[10px] uppercase mb-1">Enter Amount</Text>
                                <View className="flex-row items-end">
                                    <TextInput
                                        className="text-[#0b2447] dark:text-white font-black text-5xl flex-1"
                                        placeholder="0"
                                        placeholderTextColor="#9ca3af"
                                        keyboardType="numeric"
                                        value={amount}
                                        onChangeText={setAmount}
                                        autoFocus
                                    />
                                    <Text className="text-2xl font-black text-[#6b21a8] mb-2 ml-4">DZD</Text>
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={handleSavePayment}
                            className="bg-[#6b21a8] py-6 rounded-[30px] items-center shadow-2xl shadow-purple-900/60"
                        >
                            <Text className="text-white font-black text-xl uppercase tracking-widest">{t('save')}</Text>
                        </TouchableOpacity>
                    </GlassCard>
                </View>
            </Modal>
        </View>
    );
}
