import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { COLORS } from '../constants/theme';

interface ImpactRingProps {
    score: number; // 0 to 100
    size?: number;
    strokeWidth?: number;
    label?: string;
    color?: string;
}

export const ImpactRing: React.FC<ImpactRingProps> = ({
    score,
    size = 200,
    strokeWidth = 15,
    label = 'IMPACT SCORE',
    color = COLORS.gold
}) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const progress = score / 100;
    const strokeDashoffset = circumference - progress * circumference;
    const fontSize = size * 0.25; // Dynamic font size

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Svg width={size} height={size}>
                {/* Background Circle */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={COLORS.beige} // Keep background ring subtle or change if needed. 
                    // Actually, if bg is beige, stroke beige is invisible. 
                    // But let's assume the user wants the ring logic as is, just fixing text.
                    strokeWidth={strokeWidth}
                    fill="none"
                    opacity={0.2}
                />
                {/* Progress Circle */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={color}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={`${circumference} ${circumference}`}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${size / 2}, ${size / 2}`}
                />
            </Svg>
            <View style={styles.content}>
                <Text style={[styles.score, { fontSize, color: COLORS.darkGreen }]}>{score}%</Text>
                {label && size > 100 && <Text style={styles.label}>{label}</Text>}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    score: {
        fontWeight: 'bold',
        // fontSize and color are now dynamic
    },
    label: {
        fontSize: 12,
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        marginTop: 4,
    },
});
