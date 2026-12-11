import { useLocalSearchParams } from "expo-router";

import DetalleCursos from "../../src/views/DetalleCursos";

export default function CursoDetalle(){
    const {id} = useLocalSearchParams();
    return <DetalleCursos id={id}/>
}