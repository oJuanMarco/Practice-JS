//  sistema para uma locadora de carros

// Cada veículo tem informações cadastradas, 
// mas agora a empresa decidiu remover a informação do modelo antigo dos carros

// Crie um objeto carro com as propriedades: marca, modelo, ano, modeloAntigo;
// Remova a propriedade modeloAntigo;
// Exiba o objeto final no console.

const carro = {
    marca: 'Chevrolet',
    modelo:"Onix plus",
    ano:2020,
    modeloAntigo:"Onix"
}

delete carro.modeloAntigo;

console.log(carro);