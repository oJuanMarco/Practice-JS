// Sistema de jogo para verificar se o personagem pode ou não avançar para o próximo nível.

// O personagem tem que passar por duas condições para conseguir avançar para o próximo nível:

// O personagem precisa ter mais de 50 pontos.
// O personagem deve ter pelo menos uma vida restante.

const pontos = 10;
const vida = 0;

if(pontos>=50&&vida>=1){
    console.log("O personagem pode avançar!");
}else if(pontos<50&&vida>=1){
    console.log("O personagem tem vida mas falta pontos");
}else if(pontos>=50&&vida<1){
    console.log("O personagem tem pontos mas falta vida extras");
}else{
    console.log("Sem vida e sem pontos para avançar");
}