function validarFormulario(event) {
    // O preventDefault serve para a página não recarregar sozinha quando o botão é clicado
    event.preventDefault();

    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var mensagem = document.getElementById("mensagem").value;

    // Verifica se os campos estão vazios
    if (nome == "") {
        alert("Por favor, preencha o seu nome.");
        return false;
    }

    if (email == "") {
        alert("Por favor, preencha o seu e-mail.");
        return false;
    }

    if (mensagem == "") {
        alert("Por favor, escreva uma mensagem.");
        return false;
    }

    // Checa se o texto que a pessoa digitou tem o arroba e o ponto do email
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("O e-mail digitado não é válido.");
        return false;
    }

    // Simula o envio com sucesso
    alert("Mensagem enviada com sucesso!");

    // Limpa os campos depois de enviar
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mensagem").value = "";

    return true;
}