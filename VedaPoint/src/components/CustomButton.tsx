import React from 'react';
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { COLORS } from '../constants/theme';

interface CustomButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline';
}

export const CustomButton: React.FC<CustomButtonProps> = ({ title, variant = 'primary', style, ...props }) => {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'primary': return COLORS.gold;
            case 'secondary': return COLORS.beige;
            case 'outline': return 'transparent';
            default: return COLORS.gold;
        }
    };

    const getTextColor = () => {
        switch (variant) {
            case 'primary': return COLORS.textPrimary;
            case 'secondary': return COLORS.textPrimary;
            case 'outline': return COLORS.gold;
            default: return COLORS.textPrimary;
        }
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: getBackgroundColor(), borderColor: COLORS.gold, borderWidth: variant === 'outline' ? 1 : 0 },
                style
            ]}
            {...props}
        >
            <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
});
