
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useLocations } from '../context/LocationsContext';

const MARKER_COLORS = ['red', 'blue', 'green', 'yellow', 'purple'];

export default function DetailScreen() {
    const params = useLocalSearchParams();
    const { id, name, latitude, longitude, color } = params;

    const { updateLocation, deleteLocation } = useLocations();

    const [currentName, setCurrentName] = useState(name as string);
    const [currentColor, setCurrentColor] = useState(color as string);

    const handleUpdate = async () => {
        if (!currentName) {
            Alert.alert('Erro', 'O nome não pode ficar em branco.');
            return;
        }

        try {
            await updateLocation(id as string, {
                name: currentName,
                color: currentColor,
            });

            Alert.alert('Sucesso', 'Localização atualizada!');
            router.back();

        } catch (e) {
            Alert.alert('Erro', 'Não foi possível atualizar a localização.');
        }
    };

    const handleDelete = () => {
        Alert.alert(
            "Apagar Localização",
            `Você tem certeza que quer apagar "${name}"?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Apagar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteLocation(id as string);
                            router.back();
                        } catch (e) {
                            Alert.alert('Erro', 'Não foi possível apagar a localização.');
                        }
                    }
                }
            ]
        );
    };

    const lat = parseFloat(latitude as string).toFixed(4);
    const lon = parseFloat(longitude as string).toFixed(4);

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.label}>Nome do Local</Text>
            <TextInput
                style={styles.input}
                value={currentName}
                onChangeText={setCurrentName}
            />

            <Text style={styles.label}>Cor do Marcador</Text>
            <View style={styles.colorContainer}>
                {MARKER_COLORS.map((c) => (
                    <TouchableOpacity
                        key={c}
                        style={[
                            styles.colorOption,
                            { backgroundColor: c },
                            currentColor === c && styles.colorOptionSelected,
                        ]}
                        onPress={() => setCurrentColor(c)}
                    />
                ))}
            </View>

            <Button title="Salvar Alterações" onPress={handleUpdate} />

            <View style={styles.infoBox}>
                <Text style={styles.infoLabel}>ID:</Text>
                <Text style={styles.infoText}>{id}</Text>

                <Text style={styles.infoLabel}>Latitude:</Text>
                <Text style={styles.infoText}>{lat}</Text>

                <Text style={styles.infoLabel}>Longitude:</Text>
                <Text style={styles.infoText}>{lon}</Text>
            </View>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}
            >
                <Text style={styles.deleteButtonText}>Apagar Localização</Text>
            </TouchableOpacity>
        </ScrollView>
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
        marginBottom: 10,
    },
    colorContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
        marginBottom: 20,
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
    infoBox: {
        marginTop: 30,
        padding: 15,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
    },
    infoLabel: {
        fontSize: 12,
        color: '#666',
    },
    infoText: {
        fontSize: 16,
        marginBottom: 10,
    },
    deleteButton: {
        marginTop: 30,
        padding: 15,
        backgroundColor: '#e74c3c',
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 50,
    },
    deleteButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});