import {
  View,
  Text,
  ActivityIndicator,
  Pressable,
  StyleSheet
} from 'react-native';

import { useRouter } from 'expo-router';

import {
  useCursoDetalleViewModel
} from '../viewmodels/useCursoDetalleViewModel';

export default function DetalleCursos({ id }) {

  const router = useRouter();

  const {
    curso,
    cargando,
    error,
    recargar
  } = useCursoDetalleViewModel(id);

  if (cargando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text>Cargando información...</Text>
      </View>
    );
  }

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

  return (
    <View style={styles.contenedor}>

      <Text style={styles.titulo}>
        Detalle del curso
      </Text>

      <View style={styles.tarjeta}>

        <Text style={styles.nombre}>
          {curso.nombre}
        </Text>

        <Text style={styles.informacion}>
          ID: {curso.id}
        </Text>

        <Text style={styles.informacion}>
          Duración: {curso.duracion} horas
        </Text>

      </View>

      <Pressable
        style={styles.boton}
        onPress={() => router.back()}
      >
        <Text style={styles.textoBoton}>
          Volver a los cursos
        </Text>
      </Pressable>

    </View>
  );
}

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
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12
  },

  nombre: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 15
  },

  informacion: {
    fontSize: 16,
    marginBottom: 10,
    color: '#555'
  },

  boton: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center'
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold'
  },

  error: {
    color: 'red'
  }

});