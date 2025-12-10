/**
 * Filter()
 */
const pessoas = [
    {nome: "Millene", idade: 17},
    {nome: "Rodrigo", idade: 18},
    {nome: "Luisa", idade: 16},
    {nome: "Mayris", idade: 23},
]

const pessoaComMaisDe18Anos = pessoas.filter((pessoa) => pessoa.idade >=18)

console.log(pessoaComMaisDe18Anos)