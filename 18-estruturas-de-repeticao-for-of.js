/**
 * Estrutura de repetição - parte 03
 * 
 * for of - pernite iterar sobre elementos interáveis (arrays, strings, maps, sets, etc...)
 */
const listaDeEmails = [
    "millene@gmal.com",
    "rodrigo@gmail.com",
    "senac@al.senac.br"
]
for(let email of listaDeEmails){
    console.log(`Enviado email para ${email}`)
}

const nome = "millene rodrigues"
for (let letras of nome) {
    console.log(letras)
}