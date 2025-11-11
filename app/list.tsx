
import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import LocationItem from '../components/LocationItem';
import { FavoriteLocation, useLocations } from '../context/LocationsContext';

export default function ListScreen() {
    const { locations, loading } = useLocations();

    const renderItem = ({ item }: { item: FavoriteLocation }) => (
        <LocationItem item={item} />
    );

    if (loading) {
        return (
            <View style={styles.centeredContainer}>
                <ActivityIndicator size="large" />
                <Text>Carregando locais...</Text>
            </View>
        );
    }

    if (locations.length === 0) {
        return (
            <View style={styles.centeredContainer}>
                <Text style={styles.emptyText}>Nenhuma localização favorita salva.</Text>
                <Text style={styles.emptyText}>Adicione uma no mapa!</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={locations}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                style={styles.list}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
    },
    list: {
        flex: 1,
        width: '100%',
    },
    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
});