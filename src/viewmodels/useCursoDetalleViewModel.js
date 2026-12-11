import { useState, useEffect } from 'react';
import { listarCursos } from '../services/cursosService';

export function useCursoDetalleViewModel(id) {

  const [curso, setCurso] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const obtenerCurso = async () => {
    setCargando(true);
    setError(null);

    try {
      const cursos = await listarCursos();

      const resultado = cursos.find(
        (item) => String(item.id) === String(id)
      );

      if (!resultado) {
        throw new Error('No se encontró el curso');
      }

      setCurso(resultado);

    } catch (err) {
      setError(err.message || 'Error al consultar el curso');

    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    if (id) {
      obtenerCurso();
    }
  }, [id]);

  return {
    curso,
    cargando,
    error,
    recargar: obtenerCurso
  };
}