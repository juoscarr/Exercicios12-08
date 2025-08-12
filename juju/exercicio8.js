//Exercício8: Extrator de Domínio de Email
function extrairDominio(email) {
    return email.split('@')[1];
}
console.log(extrairDominio("aluno.sobrenome@email.com")); 