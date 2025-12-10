export class AnimalesGranja{
    #id;
    constructor(nombre,especie,genero,tipoAlimentacion){
        this.#id=Math.floor(Math.random()*1000)//no se pasa como parametro
        this._nombre=nombre
        this._especie=especie
        this._genero=genero
        this._tipoAlimentacion=tipoAlimentacion
    }

    get id(){
       return this.#id
    }

    comer(){
        console.log(`${this._nombre} esta comiendo`)
    }
    caminar(){
        console.log(`${this._nombre} esta caminando`)
    }
    dormir(){
        console.log(`${this._nombre} esta Zzzzzz`)
    }
    reproducirse(){
        console.log(`${this._nombre} se esta reproduciendo ...`)
    }
}