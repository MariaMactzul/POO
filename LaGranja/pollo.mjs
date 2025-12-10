import { AnimalesGranja } from "./animales.mjs";

export class Pollo extends AnimalesGranja{
    ponerHuevo(){
        if(this._genero!='Macho'){
            console.log('Cua Cuaaa Cuaaa .. Pluck! Poniendo huevo')
        }else{
            console.log('No puedo poner Huevos')
        }
    }
}