import { Curso } from "../models/curso";

const API_URL = 'https://6a721c9bf687776c13f10573.mockapi.io/Cursos';

export async function listarCursos() {
    try{
        const response = await fetch(API_URL);
        if (!response.ok){
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const cursos = await response.json();
        return cursos.map(
            (curso) => new Curso(
                curso.id, 
                curso.Nombre, 
                curso.Duracion)
        );
    }catch(error){
        console.error('error al obtener los datos',error);
        throw error;
    }

    }