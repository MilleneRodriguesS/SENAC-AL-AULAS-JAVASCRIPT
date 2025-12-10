/**
 * For Each
 */

const pessoas = [
    {nome: "Millene", idade: 17},
    {nome: "Rodrigo", idade: 18},
    {nome: "Luisa", idade: 16},
    {nome: "Mayris", idade: 23},
]
pessoas.forEach((pessoa, indice) => {
    console.log(pessoa,indice)
})