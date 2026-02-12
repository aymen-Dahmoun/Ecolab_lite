import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import { GlassCard } from '../components/GlassCard';
import { useStudentStore, Note } from '../store/useStudentStore';
import { Users, CreditCard, PlusCircle, StickyNote, Trash2, Edit3, X, ChevronRight, LayoutDashboard, Sparkles, TrendingUp, Wallet } from 'lucide-react-native';
import { cn } from '../utils/cn';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DashboardScreen() {
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();
    const { students, attendance, payments, notes, addNote, updateNote, deleteNote } = useStudentStore();

    const today = new Date().toISOString().split('T')[0];
    const currentMonth = today.substring(0, 7);

    const totalStudents = students.length;
    const presentToday = attendance.filter(a => a.date === today && (a.status === 'present' || a.status === 'late')).length;
    const unpaidCount = students.length - payments.filter(p => p.month === currentMonth && p.status === 'paid').length;

    const totalCollectedCurrentMonth = payments
        .filter(p => p.month === currentMonth && p.status === 'paid')
        .reduce((sum, p) => sum + (parseFloat(p.amount || '0') || 0), 0);

    const [isNoteModalVisible, setIsNoteModalVisible] = useState(false);
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [noteTitle, setNoteTitle] = useState('');
    const [noteContent, setNoteContent] = useState('');
    const [viewingNote, setViewingNote] = useState<Note | null>(null);

    const handleSaveNote = () => {
        if (!noteTitle || !noteContent) return;
        if (editingNote) {
            updateNote(editingNote.id, { title: noteTitle, content: noteContent });
        } else {
            addNote({ title: noteTitle, content: noteContent });
        }
        closeModal();
    };

    const closeModal = () => {
        setIsNoteModalVisible(false);
        setEditingNote(null);
        setNoteTitle('');
        setNoteContent('');
        setViewingNote(null);
    };

    const startEditNote = (note: Note) => {
        setEditingNote(note);
        setNoteTitle(note.title);
        setNoteContent(note.content);
        setIsNoteModalVisible(true);
        setViewingNote(null);
    };

    return (
        <View className="flex-1 bg-white dark:bg-[#071033]" style={{ paddingTop: insets.top }}>
            <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>
                {/* Advanced Header */}
                <View className="flex-row justify-between items-start mb-12">
                    <View>
                        <View className="flex-row items-center mb-1">
                            <Sparkles size={16} color="#6b21a8" className="mr-2" strokeWidth={3} />
                            <Text className="text-[#6b21a8] font-black uppercase text-[10px] tracking-widest">{t('welcome')}</Text>
                        </View>
                        <Text className="text-4xl font-black text-[#0b2447] dark:text-white tracking-tighter">
                            {t('overview')}
                        </Text>
                    </View>
                    <View className="bg-purple-100 dark:bg-purple-900/40 p-4 rounded-[24px]">
                        <LayoutDashboard size={28} color="#6b21a8" strokeWidth={2.5} />
                    </View>
                </View>

                {/* Hero Revenue Card */}
                <GlassCard className="mb-10 p-8 rounded-[40px] bg-[#6b21a8] border-0 overflow-hidden">
                    {/* Decorative Background Circles */}
                    <View className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                    <View className="absolute -bottom-20 -left-10 w-60 h-60 bg-white/5 rounded-full" />

                    <View className="flex-row justify-between items-center mb-6">
                        <View className="bg-white/20 p-3 rounded-2xl">
                            <Wallet size={24} color="white" strokeWidth={2.5} />
                        </View>
                        <View className="flex-row items-center bg-white/20 px-4 py-2 rounded-full">
                            <TrendingUp size={14} color="white" className="mr-2" strokeWidth={3} />
                            <Text className="text-white text-[10px] font-black uppercase tracking-widest">{t('monthlyGrowth')}</Text>
                        </View>
                    </View>

                    <Text className="text-white/70 font-bold uppercase text-[10px] tracking-widest mb-1">{t('totalRevenueThisMonth')}</Text>
                    <View className="flex-row items-end">
                        <Text className="text-5xl font-black text-white">{totalCollectedCurrentMonth}</Text>
                        <Text className="text-xl font-black text-white/50 ml-4 mb-2">{t('currency')}</Text>
                    </View>
                </GlassCard>

                {/* Stats Row */}
                <View className="flex-row justify-between mb-12">
                    <GlassCard className="w-[48%] py-8 items-center rounded-[32px] border-0 bg-gray-50 dark:bg-white/5">
                        <View className="bg-purple-100 dark:bg-purple-900/40 p-3 rounded-2xl mb-4">
                            <Users size={24} color="#6b21a8" strokeWidth={2.5} />
                        </View>
                        <Text className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-1">{t('totalStudents')}</Text>
                        <Text className="text-3xl font-black text-[#0b2447] dark:text-white">{totalStudents}</Text>
                    </GlassCard>

                    <GlassCard className="w-[48%] py-8 items-center rounded-[32px] border-0 bg-gray-50 dark:bg-white/5">
                        <View className="bg-purple-100 dark:bg-purple-900/40 p-3 rounded-2xl mb-4">
                            <TrendingUp size={24} color="#6b21a8" strokeWidth={2.5} />
                        </View>
                        <Text className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-1">{t('attendance')}</Text>
                        <Text className="text-3xl font-black text-[#0b2447] dark:text-white">{presentToday}/{totalStudents}</Text>
                    </GlassCard>
                </View>

                {/* Notes Title */}
                <View className="flex-row justify-between items-center mb-8 px-2">
                    <View>
                        <Text className="text-3xl font-black text-[#0b2447] dark:text-white tracking-tighter">{t('notes')}</Text>
                        <Text className="text-[#6b21a8] font-black uppercase text-[10px] tracking-widest mt-1">{t('personalJournal')}</Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => setIsNoteModalVisible(true)}
                        className="bg-[#6b21a8] w-14 h-14 rounded-2xl items-center justify-center"
                    >
                        <PlusCircle size={28} color="white" strokeWidth={2.5} />
                    </TouchableOpacity>
                </View>

                {/* Notes List */}
                <View className="mb-24 px-1">
                    {(notes || []).length > 0 ? (
                        notes.map((note) => (
                            <TouchableOpacity key={note.id} onPress={() => setViewingNote(note)} className="mb-6">
                                <GlassCard className="py-6 px-8 flex-row justify-between items-center rounded-[30px] border-gray-100 dark:border-white/5">
                                    <View className="flex-1 pr-6">
                                        <Text className="font-black text-[#0b2447] dark:text-white text-xl mb-1.5" numberOfLines={1}>{note.title}</Text>
                                        <View className="flex-row items-center">
                                            <View className="w-2 h-2 rounded-full bg-[#6b21a8] mr-3" />
                                            <Text className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
                                                {new Date(note.createdAt).toLocaleDateString(undefined, { day: '2-digit', month: 'short' })}
                                            </Text>
                                        </View>
                                    </View>
                                    <View className="bg-gray-100 dark:bg-white/10 p-2 rounded-full">
                                        <ChevronRight size={18} color="#6b21a8" strokeWidth={3} />
                                    </View>
                                </GlassCard>
                            </TouchableOpacity>
                        ))
                    ) : (
                        <View className="items-center py-20 opacity-20">
                            <StickyNote size={64} color="#6b21a8" />
                            <Text className="text-gray-500 mt-6 font-black uppercase text-lg tracking-widest">{t('noNotes')}</Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Note Modals (Add/Edit and View) - Keeping them functional with rounded corners */}
            <Modal visible={isNoteModalVisible} animationType="slide" transparent>
                <View className="flex-1 justify-end bg-black/80">
                    <GlassCard rounded className="bg-white dark:bg-[#0c183a] p-10 h-[85%] rounded-t-[50px] border-0">
                        <View className="flex-row justify-between items-center mb-10">
                            <Text className="text-3xl font-black text-[#0b2447] dark:text-white uppercase tracking-tighter">
                                {editingNote ? t('editNote') : t('addNote')}
                            </Text>
                            <TouchableOpacity onPress={closeModal} className="bg-gray-100 dark:bg-white/10 p-3 rounded-2xl">
                                <X size={24} color="#6b7280" strokeWidth={3} />
                            </TouchableOpacity>
                        </View>

                        <TextInput
                            className="bg-gray-50 dark:bg-white/5 p-6 text-[#0b2447] dark:text-white mb-6 rounded-3xl font-black text-xl border border-gray-100 dark:border-white/5"
                            placeholder={t('noteTitle')}
                            placeholderTextColor="#6b7280"
                            value={noteTitle}
                            onChangeText={setNoteTitle}
                        />
                        <TextInput
                            className="bg-gray-50 dark:bg-white/5 p-6 text-[#0b2447] dark:text-white mb-12 rounded-3xl h-72 text-lg font-medium border border-gray-100 dark:border-white/5"
                            placeholder={t('noteContent')}
                            placeholderTextColor="#6b7280"
                            multiline
                            textAlignVertical="top"
                            value={noteContent}
                            onChangeText={setNoteContent}
                        />

                        <TouchableOpacity
                            onPress={handleSaveNote}
                            className="bg-[#6b21a8] py-6 rounded-3xl items-center"
                        >
                            <Text className="text-white font-black text-xl uppercase tracking-widest">{t('save')}</Text>
                        </TouchableOpacity>
                    </GlassCard>
                </View>
            </Modal>

            <Modal visible={!!viewingNote} animationType="fade" transparent>
                <View className="flex-1 justify-center bg-black/90 px-6">
                    <GlassCard rounded className="bg-white dark:bg-[#0c183a] p-12 rounded-[50px] border-0">
                        <View className="flex-row justify-between items-center mb-8">
                            <Text className="text-4xl font-black text-[#0b2447] dark:text-white flex-1 mr-6 tracking-tighter">{viewingNote?.title}</Text>
                            <TouchableOpacity onPress={() => setViewingNote(null)} className="bg-gray-100 dark:bg-white/10 p-3 rounded-2xl">
                                <X size={24} color="#6b7280" strokeWidth={3} />
                            </TouchableOpacity>
                        </View>
                        <ScrollView className="max-h-[400px]">
                            <Text className="text-[#0b2447] dark:text-gray-200 text-xl leading-8 font-medium italic opacity-80">
                                {viewingNote?.content}
                            </Text>
                        </ScrollView>
                        <View className="flex-row justify-end mt-12 gap-6">
                            <TouchableOpacity
                                onPress={() => viewingNote && Alert.alert(t('deleteNote'), t('confirmDelete'), [
                                    { text: t('cancel'), style: 'cancel' },
                                    { text: t('deleteNote'), onPress: () => { deleteNote(viewingNote.id); setViewingNote(null); }, style: 'destructive' }
                                ])}
                                className="bg-red-50 dark:bg-red-900/20 p-5 rounded-3xl"
                            >
                                <Trash2 size={24} color="#ef4444" strokeWidth={2.5} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => viewingNote && startEditNote(viewingNote)}
                                className="bg-[#6b21a8] flex-1 py-5 rounded-3xl items-center"
                            >
                                <Text className="text-white font-black uppercase tracking-widest text-lg">{t('editNote')}</Text>
                            </TouchableOpacity>
                        </View>
                    </GlassCard>
                </View>
            </Modal>
        </View>
    );
}
