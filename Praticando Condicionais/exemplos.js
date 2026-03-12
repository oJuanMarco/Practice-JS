// IF/ELSE

//definir um fluxo para somar ou multiplicar dois números usando if/else
// const num = 2;
// const num2 = 4;
// const operacao = "multiplicação";

// if(operacao === "soma"){
//     console.log(num+num2);
// }else if(operacao === "multiplicação"){
//     console.log(num*num2);
// }else{
//     console.log("Operação não identificada");
// }

// localizar o nivel de bônus de acordo com a faixa salarial 
// ex: $11000 e acima: 3% de bônus 
// $10999 a $7000: 5% de bônus 
// $ 6999 a $4000: 7% de bônus 
// $3999 p baixo: 9% de bônus 

// const salario = 1000;

// if(salario>=11000){
//     console.log(salario+salario*0.03,"3% de bônus");
// }else if(salario<11000 && salario>=7000){
//     console.log(salario+salario*0.05,"5% de bônus");
// }else if(7000>salario && salario>=4000){
//     console.log(salario+salario*0.07,"7% de bônus");
// }else{
//     console.log(salario+salario*0.09,"9% de bônus");
// }


//OPERADORES

//verificar se um ano é bissexto
// um ano é bissexto quando:
// deve ser divisível por 4 mas NÃO divisível por 100
// OU
// deve ser divisível por 100 e por 400

// const ano = 2024;
// const ano = 2000;
// const ano = 2022;
// const ano = 1992;
// if((ano%4===0&&ano%100!==0)||ano%400===0){
//     console.log("O ano é bissexto");
// }else{
//     console.log("O ano não é bissexto");
// }


//OP CONDICIONAL E SWITCH

// Verificar se estudante receberá bônus na nota.
// Estudantes recebem bônus se nota for 8 ou acima e se tiverem no máximo 2 faltas. 

// const nome = "Roberta";
// const nota = 10;
// const faltas = 2;

// const bonus = nota>=8 && faltas <=2?
//     `${nome} receberá o bônus!`
//     :`${nome} não receberá o bônus :(`;

// console.log(bonus);

// criar um fluxo que identifica o tipo de pessoa usuária e comunica de acordo.
// ex: pessoa usuária free tem acesso limitado ao app
//     pessoa usuária premium tem acesso a todas as funções
//     pessoa usuária super premium tem acesso total e bônus especiais

const user = "super premium";

switch(user){
    case "free":
        console.log("Acesso limitado");
        break;
    case "premium":
        console.log("Acesso total");
        break;
    case "super premium":
        console.log("Acesso total e bônus");
        break;
    default:
        console.log("Cê nem usuário é maluco");
        break;
}