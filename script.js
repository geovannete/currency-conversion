//Declarando os valores das moedas
let USD = 4.92
let EUR = 5.80
let GBP = 6.7

//Declarando os elementos da pagina
let amount = document.querySelector("#amount")
let currency = document.querySelector("#currency")
let form = document.querySelector("form")
let footer = document.querySelector("footer")
let description = document.getElementById("description")
let result = document.getElementById("result")

//Escultando o event de submit
form.addEventListener("submit", (e)=>{
    e.preventDefault()
    let regex = /\D/g
    let amountValue = amount.value
    let currencyValue = currency.value

    //Verificando se o usuario inseriu letra no input
    if(regex.test(amountValue)){
        alert("Valor incorreto!")
    }

    //Selecionando a currency e passando os valores para a função
    switch(currencyValue){
        case "USD":
            calcConversion(amountValue,USD,"US$")
            break
        case "EUR":
            calcConversion(amountValue,EUR,"€")
            break
        case "GBP":
            calcConversion(amountValue,GBP,"£")
            break
    }

})

//Função de conversão
function calcConversion(amountV,currencyV,symbol){

        description.textContent = `${symbol} 1 = ${formatBRL(currencyV)}`
        let total = amountV * currencyV
        result.textContent = `${formatBRL(total)}`
        footer.classList.add("show-result")
}

//Função de formatação
function formatBRL(value){
    return Number(value).toLocaleString("pt-BR",{
        style: "currency",
        currency: "BRL",
    })
}