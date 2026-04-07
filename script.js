// Capturando os elementos HTML
const cardInner = document.getElementById("card-inner")
const campoPergunta = document.getElementById("pergunta")
const campoResposta = document.getElementById("resposta")

// Evento que faz o card girar
cardInner.addEventListener("click", function girar(){
    cardInner.classList.toggle("[transform:rotateY(180deg)]")
})

buscaCharada()  

//  Função que irá buscar as charadas no back end
async function buscaCharada() {
    try {

        const baseurl = "https://api-charada-kepf.vercel.app"
        const endPoint = "/charadas/random"

        // Impressão no console para verficiação da rota

        console.log(baseurl + endPoint)

        // Busca assincrona da rota
        const respostaApi = await fetch(baseurl + endPoint)
        console.log(respostaApi)
        const dados = await respostaApi.json()
        console.log(dados)
        console.log(dados.pergunta)
        console.log(dados.resposta)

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
