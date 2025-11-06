class Atleta {

    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calculaCategoria() {
        if (this.idade >= 9 && this.idade <= 11) {
            return 'Infatil'
        } else if (this.idade === 12 && this.idade === 13) {
            return 'Juvenil'
        } else if (this.idade === 14 && this.idade === 15) {
            return 'Intermediário'
        } else if (this.idade >= 16 && this.idade <= 30) {
            return 'Adulto'
        } else {
            return 'Sem categoria'
        }
    }

    calculaIMC() {
        let imc = this.peso / (this.altura ** 2);
        return imc;
    }

    calculaMediaValida() {
        let notasOrdenadas = this.notas.sort((a, b) => a - b);
        let notasComputadas = notasOrdenadas.slice(1, notasOrdenadas.length - 1);
        let soma = notasComputadas.reduce((acc, nota) => acc + nota, 0);
        return soma / notasComputadas.length;
    }

    getNome() {
        return `Nome: ${this.nome}`;
    }
    getIdade() {
        return `Idade: ${this.idade}`;
    }
    getPeso() {
        return `Peso: ${this.peso}`;
    }
    getAltura() {
        return `Altura: ${this.altura}`;
    }
    getNotas() {
        return `Notas: ${this.notas}`;
    }
    getCategoria() {
        return `Categoria: ${this.calculaCategoria()}`;
    }
    getIMC() {
        return `IMC: ${this.calculaIMC()}`;
    }
    getMediaValida() {
        return `Média válida: ${this.calculaMediaValida()}`
    }
}

const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

console.log(atleta.getNome());
console.log(atleta.getIdade());
console.log(atleta.getPeso());
console.log(atleta.getAltura());
console.log(atleta.getNotas());
console.log(atleta.getCategoria());
console.log(atleta.getIMC());
console.log(atleta.getMediaValida());