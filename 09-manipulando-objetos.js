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

pessoa.idade = 17 // Mudando o valor de 'idade'
pessoa.profissao = "Dev Sênior"

console.log(pessoa)

pessoa.cidade = "Arapiraca" //Adiciona uma nova propriedade 

console.log(pessoa)

delete pessoa.cidade // Remove a propriedade
delete pessoa.saudacao // Remove o método 'saudacao'

console.log(pessoa)