// sistema de controle de acesso para um evento exclusivo

// apenas maiores de 18 anos podem entrar. Seu objetivo é exibir quem teve acesso liberado 
// e criar uma lista final apenas com os nomes desses participantes.

// Criar um array com objetos contendo nome e idade de cada participante.
// Usar o método filter() para:
//      Selecionar somente os participantes com 18 anos ou mais.
//      Exibir no console a mensagem "Acesso liberado para: [nome]" para cada um que passou.
// Usar o método map() para criar um novo array com apenas os nomes dos autorizados.
// Exibir a lista de aprovados no final.

const participantes = [
  { nome: 'Ana', idade: 17 },
  { nome: 'Bruno', idade: 22 },
  { nome: 'Carla', idade: 19 },
  { nome: 'Daniel', idade: 15 },
  { nome: 'Eduarda', idade: 25 }
];
const maiores = participantes.filter(participante=>participante.idade>=18);

for(let i=0;i<participantes.length;i++){
    if(participantes[i].idade>=18){
        console.log(`Acesso liberado para: ${participantes[i].nome}`);
    }
}
const autorizados = maiores.map(participante=>participante.nome);

console.log(`Lista de autorizados: ${autorizados}`);