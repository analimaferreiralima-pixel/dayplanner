
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function mostrarTarefas() {
    const lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    tarefas.forEach((item, index) => {
        const tarefa = document.createElement("li");
        tarefa.textContent = item.nome + " - " + item.data;

        if (item.concluida) {
            tarefa.classList.add("concluida");
        }

        tarefa.onclick = function() {
            tarefas[index].concluida = !tarefas[index].concluida;
            salvarTarefas();
            mostrarTarefas();
        };

        lista.appendChild(tarefa);
        const botaoExcluir = document.createElement("button");

botaoExcluir.textContent = "Excluir";

botaoExcluir.onclick = function(event) {
    event.stopPropagation();

    tarefas.splice(index, 1);

    salvarTarefas();
    mostrarTarefas();
};

lista.appendChild(botaoExcluir);
    });

    const concluidas = tarefas.filter(t => t.concluida).length;

    document.getElementById("contador").textContent =
        concluidas + " de " + tarefas.length + " tarefas concluídas";
}

function adicionarTarefa() {
    const campo = document.getElementById("novaTarefa");
    const data = document.getElementById("dataTarefa");

    if (campo.value.trim() === "" || data.value === "") {
        alert("Preencha a tarefa e a data!");
        return;
    }

    tarefas.push({
        nome: campo.value,
        data: data.value,
        concluida: false
    });

    salvarTarefas();
    mostrarTarefas();

    campo.value = "";
}

mostrarTarefas();
function atualizarData() {
    const agora = new Date();
    const hora = agora.getHours();

    let mensagem = "";

    if (hora < 12) {
        mensagem = "Bom dia! ♡";
    } else if (hora < 18) {
        mensagem = "Boa tarde! ♡";
    } else {
        mensagem = "Boa noite! ♡";
    }

    document.getElementById("saudacao").textContent = mensagem;

    document.getElementById("dataAtual").textContent =
        agora.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });
}
mostrarTarefas();
atualizarData();
function atualizarData() {
    const agora = new Date();
    const hora = agora.getHours();

    let mensagem;

    if (hora < 12) {
        mensagem = "Bom dia! ♡";
    } else if (hora < 18) {
        mensagem = "Boa tarde! ♡";
    } else {
        mensagem = "Boa noite! ♡";
    }

    const saudacao = document.getElementById("saudacao");
    const data = document.getElementById("dataAtual");

    if (saudacao) {
        saudacao.textContent = mensagem;
    }

    if (data) {
        data.textContent = agora.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });
    }
}

atualizarData();
let dataCalendario = new Date();

function mostrarCalendario() {
    const mesAtual = document.getElementById("mesAtual");
    const diasCalendario = document.getElementById("diasCalendario");

    if (!mesAtual || !diasCalendario) return;

    const ano = dataCalendario.getFullYear();
    const mes = dataCalendario.getMonth();

    const nomeMes = dataCalendario.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric"
    });

    mesAtual.textContent = nomeMes;
    diasCalendario.innerHTML = "";

    const primeiroDia = new Date(ano, mes, 1).getDay();
    const ultimoDia = new Date(ano, mes + 1, 0).getDate();

    for (let i = 0; i < primeiroDia; i++) {
        diasCalendario.appendChild(document.createElement("span"));
    }

    for (let dia = 1; dia <= ultimoDia; dia++) {
        const elementoDia = document.createElement("span");
        elementoDia.textContent = dia;

        const hoje = new Date();

        if (
            dia === hoje.getDate() &&
            mes === hoje.getMonth() &&
            ano === hoje.getFullYear()
        ) {
            elementoDia.classList.add("hoje");
        }

        diasCalendario.appendChild(elementoDia);
    }
}
function mudarMes(direcao) {
    dataCalendario.setMonth(dataCalendario.getMonth() + direcao);
    mostrarCalendario();
}

mostrarCalendario();
let metas = JSON.parse(localStorage.getItem("metas")) || [];

function salvarMetas() {
    localStorage.setItem("metas", JSON.stringify(metas));
}

function mostrarMetas() {
    const lista = document.getElementById("listaMetas");
    lista.innerHTML = "";

    metas.forEach((meta, index) => {
        const item = document.createElement("li");
        item.textContent = meta.nome;

        if (meta.concluida) {
            item.classList.add("concluida");
        }

        item.onclick = function() {
            metas[index].concluida = !metas[index].concluida;
            salvarMetas();
            mostrarMetas();
        };

        lista.appendChild(item);
    });
}

function adicionarMeta() {
    const campo = document.getElementById("novaMeta");

    if (campo.value.trim() === "") {
        alert("Digite uma meta!");
        return;
    }

    metas.push({
        nome: campo.value.trim(),
        concluida: false
    });

    salvarMetas();
    mostrarMetas();

    campo.value = "";
}

mostrarMetas();
let habitos = JSON.parse(localStorage.getItem("habitos")) || [];

function salvarHabitos() {
    localStorage.setItem("habitos", JSON.stringify(habitos));
}

function mostrarHabitos() {
    const lista = document.getElementById("listaHabitos");
    lista.innerHTML = "";

    habitos.forEach((habito, index) => {
        const item = document.createElement("li");
        item.textContent = habito.nome;

        if (habito.concluido) {
            item.classList.add("concluida");
        }

        item.onclick = function() {
            habitos[index].concluido = !habitos[index].concluido;
            salvarHabitos();
            mostrarHabitos();
        };

        lista.appendChild(item);
    });
}

function adicionarHabito() {
    const campo = document.getElementById("novoHabito");

    if (campo.value.trim() === "") {
        alert("Digite um hábito!");
        return;
    }

    habitos.push({
        nome: campo.value.trim(),
        concluido: false
    });

    salvarHabitos();
    mostrarHabitos();

    campo.value = "";
}

mostrarHabitos();
const campoAnotacoes = document.getElementById("textoAnotacoes");

function salvarAnotacoes() {
    const texto = campoAnotacoes.value;

    localStorage.setItem("anotacoes", texto);

    document.getElementById("mensagemAnotacoes").textContent =
        "Anotações salvas! ♡";
}

if (campoAnotacoes) {
    campoAnotacoes.value = localStorage.getItem("anotacoes") || "";
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {
                console.log("DayPlanner preparado como aplicativo!");
            })
            .catch(erro => {
                console.log("Erro ao preparar aplicativo:", erro);
            });
    });
}