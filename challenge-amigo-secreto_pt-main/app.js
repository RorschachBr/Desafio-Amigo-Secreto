//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
//Adiciona nomes
let amigos = [];
function adicionarAmigo() {
// Captura valor de campo de entrada
const input = document.getElementById('amigo');
const nome = input.value.trim();

// Campo de Validação
if (nome === '') {
    alert('Por favor, insira um nome.');
    return;
}

amigos.push(nome);
input.value = '';
atualizarLista();
}
function atualizarLista(){
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        const item = document.createElement ('li');
        item.textContent = amigos[i];
        lista.appendChild (item);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert('A lista de amigos está vazia. Adicione pelo menos um nome.');
        return;
    }

 // Gera indice de sorteio 
  const indiceSorteado = Math.floor(Math.random() * amigos.length);

 // Obtém nome sorteado
 const nomeSorteado = amigos[indiceSorteado];
  // Exibe resultado
  const resultado = document.getElementById ('resultado');
  resultado.innerHTML = `Amigo sorteado: <strong>${nomeSorteado}</strong>`;
}




