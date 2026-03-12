// painel de configurações para um aplicativo

// Crie um objeto configuracoes com as propriedades de tema, notificacoes, idioma.
// Acesse tema usando notação de ponto.
// Acesse idioma usando notação de colchetes.
// Exiba os dois valores no console

const configuracoes = {
    tema: "escuro",
    notificacoes: true,
    idioma: "pt-br"
}

console.log(configuracoes.tema);
console.log(configuracoes["idioma"]);