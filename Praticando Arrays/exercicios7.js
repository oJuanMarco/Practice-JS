// sistema de busca para uma biblioteca digital.
// Quando a pessoa usuária digita o nome de um livro, 
// o sistema precisa verificar se ele está disponível na lista de títulos cadastrados.

// Crie um array com nomes de livros.
// Crie uma variável com o nome de um livro procurado.
// Verifique se o livro está na lista.
// Exiba uma mensagem informando se o livro foi encontrado ou não.

const livros = ["Harry Potter","Angústia","Pinóquio","Homo Deus","Dom Quixote"];

let livroProcurado = "Jorge"

if(livros.indexOf(livroProcurado)===-1){
    console.log("Livro não encontrado");
}else{
    console.log(`O livro ${livroProcurado} está disponível`);
}