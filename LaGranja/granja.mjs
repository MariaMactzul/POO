export class Granja {
    nombre;
    #animales;
    #capacidad;
    #empleados;
    constructor(nombre, capacidad) {
        this.nombre=nombre
        this.#animales = []
        this.#capacidad = capacidad
        this.#empleados = []
    }

    agregarAnimal(animal) {
        if (this.#animales.length < this.#capacidad) {
            this.#animales.push(animal)
           console.log('Se ha agrgado un animal nuevo')
        }
        else {
            console.log('Su granja esta llena')
        }

    }

    eliminarAnimal(animal) {
        this.#animales=this.#animales.filter(item=>item.id!=animal.id)
        console.log('Se ha eliminado un animal')
    }

    agregarEmpleados(empleado) {
        this.#empleados.push(empleado)
        console.log('Se agrgo un empleado')
    }

    eliminarEmpleado() {

    }

    verEmpleados(){
        console.log(this.#empleados) 
    }

    verAnimales() {
        console.log(this.#animales) 
    }

    verCapacidad() {
        console.log(this.#capacidad)
    }

    verCantidadporTipo(tipo){
       return this.#animales.filter((animal)=>animal instanceof tipo).length
    }
}