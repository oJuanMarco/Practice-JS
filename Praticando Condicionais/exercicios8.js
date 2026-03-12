//Sistema de verificação de status de pagamento de clientes

// const status = "pendente";
// const status = "aprovado";
const status = "recusado";

switch(status){
    case "pendente":
        console.log("Pagamento pendente");
        break;
    case "aprovado":
        console.log("Pagamento aprovado!");
        break;
    case "recusado":
        console.log("Pagamento recusado");
        break;
    default:
        console.log("Status inválido");
        break;
}