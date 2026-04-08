class Automovel{
    constructor(marca, modelo, ano){
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    exibirDetalhes(){
        return `${this.marca}, ${this.modelo}, ${this.ano}`
    }
}

class Carro extends Automovel{
    constructor(marca, modelo, ano, portas){
        super(marca, modelo, ano);
        this.portas = this.portas;
    }
    exibirDetalhes(){
        return`${SpeechSynthesisUtterance.exibirDetalhes()}, portas: ${this.portas}`
    }
 }
class Moto extends Automovel{
    constructor(marca, modelo, ano, cilindrada){
        super(marca, modelo, ano);
        this.cilindrada = cilindrada;
        this.categoria = this.categoria;
    }
        exibirDetalhes(){
        return`${SpeechSynthesisUtterance.exibirDetalhes()}, cilindrada: ${this.portas}, Categoria: ${this.categoria}`
}