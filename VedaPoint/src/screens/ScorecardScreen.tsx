import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../constants/theme';
import { ImpactRing } from '../components/ImpactRing';

const ITEMS = [
    { id: '1', name: 'Sprouted Millet\n& Seed Blend', score: 85, status: 'OK' },
    { id: '2', name: 'Organic Milk\nOats', score: 40, status: 'POOR' },
    { id: '3', name: 'Fresh Spinach\nMILK', score: 90, status: '48 HRS\nSPOILAGE' },
    { id: '4', name: '48 HRS TILL\nSPOILAGE', score: 60, status: '+' },
];

export const ScorecardScreen = () => {

    const renderItem = ({ item }: { item: any }) => (
        <View style={styles.itemRow}>
            <View style={styles.ringContainer}>
                <ImpactRing score={item.score} size={50} strokeWidth={4} label="" color={COLORS.gold} />
            </View>
            <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
            </View>
            <View style={styles.itemStatus}>
                {item.status === '+' ? (
                    <TouchableOpacity style={styles.addBtn} onPress={() => console.log('Add item', item.id)}>
                        <Text style={styles.addBtnText}>+</Text>
                    </TouchableOpacity>
                ) : (
                    <Text style={[styles.statusText, item.status === 'POOR' && { color: COLORS.alertRed }]}>
                        {item.status}
                    </Text>
                )}
            </View>
        </View>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>IMPACT SCORECARD</Text>
            </View>

            <View style={styles.content}>
                <FlatList
                    data={ITEMS}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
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
        flex: 1,
        backgroundColor: COLORS.beige,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 20,
        marginTop: 20,
    },
    list: {
        paddingBottom: 20,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    ringContainer: {
        marginRight: 16,
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        color: COLORS.darkGreen,
        fontWeight: 'bold',
        fontSize: 14,
    },
    itemStatus: {
        justifyContent: 'center',
        alignItems: 'flex-end',
        minWidth: 60,
    },
    statusText: {
        color: COLORS.textSecondary,
        fontSize: 10,
        fontWeight: 'bold',
        textAlign: 'right',
    },
    addBtn: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: COLORS.darkGreen,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addBtnText: {
        color: COLORS.beige,
        fontSize: 20,
        fontWeight: 'bold',
    }
});
