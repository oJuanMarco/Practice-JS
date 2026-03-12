// Automatizar o painel de uma linha de empacotamento em um centro de distribuição. 
// A cada ciclo: 
// -Uma nova caixa é processada. 
// -A linha só pode processar no máximo 5 caixas válidas por vez. 
// -Caixas com número de identificação negativo precisam ser ignoradas.

// Crie um programa que simule o processamento das caixas, 
// exibindo as válidas e ignorando as danificadas. 
// O programa deve parar o processamento assim que 5 caixas válidas forem processadas.

const caixas = [12, -1, 8, 0, -5, 3, 7, 14];
let caixaProcessada = 0;

for(let i=0;i<=caixas.length;i++){
    if(caixas[i]<0){
        console.log(`Caixa danificada, id:${caixas[i]}`);
        continue;
    }
    console.log(`Caixa Processada: ${caixas[i]}`);
    caixaProcessada++;
    if(caixaProcessada===5){
        console.log("Limite de caixas atingido!");
        break;
    }
}