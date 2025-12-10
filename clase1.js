// let Perro={
//     nombre:"Shagui",
//     color:"Amarillo",
//     raza:"Pitbull",
//     genero:"Masculino",
//     tamanio:120,
//     edad:2,
//     duenio:"Fhares",
//     vacunas:[],
//     correr:()=>{
//         console.log("El perro esta corriendo...")
//     },
//     ladrar:()=>{
//         console.log("Gua ... Guauuu..")
//     }
// }

// Perro.ladrar()
// console.log(Perro.nombre)


// class Perro{
//     constructor(nombre,color){
//         this.nombre=nombre
//         this.color=color
//     }

//     ladrar=()=>{
//         console.log("Guaa .. guaa..")
//     }
// }

// let Perrito= new Perro('Shagui', 'Rojo')
// let Perrito2= new Perro('Mario', 'Verde')
// let Perrito3= new Perro('Danonine', 'Negro')
// let Perrito4=new Perro('Juan', 'Azul')

// console.log(Perrito)
// console.log(Perrito2)
// console.log(Perrito3)
// console.log(Perrito4)

//Clase para un pajaro

class Pajaro{
    constructor(nombre,color,especie,tamanio,genero,edad){
        this.nombre=nombre
        this.color=color
        this.especie=especie
        this.tamanio=tamanio
        this.genero=genero
        this.edad=edad
    }

    Volar=()=>{
        console.log("Estoy volando...")
    }
    Comer=()=>{
        console.log("Mmmm que rico!")
    }
    Cantar=()=>{
        console.log("pio... pio")
    }
    Caminar=()=>{
        console.log("Puedo caminar, que alegria tenemos patas!")
        
    }
}

let Pajarito= new Pajaro('Juanito','Naranja','Aguila',120,'Masculino',1)
let Pajarito2= new Pajaro('Miguelito','Azul','Alcon',110,'Masculino',3)
let Pajarito3= new Pajaro('Oscar','Azul','Colibri',100,'Masculino',2)
let Pajarito4= new Pajaro('Mario','Verde','Quetzal',220,'Masculino',5)
let Pajarito5= new Pajaro('Alberto','Verde','Perico',150,'Masculino',5)

console.log(Pajarito)
console.log(Pajarito2)
console.log(Pajarito3)
console.log(Pajarito4)
console.log(Pajarito5)
Pajarito5.Cantar()



class CuentaBancaria {
    #saldo = 0; // Esto es privado
  
    depositar(cantidad) {
      if (cantidad > 0) {
        this.#saldo += cantidad;
      }
    }
  
    verSaldo() {
      return this.#saldo;
    }
  }


  const Daniel=new CuentaBancaria()
  console.log(Daniel.verSaldo())
  Daniel.depositar(20)
  console.log(Daniel.verSaldo())

  //get y set



  //ChatGPT
  
  class Persona {
    // Atributo privado
    #nombre;
  
    // Constructor
    constructor(nombre) {
      this.#nombre = nombre;
    }
  
    // Método getter: devuelve el nombre
    getNombre() {
      return this.#nombre;
    }
  
    // Método setter: cambia el nombre
    setNombre(nuevoNombre) {
      this.#nombre = nuevoNombre;
    }
  }
  
  // Crear objeto
  const persona = new Persona("Luis");
  
  // Usar getter
  console.log(persona.getNombre());  // "Luis"
  
  // Usar setter
  persona.setNombre("Carlos");
  console.log(persona.getNombre());  // "Carlos"
  
//Ejemplo

  class User {
    constructor(name, age) {
      this.name = name;
      this.age = age;
    }
  
    get userAge() {
      return this.age;
    }
  
    set userAge(age) {
      this.age = age;
    }
  }
  
  const david = new User('David', 15);
  console.log(david.userAge); // Imprime 15
  david.userAge = 20;
  console.log(david.userAge); // Imprime 20
  


