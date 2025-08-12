//Exercício2: Calculadora de Idade
function calcularIdade(anoNascimento) {
    const nascimento = new Date(anoNascimento);
    const anoAtual = dataAtual.getFullYear();
    let idade = anoAtual.getFullYear() - nascimento.getFullYear();
    const mesAtual = anoAtual.getMonth() - nascimento.getMonth();
    if (mesAtual < 0 || (mesAtual === 0 && anoAtual.getDate() < nascimento.getDate())) {
        idade--;
    }
    return idade;
}
console.log(calcularIdade(1990)); // Exemplo de uso, substitua 1990 pelo ano de nascimento desejado