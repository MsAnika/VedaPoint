import React from 'react';
import { StyleSheet, View, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';

interface ScreenWrapperProps {
    children: React.ReactNode;
    withScrollView?: boolean;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ children, withScrollView = true }) => {
    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.darkGreen} />
            {withScrollView ? (
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {children}
                </ScrollView>
            ) : (
                <View style={styles.content}>{children}</View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.darkGreen,
    },
    scrollContent: {
        paddingBottom: 20,
        flexGrow: 1,
    },
    content: {
        flex: 1,
    },
});
