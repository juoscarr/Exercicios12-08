//Exercício7: Limpador de CPF
function limparCPF(cpf) {
    // Remove todos os caracteres que não são dígitos
    return cpf.replace(/\D/g, '');
}
console.log(limparCPF('123.456.789-09')); 