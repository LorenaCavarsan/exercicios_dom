// EX. 1
const titulo = document.getElementById("titulo-principal")  

// const= guarda a variável 
// getElementById = pega o ID dessa variável

console.log(titulo.textContent)

// console.log = exibe o conteúdo selecionado no console do navegador
// textContent = seleciona apenas o texto, ao invez da linha inteira


// EX. 2
const texto = document.querySelector(".paragrafo") 

// querySelector = utilizado para pegar uma classe (HTML + CSS)
// querySelector = retorna apenas o primeiro elemento que encontrar
// . = usado porque estamos selecionando por classe

console.log(texto.innerHTML)

// innerHTML = retorna o conteúdo HTML interno do elemento


// EX. 3
const itens = document.querySelectorAll("li")

// querySelectorAll = retorna todos os elementos selecionados em formato de NodeList

itens.forEach(function(item){
    console.log(item.textContent)
})

// forEach = percorre cada elemento da NodeList
// function(variavel) = executa uma ação para cada elemento


// EX. 4
const novoTitulo = document.getElementById("titulo-principal") //atribui ao ID uma nova variável
novoTitulo.textContent = "DOM: A Missão"  // atribui uma string para a nova variável
//console.log(novoTitulo.textContent)


// EX. 5
const textoCor = document.querySelector(".paragrafo") //atribui ao ID uma nova variável
textoCor.style.color = "red"  // altera a cor do parágrafo


// EX. 6

const item1 = document.querySelector("li") // cria uma variável para o primeiro item da lista
item1.classList.add("highlight") // adciona highliht a variável


// EX. 7
function removerHighlight() {  
  const elementosDestacados = document.querySelectorAll(".highlight") //pega todos os elementos com a classe highlight
  elementosDestacados.forEach(elemento => {  //forEach = percorre cada elemento encontrado
    elemento.classList.remove("highlight") //remove a classe de cada elemento
  })
}

// EXTRA
 function adicionarHighlight() {  //função para adicionar a highlight
      const item1 = document.querySelector("li") //seleciona o item 1 da lista
      item1.classList.add("highlight") //adiciona a highlight
    }


// EX. 8
function modificarPlaceholder() { //função para alterar o placeholder
      const campo = document.getElementById("campo-texto") //seleciona o id campo de texto
      campo.placeholder = "Novo texto de ajuda" //altera o placeholder
    }

// EXTRA
function modificarPlaceholder2(){  //função para voltar para o texto antigo
    const novocampo = document.getElementById("campo-texto") //seleciona o id "campo de texto" com outra variável
    novocampo.placeholder = "Texto Antigo" //altera o placeholder para o texto antigo
}


// EX. 9
function desabilitarBotao() { //desabilitar o botão
      const botaoDesativado = document.getElementById("btn-adicionar") 
      botaoDesativado.setAttribute("disabled", "")
    }

// EX. 10
function habilitarBotao() { //reativar o botão
      const botaoAtivado = document.getElementById("btn-adicionar")
      botaoAtivado.removeAttribute("disabled")
    }


// EX. 11
function adicionarItem() {
      const novoItem = document.createElement("li") //cria o <li>
      novoItem.textContent = "Item 4" //define o texto
      const lista = document.querySelector("ul") //seleciona a <ul>
      lista.appendChild(novoItem) //adiciona o novo <li>
    }

// EXTRA
 function removerItem() {
      const lista = document.querySelector("ul") //seleciona a <ul>
      const item4 = document.querySelector("li:last-child") //seleciona o último <li> (Item 4)
      lista.removeChild(item4) //remove o Item 4
    }

    
// EX. 12    //erro
    const btnAdicionar = document.querySelector("#btn-adicionar2") //seleciona o botão e o campo de input
    const input = document.getElementById("campo-texto")
    const lista = document.querySelector("#lista")

    //adiciona o evento ao botão
    btnAdicionar.addEventListener("click", function() {
      const texto = input.value  //pega o texto do input

      if (texto.trim() !== "") {  //verifica se o texto não está vazio
        const novoItem = document.createElement("li") //cria o <li>
        novoItem.textContent = texto //define o texto do novo item

        lista.appendChild(novoItem)  //adiciona o <li> à lista

        input.value = ""  //limpa o campo de input
      } else {
        alert("Por favor, insira um item!")
      }
    })


// EX. 13
function removerItem2() {
      const item2 = document.querySelectorAll("li")
      if (item2[1]) {
        item2[1].remove()
      }
}


// EX. 14
// 1. Cria o botão
    const botaoLimpar = document.createElement("button")
    botaoLimpar.textContent = "Limpar" // 2. Define o texto

    // 3. Adiciona o botão à página
    document.body.appendChild(botaoLimpar)

    // 4. Adiciona o evento de clique
    botaoLimpar.addEventListener("click", function() {
      const lista = document.querySelector("#lista")
      lista.innerHTML = "" // Limpa todos os itens da lista
    })


// EX> 15
  const listar = document.querySelector("#lista")

    // Delegação de eventos: escuta cliques no <ul>
    listar.addEventListener("click", function(event) {
      // Verifica se o clique foi em um <li>
      if (event.target.tagName === "LI") {
        event.target.classList.toggle("highlight")
      }
    })