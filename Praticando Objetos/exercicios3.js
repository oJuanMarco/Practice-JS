// aplicativo de culinária que mostra receitas com seus ingredientes, tempo de preparo e instruções

// -Crie um objeto receita com as propriedades: nome, 
// ingredientes (array com pelo menos 5 itens) e tempoPreparo.
// -Acesse o índice 2 da lista que está dentro do objeto.
// -Exiba no console a frase: "Ingrediente complementar: [ingrediente]"

const receita = {
    nome:"Bolo",
    ingredientes:["leite","farinha","fermento","chocolate","ovo"],
    tempoPreparo: 40
}

console.log(`Ingrediente complementar: ${receita.ingredientes[2]}`);