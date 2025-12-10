import { Granja } from "./granja.mjs";
import { Pollo } from "./pollo.mjs";
import { Vaca } from "./vaca.mjs";
import { Empleado } from "./empleado.mjs";

let TipoAnimal = document.querySelector('#TipoAnimal')
let genero = document.querySelector('#Genero')
let btnVerAnimales = document.querySelector('#verAnimales')
let btnEliminar = document.querySelector('#EliminarAnimal')
let btnAgregar = document.querySelector('#AgregarAnimal')
let InputNombre = document.querySelector('#Nombre')
let InputEspecie = document.querySelector('#Especie')
let litrosLeche = document.querySelector('#LitrosLeche')
let animal = {}
let cont = document.querySelector('.container2')
let InputAlimentacion = document.querySelector('#Alimentacion')
let Leche=document.querySelector('#Leche')

//Crear una Granja
const DanielGranja = new Granja('La Granja del Borrego', 3)

//Empleados
const empleado1 = new Empleado('Daniel', 'Lara', '100', 'Capataz')
DanielGranja.agregarEmpleados(empleado1)
DanielGranja.verEmpleados()
DanielGranja.verAnimales()

const filtroAnimal = () => {

    if (TipoAnimal.value == 'Pollo') {
        litrosLeche.classList.add('d-none')
        const Pollito = new Pollo(InputNombre.value, InputEspecie.value, genero.value, InputAlimentacion.value)//instanciamos objeto nuevo, UN ANIMAL
        DanielGranja.agregarAnimal(Pollito)
        animal = Pollito

    } else if (TipoAnimal.value == 'Vaca') {
        litrosLeche.classList.remove('d-none')
        const Vaquita = new Vaca(Leche.value, InputNombre.value, InputEspecie.value, genero.value, InputAlimentacion.value)
        DanielGranja.agregarAnimal(Vaquita)
        animal = Vaquita
    }

}

const agregar = (nombre, especie, genero, alimentacion) => {

    const fila = `
        <tr>
            <td>${nombre}</td>
            <td>${especie}</td>
            <td>${genero}</td>
            <td>${alimentacion}</td>
        </tr>
    `

    cont.innerHTML += fila

}

TipoAnimal.addEventListener('change',(event)=>{
    filtroAnimal()
})

btnAgregar.addEventListener('click', (event) => {
    event.preventDefault()
    filtroAnimal()
    agregar(InputNombre.value, InputEspecie.value, genero.value, InputAlimentacion.value)
})

btnEliminar.addEventListener('click', (event) => {
    event.preventDefault()
    DanielGranja.eliminarAnimal(animal)

})

btnVerAnimales.addEventListener('click', (event) => {
    event.preventDefault()
    DanielGranja.verAnimales()
})





