import { Transportes } from "./Transportes.mjs";

export class Tren extends Transportes{
    constructor(marca, modelo, capacidad, vagones){
        super(marca, modelo, capacidad)
        this.vagones=vagones
    }

    arrancar(){
        return ('El tren esta arrancando desde la estacion')
    }
}