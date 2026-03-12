// sistema para ajudar pessoas a entenderem melhor o consumo de energia elétrica de seus aparelhos 
// eletrônicos
// -calcular o consumo mensal estimado com base no uso diário (kwh)
// (fórmula: consumo = (potencia × horasPorDia × 30) / 1000), 
// -classificar o consumo (baixo, moderado ou alto) 
// -e exibir uma mensagem clara para o usuário.

function calcularConsumo(potencia,horas){
    const consumo = ((potencia*horas)*30)/1000 ;
    return consumo;
}

function classificarConsumo(consumo){
    return consumo<50?"Baixa":
    consumo>=200?"Alta":"Moderada";
}

function exibirResumo(aparelho,consumo,classificação){
    console.log(`${aparelho} tem o consumo mensal de ${consumo} kWh, sua classificação é ${classificação}`)
}

const nome = "Fogão";
const consumo = calcularConsumo(150,4);
const classificacao = classificarConsumo(consumo);
exibirResumo(nome,consumo,classificacao);