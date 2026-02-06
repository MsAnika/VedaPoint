import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { ImpactRing } from '../components/ImpactRing';
import { COLORS, SHADOWS } from '../constants/theme';
import { CustomButton } from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';

export const DashboardScreen = () => {
    const navigation = useNavigation();

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>THE IMPACT DASHBOARD</Text>
            </View>

            <View style={styles.chartContainer}>
                <ImpactRing score={80} size={250} label="IMPACT SCORECARD" />
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statRow}>
                    <Text style={styles.statLabel}>10 LBS WASTE SAVED</Text>
                    <Text style={styles.statValue}>18%</Text>
                </View>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: '18%' }]} />
                </View>

                <View style={[styles.statRow, { marginTop: 16 }]}>
                    <Text style={styles.statLabel}>188%</Text>
                    <Text style={styles.statValue}>6 DOORS</Text>
                </View>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: '60%' }]} />
                </View>

                <Text style={styles.footerText}>OVER LAST MONTH</Text>
            </View>

            <View style={styles.actions}>
                {/* Mocking bottom toggle */}
                <View style={styles.toggleContainer}>
                    <View style={styles.toggleBtnActive}><Text style={styles.toggleTextActive}>WALMART 10/10/2026</Text></View>
                    <View style={styles.toggleBtn}><Text style={styles.toggleText}>OPEN LOSE MODES</Text></View>
                </View>

                <View style={{ marginTop: 20, gap: 10 }}>
                    <CustomButton title="START SCAN" onPress={() => navigation.navigate('Scan' as never)} />
                    <CustomButton title="VIEW SCORECARD" variant="secondary" onPress={() => navigation.navigate('Scorecard' as never)} />
                </View>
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
    chartContainer: {
        alignItems: 'center',
        marginVertical: 40,
    },
    statsContainer: {
        padding: 20,
        backgroundColor: COLORS.beige,
        marginHorizontal: 20,
        borderRadius: 16,
        ...SHADOWS.medium,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    statLabel: {
        color: COLORS.darkGreen,
        fontWeight: 'bold',
        fontSize: 14,
    },
    statValue: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: '#E0E0E0',
        borderRadius: 3,
        width: '100%',
    },
    progressBarFill: {
        height: 6,
        backgroundColor: COLORS.gold,
        borderRadius: 3,
    },
    footerText: {
        textAlign: 'center',
        marginTop: 20,
        color: COLORS.textSecondary,
        fontSize: 10,
    },
    actions: {
        padding: 20,
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.beige,
        borderRadius: 30,
        padding: 4,
        ...SHADOWS.medium,
    },
    toggleBtnActive: {
        backgroundColor: COLORS.darkGreen,
        borderRadius: 26,
        paddingVertical: 10,
        paddingHorizontal: 16,
        flex: 1,
        alignItems: 'center',
    },
    toggleBtn: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    toggleTextActive: {
        color: COLORS.beige,
        fontSize: 10,
        fontWeight: 'bold',
    },
    toggleText: {
        color: COLORS.textPrimary,
        fontSize: 10,
        fontWeight: 'bold',
    }

});
