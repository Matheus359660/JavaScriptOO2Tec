class aluno{
 constructor(nome, matricula, notas){
    this.nome = nome;
    this.matricula = matricula;
    this.notas = notas;
}
calcular_media(){
    let soma = 0;
    for(let i = 0; i < this.notas.lenght; i++){
        soma += this.notas[i];
    }
    return soma / this.notas.lenght;
}
aluno1 = newAluno("Ana", 55050, [8.0, 7.3, 9.0]);
console.log(aluno1.calcular_media());
}
