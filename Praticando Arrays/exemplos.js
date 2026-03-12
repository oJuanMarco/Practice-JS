// ARRAY
// pratique construindo arrays e acessando seus elementos através dos índices

// const arr = [1,2,3,4];

// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);

// arr[5] = 10;
// delete err[4]
// console.log(arr);


//criar um array com uma sequência de números entre x e y

// function criaArrNums(inicio, fim){
//     const arr = [];
//     for(let i=0;i<=(fim-inicio);i++){
//         if(i===0){
//             arr.push(inicio);
//             continue;
//         }
//         arr.push(inicio+i);
//     }
//     console.log(arr);
// }
// criaArrNums(10,20);



//MÉTODOS

// clonar array multidimensional com "deep copy"
//por que não podemos clonar arrays via var.?

const arr1 = [[1,2],2,3];

const copiaArray = arr=> {
    const copia = [];
    arr.forEach(elemento => {
        if(Array.isArray(elemento)){
            copia.push(copiaArray(elemento))
        } else{
            copia.push(elemento);
        }
    });
    return copia;
}
const arr2 = copiaArray(arr1);
arr1[0][0] = 5;
console.log(arr1);
console.log(arr2);

// filtrar um array e alterar valores específicos
// ex: alterar números para strings

const cpfs = ['12323434545', '34658756786', 43254365434, '76547865345', 56768767564];

const result = cpfs.map(cpf=>{
    if(typeof cpf==='string'){
        return cpf;
    }else{
        return cpf.toString()
    }
})

console.log(result);