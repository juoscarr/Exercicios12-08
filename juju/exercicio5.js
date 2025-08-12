//Exercício5: Calculadora de desconto
function calcularDesconto(precoOriginal, percentualDesconto) {
    const desconto = (precoOriginal * percentualDesconto) / 100;
    const precoComDesconto = precoOriginal - desconto;
    return precoComDesconto;
}
console.log(calcularDesconto(100, 20)); // Exemplo de uso, substitua 100 pelo preço original e 20 pelo percentual de desconto desejado