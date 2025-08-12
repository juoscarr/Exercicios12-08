//Exercício9: Criador de Slug
function criarSlug(titulo) {
    return titulo.trim().toLowerCase().replaceAll(' ', '-');
}
console.log(criarSlug("Exemplo de Título para Slug"));