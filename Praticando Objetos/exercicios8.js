// sistema de inspeções técnicas de uma fábrica

// Cada máquina inspecionada gera automaticamente um relatório de medições, 
// contendo dados como temperatura, vibração, pressão e nível de ruído. 
// Essas informações são organizadas dentro de um objeto, onde cada chave representa uma categoria 
// avaliada e o valor representa o nível registrado na inspeção.

// -Exibir todas as categorias avaliadas;
// -Exibir todos os valores registrados;
// -Percorra todas as medições (pares categoria/valor) e imprima um detalhamento com status:
//          Se o valor for maior que 50, mostre a mensagem (alerta), Caso contrário, mostre (ok)

const infosMaquina = {
    temperatura: 40,
    vibracao: 60,
    pressao: 80, 
    nivelRuido: 20
}

console.log(Object.keys(infosMaquina));
console.log(Object.values(infosMaquina));

console.log("\nDetalhamentos:");

for(let [chave,valor] of Object.entries(infosMaquina)){
    let status = valor>50?"Alerta":"Ok"
    console.log(`${chave}: ${valor} (${status})`);   
}
