//constantes
const botao = document.getElementById("botao")
const mensagem = document.getElementById("mensagem")

//eventos
botao.addEventListener("click", aparecer)

//variáveis
function aparecer(){
    mensagem.innerHTML="Qualquer um pode cozinhar !"
}