import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ProductCard } from '../components/ProductCard';
import { COLORS } from '../constants/theme';
import { CustomButton } from '../components/CustomButton';

export const ChoiceScreen = () => {
    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>BAD CHOICE</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.sectionTitle}>BAD CHOICE</Text>
                <ProductCard
                    title="Sprouted Millet & Seed Blend"
                    subtitle="Contains processed additives"
                    tag="HIGH IMPACT"
                    variant="highlight"
                />

                <View style={styles.divider}>
                    <View style={styles.line} />
                    <Text style={styles.dividerText}>SPLIT SCREEN</Text>
                    <View style={styles.line} />
                </View>

                <Text style={styles.sectionTitle}>BETTER ALTERNATIVE</Text>
                <ProductCard
                    title="Organic Sprouted Millet"
                    subtitle="100% Selected"
                    tag="SUSTAINABLE"
                    variant="highlight"
                    style={styles.alternativeCard}
                />

                <View style={styles.savingsContainer}>
                    <Text style={styles.savingsText}>30% LESS SATURATED FAT</Text>
                </View>

                <CustomButton
                    title="WHY THIS?"
                    variant='primary'
                    style={styles.whyBtn}
                />
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        padding: 20,
        alignItems: 'center',
    },
    headerTitle: {
        color: COLORS.gold,
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    content: {
        padding: 20,
        flex: 1,
    },
    sectionTitle: {
        color: COLORS.beige,
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10,
        opacity: 0.8,
        textAlign: 'center',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.gold,
        opacity: 0.5,
    },
    dividerText: {
        color: COLORS.gold,
        marginHorizontal: 10,
        fontSize: 10,
        fontWeight: 'bold',
    },
    alternativeCard: {
        marginBottom: 0,
    },
    savingsContainer: {
        backgroundColor: COLORS.beige,
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        marginVertical: 20,
    },
    savingsText: {
        color: COLORS.darkGreen,
        fontWeight: 'bold',
        fontSize: 12,
    },
    whyBtn: {
        marginTop: 'auto',
    }
});
