// //Regex
// const regex=/(\d{4})-(\d{2})-(\d{2})/;
// const matchers=regex.exec('2022-01-01');
// console.table(matchers)

// //Spread Operator

// const user={username:'gndx', age:34, country:'CD'}
// const {username, ...values}=user//Propagacion 
// console.log(username)//Porqu elo estamos separndo 
// console.log(values)//con ...values, separamos del resto

//Finally

// const anotherFunction = () => {
//     return new Promise((resolve, reject) => {
//         if (false) {
//             resolve('Hey!!!')
//         } else {
//             reject('Whooooops!')
//         }
//     })
// }

// anotherFunction()
//     .then(response=>console.log(response))
//     .catch(err=>console.log(err))
//     .finally(()=>console.log('Finnaly'))

//Async

// async function* anoherGenerator() {
//     yield await Promise.resolve(1)
//     yield await Promise.resolve(2)
//     yield await Promise.resolve(3)

// }

// const other=anoherGenerator()
// other.next().then((response)=>console.log(response.value))
// other.next().then((response)=>console.log(response.value))
// other.next().then((response)=>console.log(response.value))
// console.log('Hello!')

// //iteradores

// async function arrayOfNames(array) {
//     for await (let value of array){
//         console.log(value)
//     }
// }

// const names=arrayOfNames(['Oscar', 'David', 'Ana'])
// console.log('After')

// //DE ARRAY a OBJ
// const entries=new Map([['name', 'oscar'],['age',24]])
// console.log(entries)
// console.log(Object.fromEntries(entries))

// //Promise.all y Promise.allSettled Class28

// const promise1=new Promise((resolve, reject)=>reject('Reject'))
// const promise2=new Promise((resolve, reject)=>resolve('Resolve1'))
// const promise3=new Promise((resolve, reject)=>resolve('Resolve2'))

// Promise.allSettled([promise1,promise2,promise3])
//     .then((response)=>console.log(response))



// //Uso de Global Dick y Match All en JS

// console.log(window)//navegador
// console.log(global)//node
// console.log(self)//webworker
// console.log(globalThis)//expone la info segun el contaxto donde sea ejecutado

//Match All
const regex1=/\b(Apple)+\b/g;

const fruit1='Apple, Banana, Kiwi, Apple, orange, etc,etc'

for(const match of fruit1.matchAll(regex1)){
    console.log(match)
}



const regex = /\b(Apple)+\b/g

const fruit = "Apple, Banana, Kiwi, Apple, Orange, etc. etc. etc."

// Tranformación del iterable retornado a array
const array = [...fruit.matchAll(regex)]
console.log(array)
/*
[
  [
    'Apple',
    'Apple',
    index: 0,
    input: 'Apple, Banana, Kiwi, Apple, Orange, etc. etc. etc.',
    groups: undefined
  ],
  [
    'Apple',
    'Apple',
    index: 21,
    input: 'Apple, Banana, Kiwi, Apple, Orange, etc. etc. etc.',
    groups: undefined
  ]
]
*/



