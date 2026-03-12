// sistema de avaliação para um jogo educativo

// Ao final de cada fase, o jogador acumula uma pontuação total, e o sistema precisa avaliar se ele:

// Foi aprovado, se a pontuação for igual ou maior que 70
// Precisa de reforço, se a pontuação estiver entre 50 e 69
// Foi reprovado, se a pontuação for menor que 50

function mensagem(pontuacao){
    return pontuacao<50? "Reprovado, mais sorte na próxima!":
    pontuacao>=70?"Aprovado! Parabéns!":"Cuidado, precisa de reforço!";
}

function avaliacao(callback,pontuacao){
    console.log(callback(pontuacao));
}

avaliacao(mensagem,70);
avaliacao(mensagem,60);
avaliacao(mensagem,10);