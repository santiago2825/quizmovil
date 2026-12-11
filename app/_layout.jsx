import { Stack } from "expo-router";
export default function RootLayout(){
    return(
        <Stack>
            <Stack.Screen
            name="index"
            options={{
                title:'lista de cursos'
            }}/>
            <Stack.Screen
            name="curso/[id]"
            options={{
                title:'detalles del curso'
            }}/>
        </Stack>
    );
}