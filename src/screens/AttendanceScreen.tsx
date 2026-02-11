import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useStudentStore } from '../store/useStudentStore';
import { GlassCard } from '../components/GlassCard';
import { Calendar as RNCalendar } from 'react-native-calendars';
import { CalendarDays, Check, X, Clock, ChevronDown, UserCheck, Calendar } from 'lucide-react-native';
import { cn } from '../utils/cn';
import { useThemeStore } from '../store/useThemeStore';

export default function AttendanceScreen() {
    const { t } = useTranslation();
    const { students, attendance, markAttendance } = useStudentStore();
    const { isDarkMode } = useThemeStore();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [isCalendarVisible, setIsCalendarVisible] = useState(false);

    const getStatus = (studentId: string) => {
        return attendance.find(a => a.date === selectedDate && a.studentId === studentId)?.status;
    };

    const markedDates = {
        [selectedDate]: { selected: true, disableTouchEvent: true, selectedColor: '#6b21a8', textColor: 'white' }
    };

    const presentCount = students.filter(s => getStatus(s.id) === 'present').length;

    return (
        <View className="flex-1 bg-white dark:bg-[#071033]">
            <View className="px-6 pt-10 flex-1">
                <View className="flex-row justify-between items-end mb-10">
                    <View>
                        <Text className="text-4xl font-black text-[#0b2447] dark:text-white tracking-tighter">
                            {t('attendance')}
                        </Text>
                        <Text className="text-[#6b21a8] font-black uppercase text-[10px] tracking-widest mt-1">Management Registry</Text>
                    </View>
                    <View className="items-end">
                        <Text className="text-gray-400 font-bold text-[10px] uppercase">Students Present</Text>
                        <Text className="text-xl font-black text-[#22c55e]">{presentCount}/{students.length}</Text>
                    </View>
                </View>

                <TouchableOpacity
                    onPress={() => setIsCalendarVisible(true)}
                    className="flex-row justify-between items-center mb-12 bg-gray-50 dark:bg-white/5 p-2 rounded-[30px] border border-gray-100 dark:border-white/5 shadow-sm"
                >
                    <View className="flex-row items-center ml-2">
                        <View className="bg-[#6b21a8] p-3 rounded-2xl mr-4 shadow-lg shadow-purple-900/30">
                            <Calendar size={18} color="white" strokeWidth={2.5} />
                        </View>
                        <View>
                            <Text className="text-gray-400 font-bold text-[10px] uppercase">Active Date</Text>
                            <Text className="text-xl font-black text-[#0b2447] dark:text-white">
                                {new Date(selectedDate).toLocaleDateString(undefined, { day: '2-digit', month: 'long', year: 'numeric' })}
                            </Text>
                        </View>
                    </View>
                    <View className="bg-white dark:bg-white/10 p-4 rounded-[24px] shadow-sm mr-1">
                        <ChevronDown size={20} color="#6b21a8" strokeWidth={3} />
                    </View>
                </TouchableOpacity>

                <FlatList
                    data={students}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        const status = getStatus(item.id);
                        return (
                            <GlassCard className="mb-5 py-5 px-6 rounded-[32px] bg-white/40 dark:bg-white/5 shadow-sm border-gray-100 dark:border-white/5">
                                <View className="flex-row justify-between items-center mb-4">
                                    <View className="flex-row items-center flex-1">
                                        <View className="w-2 h-2 rounded-full bg-blue-500 mr-3" />
                                        <Text className="text-xl font-black text-[#0b2447] dark:text-white pr-4" numberOfLines={1}>{item.name}</Text>
                                    </View>
                                    <View className={cn(
                                        "px-3 py-1 rounded-full",
                                        status === 'present' ? "bg-green-100 dark:bg-green-900/30" : status === 'absent' ? "bg-red-100 dark:bg-red-900/30" : status === 'excused' ? "bg-amber-100 dark:bg-amber-900/30" : status === 'late' ? "bg-purple-100 dark:bg-purple-900/30" : "bg-gray-100 dark:bg-white/10"
                                    )}>
                                        <Text className={cn(
                                            "text-[10px] font-black uppercase tracking-widest",
                                            status === 'present' ? "text-green-500" : status === 'absent' ? "text-red-500" : status === 'excused' ? "text-amber-500" : status === 'late' ? "text-purple-500" : "text-gray-400"
                                        )}>{status ? t(status) : '---'}</Text>
                                    </View>
                                </View>

                                <View className="flex-row gap-3">
                                    <TouchableOpacity
                                        onPress={() => markAttendance(selectedDate, item.id, 'present')}
                                        className={cn(
                                            "flex-1 py-4 rounded-2xl items-center",
                                            status === 'present' ? 'bg-[#22c55e] shadow-lg shadow-green-900/40' : 'bg-gray-50 dark:bg-white/5'
                                        )}
                                    >
                                        <Check size={20} color={status === 'present' ? 'white' : '#9ca3af'} strokeWidth={3} />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() => markAttendance(selectedDate, item.id, 'late')}
                                        className={cn(
                                            "flex-1 py-4 rounded-2xl items-center",
                                            status === 'late' ? 'bg-[#7c3aed] shadow-lg shadow-purple-900/40' : 'bg-gray-50 dark:bg-white/5'
                                        )}
                                    >
                                        <Clock size={20} color={status === 'late' ? 'white' : '#9ca3af'} strokeWidth={2.5} />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() => markAttendance(selectedDate, item.id, 'absent')}
                                        className={cn(
                                            "flex-1 py-4 rounded-2xl items-center",
                                            status === 'absent' ? 'bg-[#ef4444] shadow-lg shadow-red-900/40' : 'bg-gray-50 dark:bg-white/5'
                                        )}
                                    >
                                        <X size={20} color={status === 'absent' ? 'white' : '#9ca3af'} strokeWidth={3} />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() => markAttendance(selectedDate, item.id, 'excused')}
                                        className={cn(
                                            "flex-1 py-4 rounded-2xl items-center",
                                            status === 'excused' ? 'bg-[#f59e0b] shadow-lg shadow-amber-900/40' : 'bg-gray-50 dark:bg-white/5'
                                        )}
                                    >
                                        <Calendar size={20} color={status === 'excused' ? 'white' : '#9ca3af'} strokeWidth={2.5} />
                                    </TouchableOpacity>
                                </View>
                            </GlassCard>
                        );
                    }}
                    ListEmptyComponent={
                        <View className="items-center justify-center mt-20 opacity-20">
                            <UserCheck size={64} color="#6b21a8" />
                            <Text className="text-gray-500 mt-6 font-black uppercase text-lg tracking-widest">No Student Data</Text>
                        </View>
                    }
                />
            </View>

            <Modal visible={isCalendarVisible} animationType="fade" transparent>
                <View className="flex-1 justify-center bg-black/90 px-6">
                    <GlassCard rounded className="bg-white dark:bg-[#0c183a] p-10 rounded-[50px] shadow-2xl border-0">
                        <View className="flex-row justify-between items-center mb-8 px-2">
                            <View>
                                <Text className="text-3xl font-black text-[#0b2447] dark:text-white tracking-tighter">{t('selectDate')}</Text>
                                <Text className="text-[#6b21a8] font-black uppercase text-[10px] tracking-widest mt-1">Calendar Picker</Text>
                            </View>
                            <TouchableOpacity onPress={() => setIsCalendarVisible(false)} className="bg-gray-100 dark:bg-white/10 p-3 rounded-2xl">
                                <X size={24} color="#6b7280" strokeWidth={3} />
                            </TouchableOpacity>
                        </View>
                        <RNCalendar
                            onDayPress={day => {
                                setSelectedDate(day.dateString);
                                setIsCalendarVisible(false);
                            }}
                            markedDates={markedDates}
                            theme={{
                                backgroundColor: 'transparent',
                                calendarBackground: 'transparent',
                                textSectionTitleColor: isDarkMode ? '#888' : '#b6c1cd',
                                selectedDayBackgroundColor: '#6b21a8',
                                selectedDayTextColor: '#ffffff',
                                todayTextColor: '#7c3aed',
                                dayTextColor: isDarkMode ? '#fff' : '#2d4150',
                                textDisabledColor: isDarkMode ? '#333' : '#d9e1e8',
                                monthTextColor: isDarkMode ? '#fff' : '#0b2447',
                                arrowColor: '#6b21a8',
                                textDayFontSize: 16,
                                textMonthFontSize: 20,
                                textDayHeaderFontSize: 14,
                                textDayFontWeight: 'bold',
                                textMonthFontWeight: 'black',
                            }}
                        />
                    </GlassCard>
                </View>
            </Modal>
        </View>
    );
}
