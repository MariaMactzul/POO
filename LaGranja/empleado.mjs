export class Empleado{
    constructor(nombre, apellidos, sueldo, cargo){
        this.id=Math.floor(Math.random()*2000)
        this.nombre=nombre
        this.apellidos=apellidos
        this.sueldo=sueldo
        this.cargo=cargo
    }


}