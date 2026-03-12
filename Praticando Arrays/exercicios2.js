// sistema para controlar os gastos mensais da sua casa
// você precisa somar todos esses valores para saber o total gasto no mês.

// Crie um array com os valores das despesas.
// Use um loop for para somar os valores.
// Exiba o total gasto.

const despesas = [50,300,2000,150,5];
let soma = 0;
for(let i=0;i<despesas.length;i++){
    soma+=despesas[i];
}

console.log(soma);