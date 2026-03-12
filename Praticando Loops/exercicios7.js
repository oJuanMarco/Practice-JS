// Quanto uma pessoa economizaria em um período de tempo, iniciando em R$1 no primeiro dia 
// e aumentando esse valor em R$1 a cada novo dia. 
// Ou seja, a cada dia que passa, ela economiza R$1 a mais do que no anterior.

// Crie um programa que calcule o total economizado ao final de 10 dias.

let totalEconomizado = 0;
let dias = 1;
do{
    totalEconomizado += dias;
    dias++;
}while(dias<=10);

console.log(totalEconomizado);