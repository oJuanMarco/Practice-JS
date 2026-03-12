//OBJETOS

//crie um objeto pessoa como jogadora de uma plataforma de games e add algumas características

// const pessoa = {
//     nome: 'Roberta R',
//     nascimento: '2020-01-01',
//     cpf: '23445667889',
//     pontuacao: 4576,
//     trofeus: ['speedrunner', 'indie']
// };

// imprima no terminal o nome da pessoa e um dos troféus
// console.log(pessoa.nome)
// console.log(pessoa.trofeus[0])
// exclua uma prop. do obj
// delete pessoa.cpf
// console.log(pessoa)

// crie uma função para iterar os troféus

// function exibeTrofeus(listaTrofeus){
//     for(let trofeu of listaTrofeus){
//         console.log(`Tem o troféu ${trofeu}`)
//     }
// }
// exibeTrofeus(pessoa.trofeus);



//METODOS DE OBJ    

//add ao obj um mátodo para calcular a idade da pessoa e retornar o valor no terminal
// como string


// const user = {
//     nome: 'Roberta R',
//     nascimento: '1996-01-01',
//     cpf: '23445667889',
//     pontuacao: 4576,
//     trofeus: ['speedrunner', 'indie']
// };

// user.calculaIdade = function calculaIdade(){
//     const anoNasc = parseInt(this.nascimento.slice(0,4));
//     const idade = new Date().getFullYear();
//     console.log(idade-anoNasc);
// }

// user.calculaIdade()



//METODOS OBJECT

// acesse um array de objetos e imprima no terminal os nomes e status de ativação de cada pessoa.

const clientes = [
    {
        nome: 'Marina M',
        ativo: true,
    },
    {
        nome: 'Rafael R',
        ativo: false,
    },
    {
        nome: 'Fabio F',
        ativo: false,
    },
];

for (const cliente of clientes){
    const status = cliente.ativo?"Ativo":"Inativo";
    console.log(`status cliente ${cliente.nome}: ${status}`);
}