//  sistema de tarefas do dia a dia.

// permitir que a pessoa usuária adicione uma nova tarefa ao final da lista e
// , em seguida, remova a última tarefa que foi adicionada

// Crie um array com três tarefas iniciais.
// Adicione uma nova tarefa no final da lista.
// Remova a última tarefa da lista.
// Exiba a lista após cada operação.

const tarefas = ["Arrumar cama","Lavar louça","Tomar banho"];

tarefas.push("Tomar café");
console.log(tarefas);

tarefas.pop();
console.log(tarefas);
