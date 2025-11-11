
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface FavoriteLocation {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    color: string;
}

interface ILocationsContext {
    locations: FavoriteLocation[];
    addLocation: (location: Omit<FavoriteLocation, 'id'>) => Promise<void>;
    updateLocation: (id: string, newLocation: Partial<FavoriteLocation>) => Promise<void>;
    deleteLocation: (id: string) => Promise<void>;
    loading: boolean;
}

const LocationsContext = createContext<ILocationsContext | undefined>(undefined);

const STORAGE_KEY = '@MyLocations';

export const LocationsProvider = ({ children }: { children: ReactNode }) => {
    const [loading, setLoading] = useState(true);
    const [locations, setLocations] = useState<FavoriteLocation[]>([]);

    useEffect(() => {
        loadLocations();
    }, []);

    const saveToStorage = async (data: FavoriteLocation[]) => {
        try {
            const jsonValue = JSON.stringify(data);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        } catch (e) {
            console.error('Falha ao salvar locais no storage', e);
        }
    };

    const loadLocations = async () => {
        setLoading(true);
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            if (jsonValue != null) {
                setLocations(JSON.parse(jsonValue));
            } else {
                setLocations([]);
            }
        } catch (e) {
            console.error('Falha ao carregar locais do storage', e);
            setLocations([]);
        } finally {
            setLoading(false);
        }
    };

    const addLocation = async (location: Omit<FavoriteLocation, 'id'>) => {
        try {
            const newId = new Date().getTime().toString();
            const newLocation = { ...location, id: newId };
            const updatedLocations = [...locations, newLocation];

            setLocations(updatedLocations);
            await saveToStorage(updatedLocations);
        } catch (e) {
            console.error('Falha ao adicionar local', e);
        }
    };

    const updateLocation = async (id: string, newLocationData: Partial<FavoriteLocation>) => {
        try {
            const updatedLocations = locations.map(loc =>
                loc.id === id ? { ...loc, ...newLocationData } : loc
            );

            setLocations(updatedLocations);
            await saveToStorage(updatedLocations);
        } catch (e) {
            console.error('Falha ao atualizar local', e);
        }
    };

    const deleteLocation = async (id: string) => {
        try {
            const updatedLocations = locations.filter(loc => loc.id !== id);

            setLocations(updatedLocations);
            await saveToStorage(updatedLocations);
        } catch (e) {
            console.error('Falha ao deletar local', e);
        }
    };

    return (
        <LocationsContext.Provider
            value={{
                locations,
                addLocation,
                updateLocation,
                deleteLocation,
                loading
            }}
        >
            {children}
        </LocationsContext.Provider>
    );
};

export const useLocations = () => {
    const context = useContext(LocationsContext);
    if (context === undefined) {
        throw new Error('useLocations deve ser usado dentro de um LocationsProvider');
    }
    return context;
};