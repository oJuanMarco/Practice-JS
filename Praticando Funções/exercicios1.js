// Página de boas-vindas para um site de cursos online

function saudacao(nome=""){
    if(!nome){
        console.log(`Olá!Seja bem-vindo(a)!`);
        return;
    }
    console.log(`Olá ${nome}!Seja bem-vindo(a)!`);
}

saudacao("Juan");
saudacao();