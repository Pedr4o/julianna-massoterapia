/* ===== IMAGENS: ANIMAÇÃO DURANTE A ROLAGEM ===== */
(() => {
  const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* Mantém as imagens estáticas conforme a preferência do visitante */
  if (reduzirMovimento || !("IntersectionObserver" in window)) {
    return;
  }

  /* Inicia o efeito quando 20% da imagem estiver visível */
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting && entrada.intersectionRatio >= 0.2) {
        entrada.target.classList.add("zoom-entrada");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.2 });

  /* Seleciona a capa e as imagens das massagens */
  document.querySelectorAll(
    ".inicio img, .cartao-massagem img"
  ).forEach((imagem) => {
    if (imagem.complete && imagem.naturalWidth > 0) {
      observador.observe(imagem);
    } else {
      /* Aguarda as imagens que ainda estão carregando */
      imagem.addEventListener("load", () => {
        observador.observe(imagem);
      }, { once: true });
    }
  });
})();


/* ===== MENU: EXPANSÃO NO CELULAR ===== */
(() => {
const nav = document.querySelector(".menu-principal");
const botao = nav?.querySelector(".menu-mais");
const extras = nav?.querySelector(".menu-extra");

if (!nav || !botao || !extras) return;

const celular = window.matchMedia("(max-width: 767px)");

  /* Atualiza o botão e a visibilidade dos links */

  function definirAberto(aberto) {

    extras.classList.toggle("aberto", aberto);
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Menos opções do menu" : "Mais opções do menu");
    botao.textContent = aberto ? "Menos −" : "Mais +";

  }

  /* Abre ou fecha pelo botão */
  botao.addEventListener("click", () => {
    definirAberto(!extras.classList.contains("aberto"));


  });

   /* Fecha depois de escolher um link */
   nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => definirAberto(false));

   });

    /* Fecha pelo teclado */
  nav.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && extras.classList.contains("aberto")) {
      definirAberto(false);
      botao.focus();
    }
  });


   

  /* Reorganiza ao mudar o tamanho da tela */
  celular.addEventListener("change", () => {
    const devolverFoco = celular.matches
      && extras.contains(document.activeElement);

    definirAberto(false);
    if (devolverFoco) botao.focus();
  });


  /* Ativa o menu após preparar os controles */
  nav.classList.add("menu-ativo");
})();
   
   

   
