export class Estacion{
    nombre;
    #transportes;
    constructor(nombre){
        this.nombre=nombre
        this.#transportes=[]
    }

    agregarTransporte(transporte){
        this.#transportes.push(transporte)
        console.log('Se ha agragado un transporte nuevo')
    }
}