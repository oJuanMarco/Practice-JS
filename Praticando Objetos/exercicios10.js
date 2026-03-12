// back-end de uma plataforma de cursos online.

//  Sua tarefa é construir um relatório que mostre o desempenho geral da turma.
//  Cada curso possui uma lista de estudantes com seus respectivos dados de progresso

// 1.Crie um objeto chamado curso, com as seguintes propriedades:
// titulo: string com o nome do curso;
// estudantes: um array de objetos, cada um com nome e progresso (número de 0 a 100);
// Um método interno chamado gerarRelatorio.

// 2.O método gerarRelatorio deve:
// Percorrer o array de estudantes;
// Exibir no console o nome de cada estudante e sua situação:
// Se o progresso for igual ou maior que 70, mostrar "Aprovado";
// Senão, mostrar "Em andamento";

// 3.Ao final, mostrar:
// A quantidade total de estudantes;
// A média geral de progresso da turma.

const curso = {
    titulo:"Praticando JS",
    estudantes:[
        {nome:"Juan",pontuacao:45},
        {nome:"Leo",pontuacao:20},
        {nome:"Lucas",pontuacao:78},
        {nome:"Rafa",pontuacao:100},
        {nome:"Luigi",pontuacao:32}
    ],
    gerarRelatorio(){
        let pontosGerais = 0;
        for(let estudante of this.estudantes){
            const situacao = estudante.pontuacao>=70? "Aprovado":"Em andamento";
            console.log(`Estudante: ${estudante.nome}|Progresso: ${estudante.pontuacao}%| Status: ${situacao}`);
            pontosGerais+=estudante.pontuacao;
        }
        console.log(`\nMédia geral do curso: ${pontosGerais/this.estudantes.length}%`)
    }
}
console.log(`Quantidade de estudantes do curso ${curso.titulo}: ${curso.estudantes.length}\n`)
curso.gerarRelatorio();