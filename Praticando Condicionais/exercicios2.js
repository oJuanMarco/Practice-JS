//Sistema meteorológico para informar sobre o clima do dia.

const temperatura = 30;

if(temperatura<=15){
    console.log("Frio");
}else if(temperatura>15 && temperatura<=25){
    console.log("Agradável");
}else{
    console.log("Quente");
}