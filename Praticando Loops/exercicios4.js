// validar a senha digitada por um novo usuário
// mostrar, caractere por caractere, todos os símbolos digitados, 
// para garantir que nada foi escondido.

const senha = "MelhorSenha123";

for(let i=0;i<senha.length;i++){
    console.log(`Caractere ${i+1}:${senha[i]}`);
}