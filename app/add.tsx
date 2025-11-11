import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useLocations } from '../context/LocationsContext';

const MARKER_COLORS = ['red', 'blue', 'green', 'yellow', 'purple'];

export default function AddLocationScreen() {
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [color, setColor] = useState(MARKER_COLORS[0]);
    const [isLoading, setIsLoading] = useState(false);

    const { addLocation } = useLocations();

    const handleSave = async () => {
        if (!name || !address) {
            Alert.alert('Erro', 'Por favor, preencha o nome e o endereço.');
            return;
        }

        setIsLoading(true);

        try {
            const geocodedResults = await Location.geocodeAsync(address);

            if (geocodedResults.length === 0) {
                Alert.alert('Endereço não encontrado', 'Por favor, tente um endereço mais específico.');
                setIsLoading(false);
                return;
            }

            const { latitude, longitude } = geocodedResults[0];

            await addLocation({
                name,
                latitude,
                longitude,
                color: color,
            });

            setIsLoading(false);
            router.back();

        } catch (e) {
            console.error(e);
            setIsLoading(false);
            Alert.alert('Erro', 'Não foi possível buscar as coordenadas para este endereço.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Nome do Local</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Ex: Minha Casa"
                editable={!isLoading}
            />

            <Text style={styles.label}>Endereço</Text>
            <TextInput
                style={styles.input}
                value={address}
                onChangeText={setAddress}
                placeholder="Ex: Av. Paulista, 1000, São Paulo"
                editable={!isLoading}
            />

            <Text style={styles.label}>Cor do Marcador</Text>
            <View style={styles.colorContainer}>
                {MARKER_COLORS.map((c) => (
                    <TouchableOpacity
                        key={c}
                        style={[
                            styles.colorOption,
                            { backgroundColor: c },
                            color === c && styles.colorOptionSelected,
                        ]}
                        onPress={() => setColor(c)}
                        disabled={isLoading}
                    />
                ))}
            </View>

            {isLoading ? (
                <ActivityIndicator size="large" style={{ marginTop: 20 }} />
            ) : (
                <Button title="Salvar Localização" onPress={handleSave} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 5,
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        backgroundColor: '#f9f9f9',
    },
    colorContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 20,
    },
    colorOption: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    colorOptionSelected: {
        borderWidth: 3,
        borderColor: '#000',
    },
});