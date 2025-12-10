export class Transportes{
#capacidad;
    constructor(modelo, marca, capacidad,extra){
        this.marca=marca
        this.modelo=modelo
        this.#capacidad=capacidad
        this.extra=extra
    }

    set capacidad (nuevaCapacidad) {
        if(nuevaCapacidad<0){
            console.log("La capacidad es negativa")
        }else{
          this.#capacidad=nuevaCapacidad
        }
    }
      
    get descripcion(){
      return `El vehiculo es de marca ${this.marca}, modelo ${this.modelo} y tiene una 
      capacidad de ${this.#capacidad}`
    }
    
    arrancar(){
        return ('Estoy arrancando....')
    }

    detener(){
        return ('Me estoy deteniendo...')
    }
}

