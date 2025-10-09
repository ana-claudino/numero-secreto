alert('Bem vindo ao jogo do número secreto!');
let valorMaximo = 2000
let numeroSecreto = parseInt(Math.random() * valorMaximo + 1);
let numeroChutado;
let numeroTentativas = 1;
console.log(numeroSecreto);


while(numeroChutado != numeroSecreto) {
    numeroChutado = prompt(`Digite um número entre 1 e ${valorMaximo}: `);
    if (numeroChutado == numeroSecreto) {
        break;
    } else {
        if (chute > numeroSecreto) {
        alert(`O número secreto é menor que ${chute}`);
        } else {
        alert(`O número secreto é maior que ${chute}`);
        }
        numeroTentativas++;
    }
}

let palavraTentativa = numeroTentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Parabéns, você acertou o número ${numeroSecreto} em ${numeroTentativas} ${palavraTentativa}!`);