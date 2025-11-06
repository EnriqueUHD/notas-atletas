let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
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

function calcularMediaAtletas(objAtletas) {
  for (let i = 0; i < objAtletas.length; i++) {
    let atleta = objAtletas[i];

    let notasOrdenadas = atleta.notas.sort(function (a, b) {
      return a - b;
    });
    let soma = 0;
    let notasComputadas = notasOrdenadas.slice(1, notasOrdenadas.length - 1);
    notasComputadas.forEach(function (nota) {
      soma += nota;
    });
    let media = soma / notasComputadas.length;

    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas obtidas: ${atleta.notas.join(", ")}`)
    console.log(`Media obtida: ${media}`);

  }
}

calcularMediaAtletas(atletas);