//Exercício3: Verificador de fim de semana
function isFimDeSemana(data) {
    const diaDaSemana = data.getDay(); // 0 = Domingo, 6 = Sábado
    return diaDaSemana === 0 || diaDaSemana === 6;
}
console.log ( isFimDeSemana = new Date('2023-10-07')); // Exemplo de data, substitua pela data desejada