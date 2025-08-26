document.addEventListener('DOMContentLoaded', function () {
    const botaoDeAcessibilidade = document.getElementById("botao-acessibilidade");
    const opcoesDeAcessibilidade = document.getElementById("opcoes-acessibilidade");

    // Mostrar/ocultar botões A+ e A-
    botaoDeAcessibilidade.addEventListener('click', function () {
        const aberto = opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
        
        // Atualiza atributos ARIA
        botaoDeAcessibilidade.setAttribute('aria-expanded', aberto);
        opcoesDeAcessibilidade.setAttribute('aria-hidden', !aberto);
    });

    // Botão de contraste
    document.getElementById("altera-contraste").addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
    });

    // Controle de fonte
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');

    let tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    });

    diminuiFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte = Math.max(0.5, tamanhoAtualFonte - 0.1); // limite mínimo
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
    });
});

// Animações com ScrollReveal
ScrollReveal().reveal('#inicio', { delay: 300, origin: 'top', distance: '50px' });
ScrollReveal().reveal('#titulo-bemvindo', { delay: 200, origin: 'top', distance: '40px', scale: 0.9 });
ScrollReveal().reveal('#sobre .sobre-img', { delay: 400, origin: 'left', distance: '60px' });
ScrollReveal().reveal('#sobre h2, #sobre p, #sobre h3, #sobre ul', { delay: 600, origin: 'right', distance: '60px' });
ScrollReveal().reveal('#galeria img', { delay: 300, origin: 'bottom', interval: 200 });
ScrollReveal().reveal('#contato form', { delay: 400, origin: 'top', distance: '50px' });
