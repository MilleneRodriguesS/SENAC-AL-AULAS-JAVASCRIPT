//objetos são coleções de propriedades, onde cada propriedade é uma associação entre uma chave (ou nome) e um valor.
let pessoa ={
    nome: "Millene Rodrigues",
    idade: 16,
    profissao: "Desenvolvedora",
    empregado: false,
    saudacao: function () {
        console.log("Olá, meu nome é " + this.nome)
    }
}

console.log(pessoa.nome) //Acessando a propriedade 'nome'
console.log(pessoa.idade) //Vendo o que tem dentro da propriedade 'idade'
console.log(pessoa.profissao) //Acessando a propriedade ' profissao'
console.log(pessoa.empregado) //Acessando a propriedade 'empregado'
console.log(pessoa) //Exibindo o objeto completo

pessoa.saudacao() //Chamando o método 'saudação'