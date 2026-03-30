let listaDeNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativa = 1;
//let title = document.querySelector('h');
//title.innerHTML = ('Hora do desafio!');
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', { rate: 1.2 });
}
//primeiro a função criada puxa a tag referente no html, depois puxa a frase criada pra essa tag.
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto!');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10!');
}
exibirMensagemInicial();

function verificarChute() {
    console.log(`O botão foi clicado! o número secreto é ${numeroSecreto}`);
    let chute = parseInt(document.querySelector('input').value);
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');

        let palavraTentativa = tentativa === 1 ? 'tentativa' : 'tentativas';
        let mensagemTentativas = `Você acertou o número secreto com ${tentativa} ${palavraTentativa}!`;

        exibirTextoNaTela('p', mensagemTentativas);
        console.log(`${numeroSecreto} é igual a ${chute}`);

        document.getElementById('reiniciar').removeAttribute('disabled');

    } else if (chute > numeroSecreto) {
        exibirTextoNaTela('h1', 'O número secreto é menor!');
        console.log(`${numeroSecreto} é menor que ${chute}`);

    } else if (chute < numeroSecreto) {
        exibirTextoNaTela('h1', 'O número secreto é maior!');
        console.log(`${numeroSecreto} é maior que ${chute}!`);
    } tentativa++;
    limparCampo();
}
//pra pegar o valor que o usuário colocou no espaço do chute e comparar com o numero secreto
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * (5 - 1 + 1)) + 1;
    let quantidadeDeNumerosDaLista = listaDeNumerosSorteados.length;
    if (quantidadeDeNumerosDaLista >= 5) {
        exibirTextoNaTela('h1', 'Todos os números entre 1 e 5 já foram sorteados!');
        exibirTextoNaTela('p', 'Reiniciando a lista.');
        console.log('Todos os números entre 1 e 5 já foram sorteados. Reiniciando a lista.');
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log('Numero sorteado:', numeroEscolhido);
        return numeroEscolhido;
    }
}
function limparCampo() {
    document.querySelector('input').value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativa = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', 'disabled');
}