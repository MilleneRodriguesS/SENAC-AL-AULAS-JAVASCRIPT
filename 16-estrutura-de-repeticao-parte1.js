/**
 * Estrutura de Repetição - Parte 1
 * 
 * for
 */
//Inicialização; Condição de parada; Incremento/Descremento
for (let i = 0; i < 5; i++) {
    console.log("Executando o for")
}

const listaDeEmails = [
    "Millene@email.com",
    "Rodrigues@email.com",
    "senac@al.senac.br",
    
]
//console.log(listaDeEmails.Length)
for (let i = 0; i < listaDeEmails.length; i++) {
    console.log(`Enviando email para ${listaDeEmails[i]}`);
}