const inputCep = document.querySelector('#cep')
const msgErroCep = document.querySelector('#cepError')
const inputRua = document.querySelector('#street')
const inputNumero = document.querySelector('#number')
const inputBairro = document.querySelector('#neighborhood')
const inputCidade = document.querySelector('#city')
const inputEstado = document.querySelector('#state')
const imgCarregando = document.querySelector('img#loading')
const formulario = document.querySelector('form')

inputCep.addEventListener('focus', () => {
  limparErroCep()
})

inputCep.addEventListener('blur', () => {
  let valorCep = inputCep.value

  if (/^\d{5}-?\d{3}$/.test(valorCep)) {
    buscarEndereco(valorCep)
  } else {
    mostrarErroCep()
  }
})

function buscarEndereco(cep) {
  imgCarregando.classList.toggle('hidden')
  formulario.classList.toggle('loading')
  let endpoint = `https://viacep.com.br/ws/${cep}/json/`
  
  fetch(endpoint)
    .then(resposta => resposta.json())
    .then(dadosCep => {
      if (dadosCep.erro) {
        limparCamposEndereco()
      } else {
        formulario.classList.toggle('loading')
        imgCarregando.classList.toggle('hidden')
        inputRua.value = dadosCep.logradouro
        inputBairro.value = dadosCep.bairro
        inputCidade.value = dadosCep.localidade
        inputEstado.value = dadosCep.uf

        inputNumero.focus()
        limparErroCep()
      }
    })
    .catch(() => {
      mostrarErroCep()
    })
}

function limparErroCep() {
  inputCep.classList.remove('input-cep-error')
  msgErroCep.classList.add('hidden')
}

function mostrarErroCep() {
  inputCep.classList.add('input-cep-error')
  msgErroCep.classList.remove('hidden')
  limparCamposEndereco()
}

function limparCamposEndereco() {
  inputRua.value = ''
  inputNumero.value = ''
  inputBairro.value = ''
  inputCidade.value = ''
  inputEstado.value = ''
}
