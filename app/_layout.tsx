
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { LocationsProvider } from '../context/LocationsContext';

function HeaderListButton() {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push('/list')}
      style={styles.headerButton}
    >
      <Ionicons
        name="list" 
        size={26}  
        color="#000000ff"
      />
    </Pressable>
  );
}

export default function AppLayout() {
  return (
    <LocationsProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: 'Mapa de Favoritos',
            headerRight: () => <HeaderListButton />,
          }}
        />

        <Stack.Screen
          name="list"
          options={{
            title: 'Lista de Favoritos',
          }}
        />

        <Stack.Screen
          name="details"
          options={{
            title: 'Detalhes do Local',
          }}
        />

        <Stack.Screen
          name="add"
          options={{
            title: 'Adicionar Novo Local',
          }}
        />
      </Stack>
    </LocationsProvider>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    padding: 5,
  },
});