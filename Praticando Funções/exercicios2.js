//  sistema para um e-commerce que vende livros.

// Toda vez que o cliente aplica um cupom de desconto, o sistema precisa 
// calcular quanto ele vai pagar com base no valor original e na porcentagem de desconto.

function calculaDesconto(preço,desconto=10){
    let pagamento = preço-(preço*desconto/100);
    return pagamento;
}

console.log(calculaDesconto(100,20));
console.log(calculaDesconto(100));