//Herencia
class AnimalesGranja{
    constructor(nombre,especie,genero,tipoAlimentacion){
        this.nombre=nombre
        this.especie=especie
        this.genero=genero
        this.tipoAlimentacion=tipoAlimentacion
    }

    comer(){
        console.log(`${this.nombre} esta comiendo`)
    }
    caminar(){
        console.log(`${this.nombre} esta caminando`)
    }
    dormir(){
        console.log(`${this.nombre} esta Zzzzzz`)
    }
    reproducirse(){
        console.log(`${this.nombre} se esta reproduciendo ...`)
    }
}

class Vaca extends AnimalesGranja{
    constructor(litrosDeLecheDiario, nombre, especie, genero, tipoAlimentacion){//El constructor recibe de la superClase el resto de Parametros
        super(nombre, especie, genero, tipoAlimentacion)//La palabra reservada super asigna los que recibio de la superClase
        this.litrosDeLecheDiario=litrosDeLecheDiario//Asigna el volor al objeto
    }
}

const MiVaquita=new Vaca(10, 'Pepita', 'Mamifero','Hembra', 'Herbivoro')
// MiVaquita.dormir()
// MiVaquita.reproducirse()
// console.log(MiVaquita)

class Pollos extends AnimalesGranja{
    constructor(HuevosDiarios, nombre, especie, genero, tipoAlimentacion){
        super(nombre, especie, genero, tipoAlimentacion)
        this.HuevosDiarios=HuevosDiarios
    }

    Volar(){
        console.log(`${this.nombre} Puede volar!!!!`)
    }
    reproducirse(pareja){
        console.log(`${this.nombre}, esta con ${pareja}`)
    }
}

const MiPollito=new Pollos(15, 'Gallileta', 'Ave', 'Hembra', 'Herbivoro')
// console.log(MiPollito)
// MiPollito.reproducirse()
// MiPollito.Volar()

let array=[]
array.push(MiPollito, MiVaquita)
//console.log(array)

class Granja{
    constructor(Tamanio, Animales, Trabajadores, Duenio){
        this.Tamanio=Tamanio
        this.Animales=Animales
        this.Trabajadores=Trabajadores
        this.Duenio=Duenio
    }

    Refugiar(){
        console.log('Cuido a los Animales')
    }
}

const granjita=new Granja(300, `${JSON.stringify(array)}`, 'Pancracio', 'Hernesto')
console.log(granjita)