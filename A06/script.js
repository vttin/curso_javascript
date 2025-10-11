function validarFormulario() {
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const confirmarSenhaInput = document.getElementById('confirmarSenha');
    const btnEnviar = document.getElementById('btnEnviar');

    const mensagemErroEmail = document.getElementById('mensagemErroEmail');
    const mensagemErroSenha = document.getElementById('mensagemErroSenha');
    const mensagemErroConfirmacao = document.getElementById('mensagemErroConfirmacao');

    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();
    const confirmarSenha = confirmarSenhaInput.value.trim();

    let emailValido = false;
    let senhaValida = false;
    let confirmacaoValida = false;

    // Validação do Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        mensagemErroEmail.textContent = 'Digite seu email para continuar.';
        mensagemErroEmail.className = 'mensagem-status';
        emailValido = false;
    } else if (!emailRegex.test(email)) {
        mensagemErroEmail.textContent = 'Email inválido!';
        mensagemErroEmail.className = 'mensagem-status erro';
        emailValido = false;
    } else {
        mensagemErroEmail.textContent = 'Email válido!';
        mensagemErroEmail.className = 'mensagem-status sucesso';
        emailValido = true;
    }

    // Validação da Senha 6 caracteres
    if (senha.length < 6) {
        mensagemErroSenha.textContent = 'A senha deve ter pelo menos 6 caracteres.';
        mensagemErroSenha.className = 'mensagem-status';
        senhaValida = false;
    } else {
        mensagemErroSenha.textContent = '';
        senhaValida = true;
    }

    // Validação da confirmação de senha (precisa ser igual à senha e senha válida)
    if (!senhaValida) {
        mensagemErroConfirmacao.textContent = ''; // Se a senha for inválida, não checa confirmação
        confirmacaoValida = false;
    } else if (confirmarSenha !== senha) {
        mensagemErroConfirmacao.textContent = 'As senhas não coincidem.';
        mensagemErroConfirmacao.className = 'mensagem-status erro';
        confirmacaoValida = false;
    } else {
        mensagemErroConfirmacao.textContent = 'Senhas conferem!';
        mensagemErroConfirmacao.className = 'mensagem-status sucesso';
        confirmacaoValida = true;
    }

    // Habilita botão só se todos os campos forem válidos 
    btnEnviar.disabled = !(emailValido && senhaValida && confirmacaoValida);
}

// Evento para envio do formulário
document.getElementById('cadastroForm').addEventListener('submit', function(event) {
    event.preventDefault();

    if (!document.getElementById('btnEnviar').disabled) {
        alert('Cadastro enviado com sucesso: ' + document.getElementById('email').value);
    }
});

// Inicializa as validações ao carregar a página
window.onload = validarFormulario;
