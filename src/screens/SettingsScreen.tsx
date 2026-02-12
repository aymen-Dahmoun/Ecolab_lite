import React from 'react';
import { View, Text, Switch, TouchableOpacity, Linking, I18nManager, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { GlassCard } from '../components/GlassCard';
import { Globe, Moon, Sun, ExternalLink, ChevronRight } from 'lucide-react-native';
import { cn } from '../utils/cn';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SettingsScreen() {
    const { t, i18n } = useTranslation();
    const insets = useSafeAreaInsets();
    const { isDarkMode, toggleTheme } = useThemeStore();

    const changeLanguage = async (lng: string) => {
        await i18n.changeLanguage(lng);
        const isRTL = lng === 'ar';
        if (I18nManager.isRTL !== isRTL) {
            I18nManager.forceRTL(isRTL);
        }
    };

    return (
        <View className="flex-1 bg-white dark:bg-[#071033]" style={{ paddingTop: insets.top }}>
            <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>
                <Text className="text-4xl font-extrabold text-[#0b2447] dark:text-white tracking-tight mb-10">{t('settings')}</Text>
                <Text className="text-gray-400 dark:text-gray-500 font-black uppercase text-xs tracking-widest mb-4 px-1">{t('appearance')}</Text>
                <GlassCard className="mb-10 py-5 px-6 flex-row justify-between items-center rounded-2xl">
                    <View className="flex-row items-center">
                        <View className={cn("p-3 rounded-2xl", isDarkMode ? "bg-purple-900/40" : "bg-purple-100")}>{isDarkMode ? <Moon size={22} color="#7c3aed" /> : <Sun size={22} color="#6b21a8" />}</View>
                        <Text className="text-xl font-bold text-[#0b2447] dark:text-white ml-4">{isDarkMode ? t('darkMode') : t('lightMode')}</Text>
                    </View>
                    <Switch value={isDarkMode} onValueChange={toggleTheme} trackColor={{ false: "#e5e7eb", true: "#6b21a8" }} thumbColor={"#ffffff"} />
                </GlassCard>
                <Text className="text-gray-400 dark:text-gray-500 font-black uppercase text-xs tracking-widest mb-4 px-1">{t('language')}</Text>
                <GlassCard className="mb-10 p-2 rounded-2xl overflow-hidden">
                    {[{ label: 'English', code: 'en' }, { label: 'Français', code: 'fr' }, { label: 'العربية', code: 'ar' }].map((lang) => (
                        <TouchableOpacity key={lang.code} onPress={() => changeLanguage(lang.code)} className={cn("flex-row justify-between items-center p-5 rounded-xl", i18n.language === lang.code ? "bg-[#6b21a8]/10 dark:bg-[#6b21a8]/20" : "")}>
                            <Text className={cn("text-lg font-bold", i18n.language === lang.code ? "text-[#6b21a8] dark:text-white" : "text-[#0b2447] dark:text-gray-400")}>{lang.label}</Text>
                            {i18n.language === lang.code && <Globe size={20} color="#6b21a8" />}
                        </TouchableOpacity>
                    ))}
                </GlassCard>
                <Text className="text-gray-400 dark:text-gray-500 font-black uppercase text-xs tracking-widest mb-4 px-1">{t('support')}</Text>
                <TouchableOpacity onPress={() => Linking.openURL('https://ecolabdz.studio')} className="mb-10">
                    <GlassCard className="flex-row justify-between items-center py-6 px-6 rounded-2xl">
                        <View className="flex-row items-center">
                            <View className="bg-purple-100 dark:bg-purple-900/40 p-3 rounded-2xl"><ExternalLink size={22} color="#6b21a8" /></View>
                            <Text className="text-xl font-bold text-[#0b2447] dark:text-white ml-4">ecolabdz.studio</Text>
                        </View>
                        <ChevronRight size={20} color="#9ca3af" />
                    </GlassCard>
                </TouchableOpacity>
                <View className="items-center py-10 opacity-30"><Text className="text-[#0b2447] dark:text-white font-black tracking-widest text-lg">{t('appName')}</Text><Text className="text-gray-500 font-bold mt-1">v1.0.0</Text></View>
            </ScrollView>
        </View>
    );
}
