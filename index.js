
// Array inicial de frutas
let frutas = [];

// Atualiza a lista no HTML
function atualizarLista() {
    const ul = document.getElementById("listaFrutas");
    ul.innerHTML = "";

    frutas.forEach(fruta => {
        const li = document.createElement("li");
        li.textContent = fruta;
        ul.appendChild(li);
    });
}

// Função para adicionar fruta
function adicionarFruta() {
    let fruta = document.getElementById("inputAdd").value;

    // Remove espaços antes e depois
    fruta = fruta.trim();

    if (fruta === "") return;

    // Verifica duplicata
    if (frutas.includes(fruta)) {
        alert("Fruta já consta na lista!");
        return;
    }

    frutas.push(fruta);
    atualizarLista();

    // Limpa campo
    document.getElementById("inputAdd").value = "";
}

// Função para remover fruta
function removerFruta() {
    let fruta = document.getElementById("inputRemove").value;

    // Remove espaços
    fruta = fruta.trim();

    if (fruta === "") return;

    // Verifica se existe
    if (!frutas.includes(fruta)) {
        alert("Essa fruta não consta na lista!");
        return;
    }

    frutas = frutas.filter(f => f !== fruta);
    atualizarLista();

    // Limpa campo
    document.getElementById("inputRemove").value = "";
}

// Eventos dos botões
document.getElementById("addBtn").addEventListener("click", adicionarFruta);
document.getElementById("removeBtn").addEventListener("click", removerFruta);

// Carrega lista inicial
atualizarLista();