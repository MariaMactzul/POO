import { Transportes } from "./Transportes.mjs";

export class Biclicleta extends Transportes{
    constructor(marca, modelo, capacidad, tipo){
        super(marca, modelo, capacidad)
        this.tipo=tipo
    }

    arrancar(){
        return ('La Bicileta empieza a moverse')
    }
}