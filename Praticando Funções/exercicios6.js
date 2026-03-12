//  processamento de um pedido em um site
// Após o processamento, você quer que uma mensagem personalizada seja exibida 
// — mas essa mensagem pode variar dependendo do tipo de cliente: comum, vip ou novo usuário.

function processarPedido(mensagem,nome,tipo){
    return `Processando pedido de ${nome}...\n ${mensagem(nome,tipo)}`;
}

function mensagemPersonalizada(nomeCliente,tipoCliente){
    switch(tipoCliente){
        case "comum":
            return `Obrigado pela compra, ${nomeCliente}!`;
        case "vip":
            return `Obrigado pela preferência ${nomeCliente}! Você ganhou frete grátis!`;
        case "novo":
            return `Bem vindo(a) ${nomeCliente}! Aproveite nosso cupom de boas-vindas!`;
        default:
            return "Tipo inválido de cliente";
    }
}

console.log(processarPedido(mensagemPersonalizada,"Lucas","comum"));
console.log(processarPedido(mensagemPersonalizada,"Leo","vip"));
console.log(processarPedido(mensagemPersonalizada,"Luigi","novo"));
console.log(processarPedido(mensagemPersonalizada,"Rafa","um cara aí"));