/**Esta clase es difícil de entender si no se tienen unas bases teóricas sobre la Programación Orientada a Objetos y sobre aspectos de JavaScript como el this 😰 Intentaré definir estos elementos según lo que conozco para crear el concepto de lo que son las clases para quienes no lo pudieron entender bien: ㅤ Comencemos por el aspecto teórico: ㅤ

Clases: Es una plantilla. Una definición genérica de algo que tiene atributos (datos/variables) y métodos (acciones/funciones) y desde la cual se pueden crear objetos.
Objetos: Un elemento real que fue creada con base en una clase (plantilla) y que hereda (contiene) sus atributos y métodos. ㅤ
¿Lo vemos con un ejemplo?: Tenemos una clase Animal que tiene como atributos: especie, edad, patas y tiene como métodos: dormir, comer, caminar. A partir de esa clase genérica podemos instanciar objetos de ese tipo, como los siguientes: ㅤ

Objeto perro: especie: canino, edad: 3, patas: 4. Puede dormir, comer y caminar.
Objeto paloma: especie: ave, edad: 1, patas: 2. Puede dormir, comer y caminar.
Objeto gato: especie: felino, edad: 2, patas: 4. Puede dormir, comer y caminar. ㅤ Estos tres objetos fueron creados con base en la clase Animal (a esto se le llama instanciar un objeto a partir de una clase), y por ende, cada uno es un objeto de tipo Animal y cada uno tiene los atributos y métodos definidos en la clase.
ㅤ Ahora, a nivel más técnico, utilizamos los siguientes conceptos: ㅤ

Constructor: Es un método que contiene una serie de instrucciones que se encargan de inicializar un objeto cuando es instanciado a partir de esa clase. Básicamente, asigna los valores de los atributos que le enviemos a ese objeto nuevo. Es una función que se ejecuta automáticamente.
Getter y Setter: Son funciones sencillas de entender: obtener el valor de un atributo o establecerlo. Se crean de esta manera por un concepto de la POO denominado encapsulamiento, que consiste, entre otras cosas, en limitar el acceso a las clases para tener mayor control sobre ellas.
This: Con este objeto de contexto hacemos referencia al propio objeto que se está instanciando y no a la clase. ㅤ Llevemos entonces el ejemplo de los animales a JavaScript para poder aterrizar todos estos conceptos teóricos de las clases:

// Declaración de la clase Animal
class Animal {

	// Constructor: le enviamos a la clase los valores para los atributos del nuevo objeto (como argumentos) y el constructor se encarga de asignarlos:
	// (Recordar: this hace referencia al objeto).
	constructor(especie, edad, patas) {
		this.especie = especie; // Asignar atributo especie al objeto
		this.edad = edad; // Asignar atributo edad al objeto
		this.patas = patas; // Asignar atributo patas al objeto
	}

	// Métodos de la clase: pueden contener cualquier lógica.
	dormir() {
		return 'Zzzz';
	}

	comer() {
		return 'Yummy!';
	}

	caminar() {
		return '¡Caminando!, la la la';
	}

	// Getter y Setter (solo para edad para no alargar)
	// (Recordar: this hace referencia al objeto)
	get getEdad() {
		return this.edad;
	}

	set setEdad(newEdad) {
		this.edad= newEdad;
	}
}

// Ahora instanciemos los objetos: tendremos perro, paloma y gato como objetos de tipo Animal. Al enviar el valor de los atributos como argumentos, el constructor automáticamente los asigna al nuevo objeto.
const perro = new Animal('canino', 3, 4);
const paloma = new Animal('ave', 1, 2);
const gato = new Animal('felino', 2, 4);

// Podemos acceder a los métodos desde cada objeto:
perro.dormir();	// Retorna 'Zzzz'
paloma.comer(); // Retorna 'Yummy!'
gato.caminar(); // Retorna '¡Caminando!, la la la'

// Usamos los getter para obtener los valores de los atributos y los setters para reasignarlos.
perro.getEdad; // Retorna 3
gato.setEdad = 3; // Cambia su atributo edad a 3
ㅤ Sé que es largo y tedioso por tanto aspecto teórico, pero cuando lo entiendes se abre todo un mundo de posibilidades al momento de programar (no solo con JavaScript). Espero que sea de ayuda 😉 */

