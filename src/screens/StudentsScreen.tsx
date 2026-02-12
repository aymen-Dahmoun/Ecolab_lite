import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Modal, Linking, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useStudentStore, Student } from '../store/useStudentStore';
import { GlassCard } from '../components/GlassCard';
import { Search, Plus, Phone, MessageSquare, X, User, Calendar, CreditCard, ChevronRight, Filter, TrendingUp } from 'lucide-react-native';
import { cn } from '../utils/cn';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function StudentsScreen() {
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();
    const { students, addStudent, attendance, payments } = useStudentStore();
    const [search, setSearch] = useState('');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [newName, setNewName] = useState('');
    const [newPhone, setNewPhone] = useState('');

    // Detail View State
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [historyFilter, setHistoryFilter] = useState<'all' | 'attendance' | 'payments'>('all');

    const filteredStudents = students.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleAddStudent = () => {
        if (newName && newPhone) {
            addStudent({ name: newName, parentPhone: newPhone });
            setNewName('');
            setNewPhone('');
            setIsModalVisible(false);
        }
    };

    const studentStats = useMemo(() => {
        if (!selectedStudent) return null;
        const sAttendance = attendance.filter(a => a.studentId === selectedStudent.id);
        const sPayments = payments.filter(p => p.studentId === selectedStudent.id && p.status === 'paid');

        const presenceRate = sAttendance.length > 0
            ? Math.round((sAttendance.filter(a => a.status === 'present' || a.status === 'late').length / sAttendance.length) * 100)
            : 0;

        return {
            attendance: sAttendance.sort((a, b) => b.date.localeCompare(a.date)),
            payments: sPayments.sort((a, b) => b.month.localeCompare(a.month)),
            presenceRate
        };
    }, [selectedStudent, attendance, payments]);

    const renderHistoryItem = (item: any) => {
        const isAttendance = 'date' in item;
        return (
            <View className="mb-3">
                <GlassCard className="flex-row justify-between items-center py-4 px-5 bg-white/40 dark:bg-white/5 border-0">
                    <View className="flex-row items-center">
                        <View className={cn(
                            "p-2 rounded-xl mr-4",
                            "bg-purple-100 dark:bg-purple-900/30"
                        )}>
                            {isAttendance ? <Calendar size={16} color="#6b21a8" /> : <CreditCard size={16} color="#6b21a8" />}
                        </View>
                        <View>
                            <Text className="text-sm font-bold text-[#0b2447] dark:text-white">
                                {isAttendance ? item.date : item.month}
                            </Text>
                            <Text className="text-xs text-gray-400 capitalize">
                                {isAttendance ? t(item.status) : `${t('paid')} ${item.amount ? `- ${item.amount} ${t('currency')}` : ''}`}
                            </Text>
                        </View>
                    </View>
                    {isAttendance && (
                        <View className={cn(
                            "w-3 h-3 rounded-full",
                            item.status === 'present' ? 'bg-[#6b21a8]' : item.status === 'late' ? 'bg-[#6b21a8]/60' : 'bg-gray-300'
                        )} />
                    )}
                </GlassCard>
            </View>
        );
    };

    return (
        <View className="flex-1 bg-white dark:bg-[#071033]" style={{ paddingTop: insets.top }}>
            <View className="px-6 pt-4 flex-1">
                <Text className="text-4xl font-black text-[#0b2447] dark:text-white tracking-tighter mb-8">
                    {t('students')}
                </Text>

                <View className="flex-row items-center bg-gray-50 dark:bg-white/5 p-5 mb-8 rounded-3xl border border-gray-100 dark:border-white/5">
                    <Search size={22} color="#6b21a8" />
                    <TextInput
                        className="flex-1 ml-4 text-[#0b2447] dark:text-white font-bold text-lg"
                        placeholder={t('search')}
                        placeholderTextColor="#9ca3af"
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                <FlatList
                    data={filteredStudents}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => setSelectedStudent(item)} className="mb-4">
                            <GlassCard className="flex-row justify-between items-center py-6 px-6 rounded-3xl overflow-hidden">
                                {/* Visual Accent */}
                                <View className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#6b21a8]" />

                                <View className="flex-row items-center flex-1">
                                    <View className="bg-purple-100 dark:bg-purple-900/40 p-4 rounded-2xl mr-5">
                                        <User size={24} color="#6b21a8" strokeWidth={2.5} />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="text-xl font-black text-[#0b2447] dark:text-white mb-0.5" numberOfLines={1}>
                                            {item.name}
                                        </Text>
                                        <Text className="text-gray-400 dark:text-gray-500 font-bold tracking-tight">
                                            {item.parentPhone}
                                        </Text>
                                    </View>
                                </View>
                                <ChevronRight size={20} color="#6b21a8" strokeWidth={3} />
                            </GlassCard>
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={
                        <View className="items-center justify-center mt-20 opacity-20">
                            <User size={64} color="#6b21a8" />
                            <Text className="text-gray-500 mt-4 font-black text-lg uppercase tracking-widest">{t('noMatchingStudents')}</Text>
                        </View>
                    }
                />
            </View>

            {/* Advanced FAB */}
            <TouchableOpacity
                onPress={() => setIsModalVisible(true)}
                className="absolute bottom-10 right-8 bg-[#6b21a8] w-16 h-16 rounded-3xl items-center justify-center transform rotate-45"
            >
                <View className="transform -rotate-45">
                    <Plus size={32} color="white" strokeWidth={3} />
                </View>
            </TouchableOpacity>

            {/* Student Detail Modal */}
            <Modal visible={!!selectedStudent} animationType="slide" transparent>
                <View className="flex-1 bg-black/80">
                    <View className="mt-20 flex-1 bg-white dark:bg-[#071033] rounded-t-[50px] overflow-hidden">
                        {/* Header */}
                        <View className="bg-[#6b21a8] pt-10 pb-12 px-8">
                            <TouchableOpacity onPress={() => setSelectedStudent(null)} className="absolute top-6 right-6 bg-white/20 p-2 rounded-full">
                                <X size={24} color="white" />
                            </TouchableOpacity>

                            <View className="flex-row items-center mt-4">
                                <View className="bg-white/20 p-5 rounded-[25px] mr-6">
                                    <User size={40} color="white" strokeWidth={2.5} />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-3xl font-black text-white leading-tight">{selectedStudent?.name}</Text>
                                    <Text className="text-white/70 font-bold text-lg">{selectedStudent?.parentPhone}</Text>
                                </View>
                            </View>

                            <View className="flex-row gap-4 mt-8">
                                <TouchableOpacity
                                    onPress={() => selectedStudent && Linking.openURL(`tel:${selectedStudent.parentPhone}`)}
                                    className="flex-1 bg-white py-4 rounded-2xl items-center flex-row justify-center"
                                >
                                    <Phone size={20} color="#6b21a8" strokeWidth={2.5} />
                                    <Text className="ml-2 font-black text-[#6b21a8] uppercase text-xs">{t('call')}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => selectedStudent && Linking.openURL(`sms:${selectedStudent.parentPhone}`)}
                                    className="flex-1 bg-white/20 py-4 rounded-2xl items-center flex-row justify-center border border-white/30"
                                >
                                    <MessageSquare size={20} color="white" strokeWidth={2.5} />
                                    <Text className="ml-2 font-black text-white uppercase text-xs">{t('message')}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Quick Stats */}
                        <View className="flex-row justify-around -mt-6 px-6">
                            <GlassCard className="items-center py-4 px-6 rounded-2xl bg-white dark:bg-[#0c183a]">
                                <Text className="text-gray-400 text-[10px] font-black uppercase mb-1">{t('presence')}</Text>
                                <Text className="text-xl font-black text-[#6b21a8]">{studentStats?.presenceRate}%</Text>
                            </GlassCard>
                            <GlassCard className="items-center py-4 px-6 rounded-2xl bg-white dark:bg-[#0c183a]">
                                <Text className="text-gray-400 text-[10px] font-black uppercase mb-1">{t('sessions')}</Text>
                                <Text className="text-xl font-black text-[#6b21a8]">{studentStats?.attendance.length}</Text>
                            </GlassCard>
                            <GlassCard className="items-center py-4 px-6 rounded-2xl bg-white dark:bg-[#0c183a]">
                                <Text className="text-gray-400 text-[10px] font-black uppercase mb-1">{t('payments')}</Text>
                                <Text className="text-xl font-black text-[#6b21a8]">{studentStats?.payments.length}</Text>
                            </GlassCard>
                        </View>

                        {/* History Section */}
                        <View className="flex-1 px-8 pt-10">
                            <View className="flex-row justify-between items-center mb-6">
                                <Text className="text-2xl font-black text-[#0b2447] dark:text-white">{t('history')}</Text>
                                <View className="flex-row bg-gray-100 dark:bg-white/5 p-1 rounded-xl">
                                    {(['all', 'attendance', 'payments'] as const).map((f) => (
                                        <TouchableOpacity
                                            key={f}
                                            onPress={() => setHistoryFilter(f)}
                                            className={cn(
                                                "px-3 py-1.5 rounded-lg",
                                                historyFilter === f ? "bg-white dark:bg-white/10" : ""
                                            )}
                                        >
                                            <Text className={cn(
                                                "text-[10px] font-black uppercase",
                                                historyFilter === f ? "text-[#6b21a8] dark:text-white" : "text-gray-400"
                                            )}>{f === 'all' ? t('all') : f === 'attendance' ? t('pres') : t('pay')}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            <FlatList
                                showsVerticalScrollIndicator={false}
                                data={[
                                    ...(historyFilter === 'all' || historyFilter === 'attendance' ? (studentStats?.attendance || []) : []),
                                    ...(historyFilter === 'all' || historyFilter === 'payments' ? (studentStats?.payments || []) : [])
                                ].sort((a: any, b: any) => {
                                    const dateA = a.date || a.month;
                                    const dateB = b.date || b.month;
                                    return dateB.localeCompare(dateA);
                                })}
                                keyExtractor={(item, index) => index.toString()}
                                renderItem={({ item }) => renderHistoryItem(item)}
                            />
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Add Student Modal */}
            <Modal visible={isModalVisible} animationType="slide" transparent>
                <View className="flex-1 justify-end bg-black/70">
                    <GlassCard rounded className="bg-white dark:bg-[#0c183a] p-10 h-[65%] rounded-t-[50px] border-0">
                        <View className="flex-row justify-between items-center mb-10">
                            <Text className="text-3xl font-black text-[#0b2447] dark:text-white uppercase tracking-tighter">{t('addStudent')}</Text>
                            <TouchableOpacity onPress={() => setIsModalVisible(false)} className="bg-gray-100 dark:bg-white/10 p-3 rounded-2xl">
                                <X size={24} color="#6b7280" strokeWidth={3} />
                            </TouchableOpacity>
                        </View>

                        <View className="mb-6">
                            <Text className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-2 tracking-widest">{t('studentName')}</Text>
                            <TextInput
                                className="bg-gray-50 dark:bg-white/5 p-6 text-[#0b2447] dark:text-white rounded-3xl font-black text-xl border border-gray-100 dark:border-white/5"
                                placeholder={t('studentName')}
                                placeholderTextColor="#9ca3af"
                                value={newName}
                                onChangeText={setNewName}
                            />
                        </View>

                        <View className="mb-12">
                            <Text className="text-[10px] font-black text-gray-400 uppercase ml-2 mb-2 tracking-widest">{t('parentPhone')}</Text>
                            <TextInput
                                className="bg-gray-50 dark:bg-white/5 p-6 text-[#0b2447] dark:text-white rounded-3xl font-black text-xl border border-gray-100 dark:border-white/5"
                                placeholder="0xxxxxxxxx"
                                placeholderTextColor="#9ca3af"
                                keyboardType="phone-pad"
                                value={newPhone}
                                onChangeText={setNewPhone}
                            />
                        </View>

                        <TouchableOpacity
                            onPress={handleAddStudent}
                            className="bg-[#6b21a8] py-6 rounded-3xl items-center"
                        >
                            <Text className="text-white font-black text-xl uppercase tracking-widest">{t('save')}</Text>
                        </TouchableOpacity>
                    </GlassCard>
                </View>
            </Modal>
        </View>
    );
}
