import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { Camera, CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { COLORS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';

export const ScanScreen = () => {
    const [permission, requestPermission] = useCameraPermissions();
    const navigation = useNavigation();

    if (!permission) {
        // Camera permissions are still loading.
        return <ScreenWrapper><View /></ScreenWrapper>;
    }

    if (!permission.granted) {
        return (
            <ScreenWrapper>
                <View style={styles.permissionContainer}>
                    <Text style={styles.message}>We need your permission to show the camera</Text>
                    <TouchableOpacity onPress={requestPermission} style={styles.permButton}>
                        <Text style={styles.permButtonText}>Grant Permission</Text>
                    </TouchableOpacity>
                </View>
            </ScreenWrapper>
        );
    }

    return (
        <View style={styles.container}>
            <CameraView style={styles.camera} facing="back">
                <View style={styles.overlay}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                            <Text style={styles.backText}>{'<'}</Text>
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>SCAN TO SUSTAINABILITY</Text>
                        <View style={{ width: 20 }} />
                    </View>

                    <View style={styles.scannerFrame}>
                        <View style={styles.cornerTL} />
                        <View style={styles.cornerTR} />
                        <View style={styles.cornerBL} />
                        <View style={styles.cornerBR} />
                    </View>

                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={styles.scanBtn}
                            onPress={() => navigation.navigate('Choice' as never)}
                        >
                            <View style={styles.scanBtnInner} />
                        </TouchableOpacity>
                        <Text style={styles.instruction}>Scan a barcode to check impact</Text>
                    </View>
                </View>
            </CameraView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    message: {
        color: COLORS.beige,
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 16,
    },
    permButton: {
        backgroundColor: COLORS.gold,
        padding: 12,
        borderRadius: 8,
    },
    permButtonText: {
        color: COLORS.darkGreen,
        fontWeight: 'bold',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 60,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    headerTitle: {
        color: COLORS.gold,
        fontWeight: 'bold',
        fontSize: 14,
        letterSpacing: 1,
    },
    backBtn: {
        padding: 8,
    },
    backText: {
        color: COLORS.beige,
        fontSize: 24,
    },
    scannerFrame: {
        width: 250,
        height: 250,
        alignSelf: 'center',
        justifyContent: 'space-between',
    },
    cornerTL: { position: 'absolute', top: 0, left: 0, width: 40, height: 40, borderTopWidth: 4, borderLeftWidth: 4, borderColor: COLORS.gold },
    cornerTR: { position: 'absolute', top: 0, right: 0, width: 40, height: 40, borderTopWidth: 4, borderRightWidth: 4, borderColor: COLORS.gold },
    cornerBL: { position: 'absolute', bottom: 0, left: 0, width: 40, height: 40, borderBottomWidth: 4, borderLeftWidth: 4, borderColor: COLORS.gold },
    cornerBR: { position: 'absolute', bottom: 0, right: 0, width: 40, height: 40, borderBottomWidth: 4, borderRightWidth: 4, borderColor: COLORS.gold },
    footer: {
        padding: 40,
        alignItems: 'center',
    },
    scanBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: COLORS.beige,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    scanBtnInner: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: COLORS.beige,
    },
    instruction: {
        color: COLORS.beige,
        fontSize: 14,
    }
});
