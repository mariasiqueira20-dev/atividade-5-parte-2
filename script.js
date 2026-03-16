const botoes = document.querySelectorAll(".btn-proximo");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        const passoAtual = botao.closest(".passo");
        const proximoId = botao.dataset.proximo;
        const proximoPasso = document.getElementById(`passo-${proximoId}`);

        // Esconder passo atual
        passoAtual.classList.remove("ativo");

        // Mostrar próximo passo
        if (proximoPasso) {
            proximoPasso.classList.add("ativo");
        }
    });
});