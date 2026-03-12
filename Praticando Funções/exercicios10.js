// sistema de sorteio interativo para um evento online
// Os participantes se inscrevem com um nome e uma pontuação (baseada em atividades realizadas). 
//                               O sistema deve:
// -Sortear aleatoriamente um nome da lista de participantes.
// -Exibir esse nome com um pequeno atraso (como se fosse um suspense).
// -Avaliar se o participante foi premiado ou não com base na pontuação:
//      Acima de 80: "Parabéns, você foi premiado!"
//      Entre 50 e 80: "Você quase conseguiu! Fique de olho nos próximos sorteios."
//      Abaixo de 50: "Infelizmente, não foi dessa vez."
const participantes = [
  { nome: "Juan", pontuacao: 92 },
  { nome: "Allan", pontuacao: 67 },
  { nome: "Ana", pontuacao: 44 },
  { nome: "Matheus", pontuacao: 10 },
  { nome: "Giovani", pontuacao: 55 },
  { nome: "Luigi", pontuacao: 100 },
];

function sorteiaNome(array){
    const num = Math.round(Math.random()*array.length);
    return array[num];
}

function exibirSorteado(nome,pontuacao){
    setTimeout((nome,pontuacao)=>{
        console.log(`Participante sorteado:${nome}\nPontuação:${pontuacao} pontos`);
        console.log(avaliaPontuacao(pontuacao))}
    ,3000,nome,pontuacao);
    console.log("Sorteando...")
}

function avaliaPontuacao(pontuacao){
    return pontuacao>80?"Parabéns, você foi premiado!":
    pontuacao<50?"Infelizmente não foi dessa vez!":
    "Você quase conseguiu! Fique de olho nos próximos sorteios."
}

function sorteio(listaDeParticipantes){
    const sorteado = sorteiaNome(listaDeParticipantes);
    const nome = sorteado.nome;
    const pontos = sorteado.pontuacao;

    exibirSorteado(nome,pontos);
}


sorteio(participantes);