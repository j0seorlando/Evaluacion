//Traemos el metodo creado en el service
import { createIncidencias, getIncidencias,deleteIncidencia,getIncidencia,actualizarIncidencia } from "../services/personasService.js";



//Llamamos al TBODY para imprimir la informacion
const tablasIncidencias = document.getElementById("tablaIncidencias")

//Referencias a elementos de HTML
const idIncidencia = document.getElementById("idIncidencia");
const btnCancelar = document.getElementById("btnCancelar");
const txtequipo = document.getElementById("txtequipo");
const txtubicacion = document.getElementById("txtubicacion");
const txtproblema = document.getElementById("txtproblema");
const txtestado = document.getElementById("txtestado")
const btnGuardar = document.getElementById("btnGuardar");
const formIncidencia = document.getElementById("formIncidencia");

//Funcion para las incidencias en la tabla
async function cargarIncidencias(){
    try{

        const Incidencias = await getIncidencias();

        //Vaciamos la tabla
        tablasIncidencias.innerHTML = "";

        //Imprimimos una fila en el TBODY por cada registro
        Incidencias.forEach( (Incidencia) => {
            tablasIncidencias.innerHTML += `<tr>
                                <td>${Incidencia.id}</td>
                                <td>${Incidencia.equipo}</td>
                                <td>${Incidencia.ubicacion}</td>
                                <td>${Incidencia.problema}</td>
                                <td>${Incidencia.estado}</td>
                                <td>
                                    <button class="btn btn-danger btn-sm" onclick="borrarIncidencia(${Incidencia.id})">Eliminar 🗑</button>
                                    <button class="btn btn-warning btn-sm" onclick="colocarDatosFormulario(${Incidencia.id})">Editar 🖊</button>
                                </td>
                            </tr>`
        } );

    }catch(error){
        alert("No se pudieron cargar las Incidencias: " + error)
    }
}

//Llamada al metodo cuando ya cargo todo el contenido de la pagina
document.addEventListener("DOMContentLoaded", cargarIncidencias());

//Funcion para agregar registros
formIncidencia.addEventListener("submit", async function (e) {
    e.preventDefault(); //Evitamos que el formulario se envie y se recargue la página

    const id = idIncidencia.value.trim();
    const equipo = txtequipo.value.trim();
    const ubicacion = txtubicacion.value.trim();
    const problema = txtproblema.value.trim();
const estado = txtestado.value.trim();

    if(equipo == "" || ubicacion == "" || problema ==""|| estado==""){
        alert("Debes llena todos los campos")
    }

    const Incidencia = {
        equipo: equipo,
        ubicacion: ubicacion,
        problema: problema,
        estado: estado
    };

    try{
        //Si hay ID, quiere decir que vamos a actualizar
        if (id != ""){
            await actualizarIncidencia(id,Incidencia);
            alert("Incidencia actualizada");
        }
        else {
            await createIncidencias(Incidencia);
            alert("La incidencia fue creada satisfactoriamente");
            }
            
                }catch(error){
                    alert("Error : " + error)
                }
            
                limpiarFormulario();
            
                await cargarIncidencias(); //Recarga la tabla
            });

            function limpiarFormulario(){
                formIncidencia.reset();//Borrar la informacion del formulario
            idIncidencia.value = ""; //Quitar el ID del campo "hidden"
            
            btnGuardar.textContent = "Guardar";
            btnCancelar.classList.add = ("d-none"); //Escondemos el boton de nuevo
            }
            // enlazar formulario
            btnCancelar.addEventListener("click", limpiarFormulario)
            
            //Función para eliminar Incidencias
            async function borrarIncidencia(id) {
                const confirmar = confirm("¿Desea eliminar a esta Incindencia?")
            
                if(!confirmar){
                    return; //Ya no se borra la incidencia
                }
            
                try{
                    await deleteIncidencia(id); //1
                    alert("Registro eliminado exitosamente"); //2
                    limpiarFormulario();//3
                    await cargarIncidencias(); //4s
            
            
            
                }catch(error){
                    alert("No se pudo eliminar la Incidencia: " + error);
                }
            }

            //Funcion para colocar los datos del registro seleccionado en el formulario

async function colocarDatosFormulario(id){

    try {
    //Traemos los datos de la Incidencia seleccionada
    const Incidencia = await getIncidencia(id);
    
    //Llenamos los campos del formulario
    idIncidencia.value = Incidencia.id;
    txtequipo.value = Incidencia.equipo;
    txtubicacion.value = Incidencia.ubicacion;
    txtproblema.value = Incidencia.problema;
    txtestado.value = Incidencia.estado;
    //Cambiamos temporalmente el texto del boton Guardar
    
    btnGuardar.textContent = "Actualizar";
    
    //Remover la calse "d-none" de cancelar para que este aparezca
    btnCancelar.classList.remove("d-none");
    }
    
    catch(error){
    alert("No se pueden cargar los datos del registro" + error);
    console.error(error);
    
    }
    }
    
    window.borrarIncidencia = borrarIncidencia;
    window.colocarDatosFormulario = colocarDatosFormulario
    








