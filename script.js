// abre e fecha o menu "Sobre"
function alternarMenu() {
  document.getElementById('menuSobre').classList.toggle('aberto')
  document.getElementById('menuConteudo').classList.remove('aberto')
}

// abre e fecha o menu "Conteúdo"
function alternarMenuConteudo() {
  document.getElementById('menuConteudo').classList.toggle('aberto')
  document.getElementById('menuSobre').classList.remove('aberto')
}

// troca a página que está sendo exibida
function mostrarPagina(id) {
  document.querySelectorAll('.pagina').forEach(pagina => pagina.classList.remove('ativa'))
  document.getElementById(id).classList.add('ativa')
  document.getElementById('menuSobre').classList.remove('aberto')
  document.getElementById('menuConteudo').classList.remove('aberto')
}

// abre e fecha o menu hambúrguer (mobile)
function alternarMenuMobile() {
  document.getElementById('menuMobile').classList.toggle('aberto')
}

let btn_converter = document.getElementById('btn_converter')
let resultado = document.getElementById('resultado')

btn_converter.addEventListener('click', (e) => {
  e.preventDefault()

  const IP = document.getElementById('ip').value
  let conversao = ""
  let conversaoHexadecimal = ""
  let octetos = IP.split('.')
  let digitosHexadecimais = "0123456789ABCDEF"

  console.log(octetos)

  octetos.forEach(el => {
    let numero = Number(el)
    let numeroHexadecimal = Number(el)
    let conversaoOcteto = ""
    let conversaoOctetoHexadecimal = ""

    while (numero > 0) {
      let resto = numero % 2
      conversaoOcteto = String(resto) + conversaoOcteto
      numero = Math.floor(numero / 2)
    }

    console.log(conversaoOcteto)
    conversao += conversaoOcteto.padStart(8, "0") + '.'

    while (numeroHexadecimal > 0) {
      let resto = numeroHexadecimal % 16
      conversaoOctetoHexadecimal = digitosHexadecimais[resto] + conversaoOctetoHexadecimal
      numeroHexadecimal = Math.floor(numeroHexadecimal / 16)
    }

    conversaoHexadecimal += conversaoOctetoHexadecimal.padStart(2, "0") + '.'
  })

  let binario = conversao.slice(0, -1)
  let hexadecimal = conversaoHexadecimal.slice(0, -1)

  console.log(binario)
  resultado.innerHTML = ''
  resultado.innerHTML += `Binário: ${binario}<br>Hexadecimal: ${hexadecimal}`
})