//Verificação de compatibilidade de frutas em um processo de preparo de sucos

// O suco pode ser feito somente com "laranja" ou "abacaxi".
// Qualquer outra fruta deve gerar uma mensagem de erro, informando que a fruta não é compatível.

const fruta = "maçã";

if(fruta!=="laranja"&&fruta!=="abacaxi"){
    console.log("Fruta não compatível");
}else{
    console.log("Vamos fazer o suco!");
}