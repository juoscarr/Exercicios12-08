//Exercício6: Calculadora de IMC
function calcularIMC(peso, altura) {
    const imc = peso / (altura * altura);
    return imc.toFixed(2); // Retorna o IMC com duas casas decimais
}
console.log(calcularIMC(70, 1.75)); // Exemplo de uso, substitua 70 pelo peso e 1.75 pela altura desejada