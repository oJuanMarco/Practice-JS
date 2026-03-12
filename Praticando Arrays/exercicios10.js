// painel de vendas para a área comercial de uma empresa

// O time quer uma visão clara de quais produtos venderam bem, 
// quanto cada um arrecadou, e 
// qual gerou mais lucro.

// Mostrar todos os produtos (nome, preço, quantidade).
// Filtrar os que venderam mais de 100 unidades e exibir seus nomes.
// Calcular os totais de venda de cada produto.
// Descobrir o mais lucrativo.
const produtos = [
  { nome: 'Notebook', preco: 2500, quantidadeVendida: 75 },
  { nome: 'Mouse', preco: 100, quantidadeVendida: 180 },
  { nome: 'Teclado', preco: 150, quantidadeVendida: 125 },
  { nome: 'Monitor', preco: 900, quantidadeVendida: 95 }
];

function print(array){
    array.forEach(produto=>
        console.log(`Produto: ${produto.nome} |Preço: ${produto.preco} |Quantidade Vendida: ${produto.quantidadeVendida}`)
    );
}
function maioresVendas(array){
    const maisVendidos = array.filter(produto=> produto.quantidadeVendida>100);
    console.log("Itens mais vendidos:");
    maisVendidos.forEach(produto => console.log(produto.nome));
}

function totalVendas(array){
    console.log("Total de vendas por produto:");
    array.forEach(produto=>
        console.log(`${produto.nome}:R$${produto.preco*produto.quantidadeVendida}`)
    );
}

function maisLucrativo(array){
    let maior;
    array.forEach((produto)=>{
        if(!maior){
            maior=produto;
        }else{
            (produto.preco*produto.quantidadeVendida)>
            (maior.preco*maior.quantidadeVendida)?
            maior=produto:maior;
        }
    })
    console.log(`Produto mais lucrativo: ${maior.nome} com R$${maior.preco*maior.quantidadeVendida} em vendas`);
}


function resultado(){
    console.log("Relatório de produtos vendidos:\n\n");
    print(produtos);
    console.log("\n");
    maioresVendas(produtos);
    console.log("\n");
    totalVendas(produtos);
    console.log("\n");
    maisLucrativo(produtos);
}

resultado();