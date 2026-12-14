if (sessionStorage.getItem("logado") !== "sim") {
    window.location.href = "index.html";
}

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
let professores = JSON.parse(localStorage.getItem("professores")) || [];
let notas = JSON.parse(localStorage.getItem("notas")) || [];

function salvarDados() {
    localStorage.setItem("alunos", JSON.stringify(alunos));
    localStorage.setItem("professores", JSON.stringify(professores));
    localStorage.setItem("notas", JSON.stringify(notas));
}

function criarItem(texto, lista, indice) {
    const item = document.createElement("div");
    item.className = "item-lista";

    const informacao = document.createElement("span");
    informacao.textContent = texto;

    const botao = document.createElement("button");
    botao.textContent = "Excluir";

    botao.addEventListener("click", function() {
        lista.splice(indice, 1);
        salvarDados();
        atualizarSistema();
    });

    item.appendChild(informacao);
    item.appendChild(botao);

    return item;
}
function atualizarSistema() {
    const listaAlunos = document.getElementById("listaAlunos");
    const listaProfessores = document.getElementById("listaProfessores");
    const listaNotas = document.getElementById("listaNotas");

    listaAlunos.innerHTML = "";
    listaProfessores.innerHTML = "";
    listaNotas.innerHTML = "";

    alunos.forEach(function(aluno, indice) {
        listaAlunos.appendChild(
            criarItem(
                aluno.nome + " | " + aluno.email + " | Matrícula: " + aluno.matricula,
                alunos,
                indice
            )
        );
    });
    professores.forEach(function(professor, indice) {
        listaProfessores.appendChild(
            criarItem(
                professor.nome + " | Disciplina: " + professor.disciplina,
                professores,
                indice
            )
        );
    });
    notas.forEach(function(nota, indice) {
        listaNotas.appendChild(
            criarItem(
                nota.aluno + " | " + nota.materia + " | Nota: " + nota.valor,
                notas,
                indice
            )
        );
    });
    document.getElementById("totalAlunos").textContent = alunos.length;
    document.getElementById("totalProfessores").textContent = professores.length;
    document.getElementById("totalNotas").textContent = notas.length;
}
document.getElementById("formAluno").addEventListener("submit", function(event) {
    event.preventDefault();

    const aluno = {
        nome: document.getElementById("nomeAluno").value,
        email: document.getElementById("emailAluno").value,
        matricula: document.getElementById("matriculaAluno").value
    };

    alunos.push(aluno);

    salvarDados();
    atualizarSistema();

    this.reset();

    alert("Aluno cadastrado com sucesso!");
});
document.getElementById("formProfessor").addEventListener("submit", function(event) {
    event.preventDefault();

    const professor = {
        nome: document.getElementById("nomeProfessor").value,
        disciplina: document.getElementById("disciplinaProfessor").value
    };

    professores.push(professor);

    salvarDados();
    atualizarSistema();

    this.reset();

    alert("Professor cadastrado com sucesso!");
});
document.getElementById("formNota").addEventListener("submit", function(event) {
    event.preventDefault();
    const nota = {
        aluno: document.getElementById("alunoNota").value,
        materia: document.getElementById("materiaNota").value,
        valor: document.getElementById("valorNota").value
    };

    notas.push(nota);

    salvarDados();
    atualizarSistema();

    this.reset();
    alert("Nota cadastrada com sucesso!");
});
function sair() {
    sessionStorage.removeItem("logado");
    window.location.href = "index.html";
}
atualizarSistema();