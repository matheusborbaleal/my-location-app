
import { router } from 'expo-router';
import React from 'react';
import styledComponents from 'styled-components/native';
import { FavoriteLocation } from '../context/LocationsContext';

interface LocationItemProps {
    item: FavoriteLocation;
}

const ItemContainer = styledComponents.TouchableOpacity`
    background-color: #ffffff;
    padding: 16px;
    margin-vertical: 8px;
    margin-horizontal: 16px;
    border-radius: 8px;
    elevation: 2;
    shadow-color: #000;
    shadow-offset: 0px 1px;
    shadow-opacity: 0.2;
    shadow-radius: 1.41px;
    border-left-width: 5px;
    border-left-color: ${(props: { itemColor: string }) => props.itemColor || 'gray'};
`;

const ItemName = styledComponents.Text`
    font-size: 18px;
    font-weight: bold;
`;

const ItemCoords = styledComponents.Text`
    font-size: 14px;
    color: #666;
    margin-top: 4px;
`;


export default function LocationItem({ item }: LocationItemProps) {

    const handlePress = () => {
        console.log('Item da lista pressionado:', item.name);

        router.push({
            pathname: '/details',
            params: {
                id: item.id,
                name: item.name,
                latitude: item.latitude,
                longitude: item.longitude,
                color: item.color
            },
        });
    };

    return (
        <ItemContainer onPress={handlePress} itemColor={item.color}>
            <ItemName>{item.name}</ItemName>
            <ItemCoords>
                Lat: {item.latitude.toFixed(4)}, Lon: {item.longitude.toFixed(4)}
            </ItemCoords>
        </ItemContainer>
    );
}