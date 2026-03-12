// Controlar o horário de funcionamento de uma loja

//numeros de 0 à 6(domingo à sábado)
const diaSemana = 2;
switch(diaSemana){
    case 0:
        console.log
        ("Horário de funcionamento especial aos domingos\nAberta das 10h às 14h");
        break;
    case 1:
        console.log
        ("Horário de funcionamento normal às segundas\nAberta das 9h às 18h");
        break;
    case 2:
        console.log
        ("Horário de funcionamento normal às terças\nAberta das 9h às 18h");
        break;
    case 3:
        console.log
        ("Horário de funcionamento normal às quartas\nAberta das 9h às 18h");
        break;
    case 4:
        console.log
        ("Horário de funcionamento normal às quintas\nAberta das 9h às 18h");
        break;
    case 5:
        console.log
        ("Horário de funcionamento normal às sextas\nAberta das 9h às 18h");
        break;
    case 6:
        console.log
        ("Horário de funcionamento especial aos sábados\nAberta das 10h às 14h");
        break;
    default:
        console.log("Dia da semana inválido");
        break;
}