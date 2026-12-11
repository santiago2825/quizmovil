import { useState, useEffect } from "react";
import { listarCursos } from "../services/cursosService";

export function useCursosViewModels(){
    const [cursos, setCursos] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError]= useState(null);

    const obtenerCursos = async()=>{
        setCargando(true);
        setError(null);

        try{
            const data = await listarCursos();
            setCursos(data);

        }catch(err){
            setError(err.message || 'error al cargar cursos');
        }finally{
            setCargando(false);
        }
    };
    useEffect(()=>{
        obtenerCursos();
    }, []);
    return{
        cursos,
        cargando,
        error,
        recargar: obtenerCursos
    };
}