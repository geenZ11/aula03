// let cliente = 'João'

// const vendedor = 'Joana'

// console.log(`O cliente é ${cliente} e o vendedor é ${vendedora}`)

// cliente =  'José'

//  vendedora = 'Joana'

//  console.log(`O cliente é ${cliente} e o vendedor é ${vendedora}`)



 
const paciente = {
    nome: document.querySelector('#nome')
    sobrenome: document.querySelector('#sobrenome')
    peso: document.querySelector('#peso')
    altura: document.querySelector('#altura')
    imc: ""
};

paciente.imc = paciente.peso / paciente.altura ** 2

paciente.imc = ""
paciente.peso = 68
paciente.altura = 1.65
paciente.nome = "José"


imc = paciente = 68 / (altura = 1.65) / 
console.log(`O paciente ${nome} tem um IMC de ${imc.toFixed(1)}`)

// console.log('O paciente ${nome} tem um IMC de ${imc.toFixed(1)}`)

if(imc < 18.5){
    console.log(`Paciente ${nome} está abaixo do peso. IMC é de: ${paciente.imc.toFixed(2)} `)
} else if (paciente.imc >= 18.5 && imc <=24.9){
    console.log(`Paciente ${nome} tem peso normal. IMC é de: ${paciente.imc.toFixed(2)} `)
} else if (paciente.imc >= 25 && imc <= 29.9){
    console.log(`Paciente ${nome} tem excesso de peso. IMC é de: ${paciente.imc.toFixed(2)} `)
} else if (paciente.imc >= 29.9 && imc <= 34.9){
    console.log(`Paciente ${nome} tem obesidade classe 1. IMC é de: ${paciente.imc.toFixed(2)}} `)
} else if (paciente.imc >= 34.9 && imc <= 39.9){
    console.log(`Paciente ${nome} tem obesidade classe 2. IMC é de: ${paciente.imc.toFixed(2)}} `)
} else{
    console.log(`Paciente ${nome} tem obesidade classe 3. IMC é de: ${paciente.imc.toFixed(2)}} `)
}


/*
const titulo = document.querySelector('h1')

const body = document.querySelector('body')

console.log(titulo)

titulo.innerText = 'Curso de Desenvolvimento JavaScript'

const novoParagrafo = document.createElement('h2')

novoParagrafo.innerText = 'Novo paragrafo criado no JS'

body.append(novoParagrafo)

novoParagrafo.style.color = 'red'
*/

const nome = document.querySelector('#nome')
console.log(nome)

const sobrenome = document.querySelector('#sobrenome')
console.log(sobrenome)

const altura = document.querySelector('#altura')
console.log(altura)

const peso = document.querySelector('#peso')
console.log(peso)

const botao = document.querySelector('button')
const form = document.querySelector('form')

console.log(botao, form)

function teste(){
    form.addEventListener('submit',(evento)=>{
        evento.preventDefault()
        window.alert('Evento Recebido')
    } )
}

teste()