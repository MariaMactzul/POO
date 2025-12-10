
import { Autobus } from "./Autobus.mjs";
import { Tren } from "./Tren.mjs";
import { Biclicleta } from "./Bicicleta.mjs";
import { Estacion } from "./Estacion.mjs";
import { Transportes } from "./Transportes.mjs";

let inputModelo = document.querySelector('#modelo')
let inputMarca = document.querySelector('#marca')
let inputCapacidad = document.querySelector('#capacidad')
let tipo = document.querySelector('#TipoVehiculo')
let btnCrear = document.querySelector('#btnCrear')
let btnAgregar = document.querySelector('#btnAgregar')
let cont = document.querySelector('.cont')
let extra = document.querySelector('#Extra')
let extra2 = document.querySelector('#Extra2')
let divExtra = document.querySelector('#DatoExtra')
let selectBici = document.querySelector('#SelectBicicleta')
let estados=document.querySelector('#estado')
let descripcion=document.querySelector('#Descripcion')
//transporte=[]
//se le da push en cada nuevo tipo jsjjs, con el mismo nombre de la variable nvObj
//** */
const STrans=new Estacion('MyEstacion')
let transport=new Transportes(inputModelo.value, inputMarca.value, inputCapacidad.value)

let newBicileta;
let newTren;
let newAutobus;


const Vehiculo = () => {
    
    if (tipo.value == 'Bicicleta') {

        newBicileta = new Biclicleta(inputModelo.value, inputMarca.value, inputCapacidad.value, selectBici.value)
        extra2.value=selectBici.value
        STrans.agregarTransporte(newBicileta)

    } else if (tipo.value == 'Tren') {

        newTren = new Tren(inputModelo.value, inputMarca.value, inputCapacidad.value, extra2.value)
        STrans.agregarTransporte(newTren)

    } else if (tipo.value == 'Autobus') {
        newAutobus = new Autobus(inputModelo.value, inputMarca.value, inputCapacidad.value, extra2.value)
        STrans.agregarTransporte(newAutobus)

    }
    

}

const Pintar = (tipoVehiculo, modelo, marca, capacidad, dato) => {
//el atributo required, en html para obligar a llenar todos los datos
//checkValidity()//retorna true si todos los datos estan llenos o false si no cumplen, es metodo de form
// recorrer transporte con forEach, limpiar tbody
//static obliga a tener un metodo a las clases hijas
/*trasporte.forEach(trans=>{
    html+=getHTML()//retorna el html de la tabla y despues del forEach se agreaga el html a tbody.html})
    Agregar ID en SClass
    Se selecciona todos los botones, recorremos los botones, utilizamos el metodo find, para encontrar la primera coincidencia que cumple con la coincidencia
    boton.id==element.target.value//le colocamos al value el id 

Para validar lo de capacidad se tiene que quitar como protegida, 


const botonesArrancar=document.querySelectorAll('btn-primery')
botonesArrancar.forEach(btn=>{
    btn.addEventListener('click',(event)=>{
        const elementoSeleccionado=Transporte.find(trans=>
            trans.id==event.targer.value)
            elementSeleccionado.arrancar()
            })
                })

Se hace lo mismo para el metodo detener                */
    const fila = `
        <tr>
            <td>${tipoVehiculo}</td>
            <td>${modelo}</td>
            <td>${marca}</td>
            <td>${capacidad}</td>
            <td>${dato}</td>
            <td>     
                <div class="d-flex gap-4 my-3">
                    <button id="btnArrancar" onclick="Arranque('${tipoVehiculo}')" class="btn btn-success w-25"><small>Arrancar</small></button>
                    <button id="btnParar" onclick="Parar('${tipoVehiculo}')" class="btn btn-danger w-25">Parar</button>
                </div>
            </td>
            <td>
                <button id="btnDescripcion" onclick="Descripcion('${tipoVehiculo}')" class="btn btn-success w-50">ver Descripcion</button>
            </td>
          
        </tr>
    `
    cont.innerHTML += fila
 
}


const Descripcion=(tipo)=>{
  
    if(tipo=="Bicicleta"){
        console.log(newBicileta.descripcion)
        let html=`<span>${newBicileta.descripcion}<span>`
        descripcion.innerHTML=html
      
       
    }else if(tipo=='Tren'){
        console.log(newTren.descripcion)
        let html=`<span>${newTren.descripcion}<span>`
        descripcion.innerHTML=html
    
    }else{
        console.log(newAutobus.descripcion)
        let html=`<span>${newAutobus.descripcion}<span>`
        descripcion.innerHTML=html
    }

}

const Arranque=(tipo)=>{
    estados.innerHTML=''
    if(tipo=="Bicicleta"){
        let html=`<span>${ newBicileta.arrancar()}<span>`
        estados.innerHTML=html
      
       
    }else if(tipo=='Tren'){
        let html=`<span>${ newTren.arrancar()}<span>`
        estados.innerHTML=html
    
    }else{
        let html=`<span>${  newAutobus.arrancar()}<span>`
        estados.innerHTML=html
    }

}

const Parar=()=>{
    descripcion.innerHTML=''
      let html=`<span>${transport.detener()}</span>`
    estados.innerHTML=html

}

window.Descripcion=Descripcion
window.Arranque=Arranque
window.Parar=Parar

const DtExtra = () => {
    if (tipo.value == 'Bicicleta') {
        divExtra.classList.add('d-none')
        selectBici.classList.remove('d-none')
    } else if (tipo.value == 'Tren') {
        extra.textContent = 'Vagones'
        selectBici.classList.add('d-none')
        divExtra.classList.remove('d-none')
    } else {
        extra.textContent = 'Empresa'
        selectBici.classList.add('d-none')
        divExtra.classList.remove('d-none')
    }
}


tipo.addEventListener('change', () => {
    DtExtra()
})

btnAgregar.addEventListener('click', Vehiculo)

btnCrear.addEventListener('click', () => {
    if (tipo.value == '' || inputModelo.value == '' || inputMarca.value == '' || inputCapacidad.value == '') {
        alert('Tienes que llenar todos los campos')
    }else if( parseInt(inputCapacidad.value)<0){
        alert('La capacidad es negativa')
    }
       
     else {
        Pintar(tipo.value, inputModelo.value, inputMarca.value, inputCapacidad.value, extra2.value)
        tipo.value=''
        inputCapacidad.value=''
        inputMarca.value=''
        inputModelo.value=''
        extra2.value=''
    } 
})


//Practicando Animaciones!