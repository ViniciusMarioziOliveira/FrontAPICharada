// Capturando os elementos HTML
const cardInner = document.getElementById("card-inner")
const campoPergunta = document.getElementById("pergunta")
const campoResposta = document.getElementById("resposta")
const btnNova = document.getElementById("btnNova")

// Evento que faz o card girar
cardInner.addEventListener("click", function () {
    cardInner.classList.toggle("flip")
})

buscaCharada()

// Função que irá buscar as charadas no back end
async function buscaCharada() {
    try {
        const baseurl = "https://api-charada-kepf.vercel.app"
        const endPoint = "/charadas/random"

        const respostaApi = await fetch(baseurl + endPoint)
        const dados = await respostaApi.json()

        campoPergunta.textContent = dados.pergunta
        campoResposta.textContent = dados.resposta

    } catch (erro) {
        campoPergunta.textContent = "Erro ao conectar com o servidor backend"
        console.error("Erro na busca:", erro)
    }
}

// Ação do botão nova charada
btnNova.addEventListener("click", () => {
    buscaCharada()
})