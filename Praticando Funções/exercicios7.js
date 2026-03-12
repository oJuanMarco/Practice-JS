// interface de atendimento online

// Quando o usuário envia uma pergunta, o sistema precisa simular que 
// está "pensando" ou "processando a resposta", e só depois exibir a resposta final.


function responderUsuario(tempo,nome){
    setTimeout(nome=>console.log(`Aqui está sua resposta, ${nome}:`),`${tempo*1000}`,nome);
    console.log("Processando resposta...")
}

responderUsuario(4,"Juan");
