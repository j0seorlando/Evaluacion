
const API_URL = "https://retoolapi.dev/E6VwHg/data"

export async function getIncidencias() {
    try{
        //Llamada a la API
        const respuesta = await fetch(API_URL);//Por defecto es GET
        if(!respuesta.ok){
            console.error("Error al obtener Incidencia");
            throw new Error("Error al obtener las Incidencias")
            return; //Evita la ejecucion del codigo
        }
const Incidencias = await respuesta.json();

return Incidencias;

    }catch(error){
alert("Hubo un error al obtener personas: " + error);
throw error;
    }
}

export async function createIncidencias(Incidencia) {
    try{
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(Incidencia)
        })

        if(!respuesta.ok){
            throw new Error("Error al crear el registro");
        }

        const nuevaIncidencia = await respuesta.json();

        return nuevaIncidencia; //Retornamos la respuesta de la API al controller
    }catch(error){
        alert("Hubo un error al crear el registro" +error)
        throw error;
    }
}

export async function deleteIncidencia(id) {
    try{
        const respuesta = await fetch(`${API_URL}/${id}`,{
            method: "DELETE"
        })

        if(!respuesta.ok){
            throw new Error("Error al eliminar el registro");
        }
            return true;
            
    }catch(error){
        console.error("Error al eliminar Incidencia: " + error)
        throw error;
    }
}

export async function getIncidencia(id){
    try{
        //Llamada a la API
        const respuesta = await fetch((`${API_URL}/${id}`));//Por defecto es GET
        if(!respuesta.ok){
            console.error("Error al obtener la Incidencia");
            throw new Error("Error al obtener la Incidencia")
            return; //Evita la ejecucion del codigo
        }

        const Incidencias = await respuesta.json(); //Convertir a JSON para mostrar en JS
        
        return Incidencias; //Enviamos el JSON al controller
    }catch(error){
        alert("Hubo un error al obtener la Incidencia: " + error);
        throw error;
    }
}export async function actualizarIncidencia(id, Incidencia) {
    try {
const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
headers: {
    "Content-Type" : "application/json"
},
body: JSON.stringify(Incidencia)
}

) ;
if(!respuesta.ok){
throw new Error("Error al actualizar la Incidencia: " + respuesta.statusText);

}
const IncidenciaActualizada = await respuesta.json();
return IncidenciaActualizada; //Enviamos el dato actualizado al controller

    }
    catch (error){
console.error("Error al actualizar Incidencia: " + error);
throw error;
    }

}





