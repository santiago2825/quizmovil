import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    Pressable,
    StyleSheet
} from 'react-native'

import { useRouter } from 'expo-router'
import { useCursosViewModels } from '../viewmodels/useCursosViewModel'

export default function ListaCursos() {

    // Utilizar el ViewModel
    const {
        cursos,
        cargando,
        error,
        recargar
    } = useCursosViewModels();

    // Navegación
    const router = useRouter();

    // Mostrar mientras carga
    if (cargando) {
        return (
        <View style={styles.centrado}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text>Cargando cursos...</Text>
        </View>
        );
    }

    // Mostrar si ocurre un error
    if (error) {
        return (
        <View style={styles.centrado}>
            <Text style={styles.error}>{error}</Text>

            <Pressable
            style={styles.boton}
            onPress={recargar}
            >
            <Text style={styles.textoBoton}>
                Intentar nuevamente
            </Text>
            </Pressable>
        </View>
        );
    }

    // Mostrar lista de cursos
    return (
        <View style={styles.contenedor}>

        <Text style={styles.titulo}>
            Cursos disponibles
        </Text>

        <FlatList
            data={cursos}
            keyExtractor={(item) => item.id.toString()}
            refreshing={cargando}
            onRefresh={recargar}
            ListEmptyComponent={
            <Text>No hay cursos disponibles.</Text>
            }
            renderItem={({ item }) => (

            <Pressable
                style={styles.tarjeta}
                onPress={() =>
                router.push(`/curso/${item.id}`)
                }
            >

                <Text style={styles.nombre}>
                nombre:{item.nombre}
                </Text>

                <Text style={styles.duracion}>
                Duración: {item.duracion} 
                </Text>

                <Text style={styles.detalle}>
                Ver detalles →
                </Text>

            </Pressable>
            )}
        />

        </View>
    );
    };

const styles = StyleSheet.create({

    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f3f4f6'
    },

    centrado: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },

    titulo: {
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 20
    },

    tarjeta: {
        backgroundColor: '#ffffff',
        padding: 18,
        marginBottom: 15,
        borderRadius: 12
    },

    nombre: {
        fontSize: 19,
        fontWeight: 'bold'
    },

    duracion: {
        fontSize: 15,
        color: '#6b7280',
        marginTop: 8
    },

    detalle: {
        color: '#2563eb',
        marginTop: 12,
        fontWeight: 'bold'
    },

    error: {
        color: 'red',
        marginBottom: 15
    },

    boton: {
        backgroundColor: '#2563eb',
        padding: 12,
        borderRadius: 8
    },

    textoBoton: {
        color: '#ffffff',
        fontWeight: 'bold'
    }

    });