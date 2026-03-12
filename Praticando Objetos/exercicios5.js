// painel de monitoramento que exibe informações sobre dispositivos conectados à rede

// Cada dispositivo é representado por um objeto, e todos estão organizados dentro de um array.

// Crie um array chamado dispositivos, contendo 3 objetos com as propriedades: nome e status.
// Use um loop para exibir no console o nome e status de cada dispositivo.

const dispositivos = [
    {
        nome: "Samsung",
        status: "Ativo"
    },
    {
        nome: "iPhone",
        status:"Inativo"
    },
    {
        nome: "Xiomi",
        status: "Inativo"
    }
]

for(let dispositivo of dispositivos){
    console.log(`Dispositivo: ${dispositivo.nome}, Status: ${dispositivo.status}`);
}