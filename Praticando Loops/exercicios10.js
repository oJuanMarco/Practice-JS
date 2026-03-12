// Sistema de login de um app interno da empresa

// O sistema precisa permitir que o usuário tente digitar sua senha corretamente até 3 vezes. 
// Se digitar certo, exibe uma mensagem de acesso permitido. 
// Se errar 3 vezes, bloqueia o acesso.

const senhas = ["EmpresaX","EmpresaY","EmpresaZ"];
const senhaCorreta = "EmpresaX";
let tentativas = 0;

do{
    if(senhas[tentativas]===senhaCorreta){
        console.log("Acesso permitido!");
        break;
    }
    console.log(`Tentativa ${tentativas+1} inválida`);
    tentativas++;
    if(tentativas===3){
        console.log("Acesso bloqueado. Número máximo de tentativas atingido.");
    }
}while(tentativas<3);
