import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity, useWindowDimensions,
    View
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';

import LocationItem from '../components/LocationItem';
import { FavoriteLocation, useLocations } from '../context/LocationsContext';

const TABLET_BREAKPOINT = 600;

export default function MapScreen() {
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [initialRegion, setInitialRegion] = useState<Region | null>(null);

    const { locations, loading: locationsLoading } = useLocations();
    const { width } = useWindowDimensions();

    const isTablet = width >= TABLET_BREAKPOINT;

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                setErrorMsg('Permissão para aceder à localização foi negada.');
                return;
            }

            try {
                let currentLocation = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Low,
                });

                setLocation(currentLocation);

                const region = {
                    latitude: currentLocation.coords.latitude,
                    longitude: currentLocation.coords.longitude,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                };
                setInitialRegion(region);

            } catch (error) {

                const mockLocation = {
                    coords: {
                        latitude: -22.9068,
                        longitude: -43.1729,
                        altitude: null,
                        accuracy: null,
                        altitudeAccuracy: null,
                        heading: null,
                        speed: null,
                    }
                };

                const region = {
                    latitude: mockLocation.coords.latitude,
                    longitude: mockLocation.coords.longitude,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                };
                setInitialRegion(region);

            }
        })();
    }, []);

    const handleMarkerPress = (location: FavoriteLocation) => {
        router.push({
            pathname: '/details',
            params: {
                id: location.id,
                name: location.name,
                latitude: location.latitude,
                longitude: location.longitude,
                color: location.color
            },
        });
    };

    const renderItem = ({ item }: { item: FavoriteLocation }) => (
        <LocationItem item={item} />
    );

    if ((!initialRegion && !errorMsg) || locationsLoading) {
        return (
            <View style={styles.centeredContainer}>
                <ActivityIndicator size="large" />
                <Text>Obtendo localização e carregando favoritos...</Text>
            </View>
        );
    }

    if (errorMsg) {
        return (
            <View style={styles.centeredContainer}>
                <Text>{errorMsg}</Text>
            </View>
        );
    }

    const renderMobileLayout = () => (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={initialRegion!}
                showsUserLocation={true}
            >
                {location && (
                    <Marker
                        coordinate={{ latitude: location.coords.latitude, longitude: location.coords.longitude }}
                        title="Sua Localização"
                        pinColor="blue"
                    />
                )}
                {locations.map((loc) => (
                    <Marker
                        key={loc.id}
                        coordinate={{ latitude: loc.latitude, longitude: loc.longitude }}
                        title={loc.name}
                        pinColor={loc.color}
                        onPress={() => handleMarkerPress(loc)}
                    />
                ))}
            </MapView>

            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/add')}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );

    const renderTabletLayout = () => (
        <View style={styles.tabletContainer}>

            <View style={styles.tabletMapPane}>
                <MapView
                    style={styles.map}
                    initialRegion={initialRegion!}
                    showsUserLocation={true}
                >
                    {location && (
                        <Marker
                            coordinate={{ latitude: location.coords.latitude, longitude: location.coords.longitude }}
                            title="Sua Localização"
                            pinColor="blue"
                        />
                    )}
                    {locations.map((loc) => (
                        <Marker
                            key={loc.id}
                            coordinate={{ latitude: loc.latitude, longitude: loc.longitude }}
                            title={loc.name}
                            pinColor={loc.color}
                            onPress={() => handleMarkerPress(loc)}
                        />
                    ))}
                </MapView>
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => router.push('/add')}
                >
                    <Text style={styles.fabText}>+</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.tabletListPane}>
                <Text style={styles.listTitle}>Locais Favoritos</Text>
                {locations.length === 0 ? (
                    <View style={styles.centeredContainer}>
                        <Text>Nenhum local salvo.</Text>
                    </View>
                ) : (
                    <FlatList
                        data={locations}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        style={{ width: '100%' }}
                    />
                )}
            </View>

        </View>
    );

    return isTablet ? renderTabletLayout() : renderMobileLayout();
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#007bff',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
    },
    fabText: {
        fontSize: 30,
        color: 'white',
        lineHeight: 30,
    },
    tabletContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    tabletMapPane: {
        flex: 0.6,
    },
    tabletListPane: {
        flex: 0.4,
        backgroundColor: '#f0f0f0',
        borderLeftWidth: 1,
        borderLeftColor: '#ccc',
    },
    listTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        margin: 20,
        textAlign: 'center',
    },
});