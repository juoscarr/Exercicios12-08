//Exercício4: Sorteador de Números
function sortearNumero(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(sortearNumero(1, 100)); 