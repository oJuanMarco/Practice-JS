// Sistema de cadastro em que a pessoa usuária pode cadastrar 
// quantos nomes quiser, um por vez

// Crie um programa que com base em uma entrada pré-definida de nomes, 
// exiba cada um deles, e encerre somente quando encontrar o valor "fim".

const entradas = ["Ana", "Bruno", "Carla", "Daniel","fim"];
let i=0;

while(entradas[i]!=="fim"){
    console.log(`nome:${entradas[i]}`);
    i++;
}