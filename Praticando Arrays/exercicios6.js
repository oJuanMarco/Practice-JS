// sistema de pedidos online
// o sistema precisa criar uma cópia da lista de 
// pedidos para simular alterações, sem modificar o array original.

// Crie um array com alguns pedidos.
// Faça uma cópia do array.
// Adicione um novo item apenas na cópia.
// Exiba os dois arrays para mostrar que o original não foi alterado.

const pedidos = ['camiseta', 'calça', 'tênis'];

const copia = [...pedidos];
//const copia = pedidos.slice();
copia.push("meia");

console.log(`Lista original:${pedidos}`);
console.log(`Cópia: ${copia}`);