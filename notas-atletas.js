let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas:  [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

function calcularNotas(atletas) {

  for (let i = 0; i < atletas.length; i++) {

    // Nome do atleta
    let nome = atletas[i].nome;

    // Copia as notas e ordena
    let notas = atletas[i].notas.slice().sort((a, b) => a - b);

    // Elimina a menor (index 0) e a maior (index 4)
    let notasComputadas = notas.slice(1, 4);

    // Soma das notas válidas
    let soma = 0;
    notasComputadas.forEach(function(nota) {
      soma += nota;
    });

    // Calcula média
    let media = soma / notasComputadas.length;

    // Exibição
    console.log(`Atleta: ${nome}`);
    console.log(`Notas Obtidas: ${notas.join(',')}`);
    console.log(`Média Válida: ${media}`);
    console.log("");
  }
}

// Chama a função
calcularNotas(atletas);
