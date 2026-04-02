function calcularMedia() {
    // referências aos elementos
    var inNome = document.getElementById("inNome");
    var inNota1 = document.getElementById("inNota1");
    var inNota2 = document.getElementById("inNota2");
    var inNota3 = document.getElementById("inNota3");
    var outSituacao = document.getElementById("outSituacao");
    var outMedia = document.getElementById("outMedia");

    // valores
    var nome = inNome.value;
    var nota1 = Number(inNota1.value);
    var nota2 = Number(inNota2.value);
    var nota3 = Number(inNota3.value);

    // validação
    if (nome === "" || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // cálculo da média
    var media = (nota1 + nota2 + nota3) / 3;

    // exibe média
    outMedia.textContent = "Média das notas: " + media.toFixed(1);

    // condição
    if (media >= 5) {
        outSituacao.textContent = "Parabéns " + nome + "! Você está aprovado(a).";
        outSituacao.style.color = "green";
    } else {
        outSituacao.textContent = "Que pena " + nome + "! Você está reprovado(a).";
        outSituacao.style.color = "red";
    }
}

// garante que o HTML carregou antes de pegar o botão
window.onload = function () {
    var btResultado = document.getElementById("btResultado");
    btResultado.addEventListener("click", calcularMedia);
};