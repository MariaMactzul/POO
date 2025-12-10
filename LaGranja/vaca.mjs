import { AnimalesGranja } from "./animales.mjs"

export class Vaca extends AnimalesGranja{
    constructor(litrosDeLecheDiario, nombre, especie, genero, tipoAlimentacion){//El constructor recibe de la superClase el resto de Parametros
        super(nombre, especie, genero, tipoAlimentacion)//La palabra reservada super asigna los que recibio de la superClase
        this.litrosDeLecheDiario=litrosDeLecheDiario//Asigna el volor al objeto
    }
}