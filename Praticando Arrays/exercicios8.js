// sistema de pagamento e todos os produtos precisam 
// receber um desconto de 10% antes de serem exibidos para as pessoas

// Crie um array com os preços originais dos produtos.
// Use o método map() para aplicar 10% de desconto em cada item.
// Exiba o novo array com os preços já com o desconto aplicado.

const precosOriginais = [100,500,20,1000,250];
const precosDesconto = precosOriginais.map(preco=>preco*0.9);

console.log(precosDesconto);