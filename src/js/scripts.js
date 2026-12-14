/*
Objetivo: abrir e fechar a lista de plataformas quando o usuário clicar no botão.

Fluxo:
1. Encontrar o botão responsável pela interação.
2. Encontrar a lista que deve aparecer ou desaparecer.
3. Ouvir o evento de clique no botão.
4. Alternar a classe "ativo" na lista.

A classe "ativo" ativa as regras CSS que aumentam a altura e a transparência
da lista. Quando ela é removida, o CSS retorna o elemento ao estado fechado.
*/

// Seleciona o botão que abrirá a lista de plataformas.
const botao = document.querySelector('.btn-plataforma');

// Seleciona a lista que está dentro desse botão.
const elementoPlataformas = document.querySelector(".btn-plataforma .plataformas");

// Executa esta função sempre que o usuário clicar no botão.
botao.addEventListener("click", () => {
    // Se "ativo" estiver presente, remove; caso contrário, adiciona.
    elementoPlataformas.classList.toggle("ativo");
});
