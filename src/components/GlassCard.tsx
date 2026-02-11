import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '../utils/cn';

interface GlassCardProps extends ViewProps {
    children: React.ReactNode;
    className?: string;
    rounded?: boolean;
}

export const GlassCard = ({ children, className, rounded = false, ...props }: GlassCardProps) => {
    return (
        <View
            className={cn(
                "bg-white/70 dark:bg-[#0c183a]/60 border border-white/20 dark:border-white/5 p-4",
                rounded ? "rounded-3xl" : "rounded-none",
                className
            )}
            {...props}
        >
            {children}
        </View>
    );
};
