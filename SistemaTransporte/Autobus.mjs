import { Transportes } from "./Transportes.mjs";

export class Autobus extends Transportes{
    constructor(marca, modelo, capacidad, empresa){
        super(marca, modelo, capacidad)
        this.empresa=empresa
    }

    arrancar(){
        return (`El autobus de la empresa: ${this.empresa} esta saliendo ....`)
    }
}

