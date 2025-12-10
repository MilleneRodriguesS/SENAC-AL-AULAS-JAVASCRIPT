//DESAFIO NÚMERO 01
let diasSemana = "3"
let nomeDia


switch (diasSemana) {
    case "0":
        console.log("Segunda-feira")
        break;
        case "1": 
        console.log("Terça-feira")
        break
        case "2":
            console.log("Quarta-feira")
            break
            case "3":
                console.log("Quinta-feira")
                break
                case "4":
                    console.log("Sexta-feira")
                    break
                    case "5":
                        console.log("Sábado")
                        break
                        case "6":
                            console.log("Domingo")
                            break
                            default:
                                console.log("Número inválido!")

}

//DESAFIO NÚMERO 02
let número ="Digite um número de 10 a 20 e é igual a 5"

if ((número >=10) &&  (número <=20)) {
    console.log("O número está entre 10 e 20 e é igual a 5");
    }else {
        console.log("O número não está entre 10 e 20 e não é igual a 5");
    }


//DESAFIO NÚMERO 03
//Extritamente igual (===)
let numero =  5
if (numero === 10) {
    console.log("São iguais")
    }else {
        console.log("Não são iguais")
    }

    