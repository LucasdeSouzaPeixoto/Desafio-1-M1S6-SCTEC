const promessa = new Promise((resolve, reject) => {
    const sucesso = true;

    if (sucesso){
        resolve("Deu certo!");
    } else {
        reject("Deu errado!");
    }
})

// Consumir uma Promise
promessa.then(
    resultado => {
        console.log(resultado)
    }
).catch(
    erro => {
        console.log(erro)
    }
)

const promessa = new Promise((resolve, reject) => {
    const sucesso = false;

    if (sucesso){
        resolve("Deu certo!");
    } else {
        reject("Deu errado!");
    }
})

// Consumir uma Promise
promessa.then(
    resultado => {
        console.log(resultado)
    }
).catch(
    erro => {
        console.log(erro)
    }
)

/*----------------------------------*/
//Async|Await

function buscarDados(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Dados recebidos!")
        }, 2000)
    })
}

async function executar() {
    console.log("Buscando...")
    try{
        const resultado = await buscarDados()
        console.log(resultado)
    }catch(erro){
        console.log("Erro: ", erro)
    }
}

executar()
console.log("Fim!")