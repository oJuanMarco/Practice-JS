// sistema para controlar uma lista de compras

// Crie um array com os itens iniciais da lista de compras.
// Acesse e exiba o segundo item da lista.
// Modifique o último item da lista para um novo valor.

const listaCompras = ["verduras","chocolate","carne","sabão","biscoito"];

console.log(listaCompras[1]);
listaCompras[listaCompras.length-1]="bolacha";
console.log(listaCompras);