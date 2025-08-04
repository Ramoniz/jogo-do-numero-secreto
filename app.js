let listaNumerosSorteados = []
let limiteDeNumeros = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 0;

function exibirTextoTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    limparCampo()
    exibirTextoTela('h1', 'Jogo do Número Secreto');
    let mensagemLimite = `Escolha um número de 1 a ${limiteDeNumeros}:`;
    exibirTextoTela('p', mensagemLimite);
    
}

exibirMensagemInicial()

function verificarChute() {
    let chute = document.querySelector('input').value;
    tentativas++;
    
    if (chute == numeroSecreto) {
        let palavraTentativa = tentativas == 1 ? 'tentativa' : 'tentativas';
        let mensagemTentativas = `Você descobriu o Número Secreto com ${tentativas} ${palavraTentativa}.`;
        exibirTextoTela('h1', 'Acertou!!!');
        exibirTextoTela('p', mensagemTentativas);

        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            mensagemTentativas = `O Número secreto é menor que (${chute})`;
            exibirTextoTela('p', mensagemTentativas);
        } else {
            mensagemTentativas = `O Número Secreto é maior que (${chute})`;
            exibirTextoTela('p', mensagemTentativas);
        }
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido =  parseInt(Math.random() * limiteDeNumeros + 1);
    let quantidadeElementosLista = listaNumerosSorteados.length;
    console.log(listaNumerosSorteados);

    if (quantidadeElementosLista == limiteDeNumeros){
        listaNumerosSorteados = [];
    }
    if (listaNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo () {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 0;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}