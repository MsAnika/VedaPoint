import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { COLORS, SHADOWS } from '../constants/theme';
import { CustomButton } from './CustomButton';

interface ProductCardProps {
    title: string;
    subtitle?: string;
    tag?: string;
    actionLabel?: string;
    onAction?: () => void;
    variant?: 'default' | 'highlight';
    style?: ViewStyle;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    title,
    subtitle,
    tag,
    actionLabel,
    onAction,
    variant = 'default',
    style
}) => {
    return (
        <View style={[styles.card, variant === 'highlight' && styles.highlightCard, style]}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>{title}</Text>
                    {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                </View>
                {tag && (
                    <View style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                    </View>
                )}
            </View>

            {actionLabel && (
                <CustomButton
                    title={actionLabel}
                    onPress={onAction}
                    style={styles.button}
                    variant={variant === 'highlight' ? 'primary' : 'outline'}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.mediumGreen,
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        ...SHADOWS.medium,
    },
    highlightCard: {
        backgroundColor: COLORS.darkGreen,
        borderWidth: 1,
        borderColor: COLORS.gold,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.beige,
        marginBottom: 4,
        maxWidth: '80%',
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(253, 251, 247, 0.7)',
    },
    tag: {
        backgroundColor: COLORS.gold,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    tagText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: COLORS.darkGreen,
    },
    button: {
        paddingVertical: 12,
    },
});
