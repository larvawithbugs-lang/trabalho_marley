
document.addEventListener("DOMContentLoaded", () => {
  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Ano do rodapé sempre atualizado */
  const rodape = document.querySelector("footer p");
  if (rodape) {
    const ano = new Date().getFullYear();
    rodape.textContent = rodape.textContent.replace(/\d{4}/, ano);
  }

  document.querySelectorAll("img").forEach((img) => {
    if (!img.hasAttribute("loading") && !img.closest("header")) {
      img.setAttribute("loading", "lazy");
    }
    img.addEventListener("error", () => {
      img.style.display = "none";
      console.warn("Imagem não encontrada:", img.getAttribute("src"));
    });
  });

  document.querySelectorAll('a[href^="http"]').forEach((a) => {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  
  const paginaAtual = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === paginaAtual) a.setAttribute("aria-current", "page");
  });

  const alvos = document.querySelectorAll("main p, main h2, main .obra-card, main .b-content, main .bio-content");
  if (!reduzMovimento && "IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = "1";
            e.target.style.translate = "0 0";
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    alvos.forEach((el) => {
      el.style.opacity = "0";
      el.style.translate = "0 16px";
      el.style.transition = "opacity 0.6s ease, translate 0.6s ease";
      observador.observe(el);
    });
  }

  /* 6. Ampliar imagem ao clicar (lightbox) */
  const fechar = () => {
    const aberto = document.getElementById("lightbox");
    if (aberto) aberto.remove();
    document.body.style.overflow = "";
  };

  document.querySelectorAll("main img").forEach((img) => {
    if (img.closest("a")) return; // não interfere em imagens que são links
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      const fundo = document.createElement("div");
      fundo.id = "lightbox";
      fundo.setAttribute("role", "dialog");
      fundo.setAttribute("aria-label", "Imagem ampliada");
      fundo.style.cssText =
        "position:fixed;inset:0;z-index:1000;display:flex;flex-direction:column;" +
        "align-items:center;justify-content:center;gap:0.75rem;padding:1rem;" +
        "background:rgba(0,0,0,0.85);cursor:zoom-out;";

      const grande = document.createElement("img");
      grande.src = img.currentSrc || img.src;
      grande.alt = img.alt || "";
      grande.style.cssText =
        "max-width:95vw;max-height:85vh;width:auto;height:auto;aspect-ratio:auto;" +
        "object-fit:contain;margin:0;border-radius:12px;box-shadow:none;";

      const legenda = document.createElement("span");
      legenda.textContent = img.alt || "";
      legenda.style.cssText = "color:#fff;font-size:0.9rem;text-align:center;";

      fundo.append(grande);
      if (img.alt) fundo.append(legenda);
      fundo.addEventListener("click", fechar);
      document.body.append(fundo);
      document.body.style.overflow = "hidden";
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fechar();
  });

 
  const topo = document.createElement("button");
  topo.type = "button";
  topo.textContent = "↑";
  topo.setAttribute("aria-label", "Voltar ao topo");
  topo.style.cssText =
    "position:fixed;right:1rem;bottom:1rem;z-index:900;width:2.75rem;height:2.75rem;" +
    "font-size:1.25rem;line-height:1;cursor:pointer;border-radius:999px;" +
    "color:var(--amarelo-areia,#e8e1c3);background-color:var(--azul-profundo,#2d4556);" +
    "border:2px solid var(--amarelo-palha,#e8e1c3);opacity:0;pointer-events:none;" +
    "transition:opacity 0.3s;";
  document.body.append(topo);

  const alternarTopo = () => {
    const visivel = window.scrollY > 400;
    topo.style.opacity = visivel ? "1" : "0";
    topo.style.pointerEvents = visivel ? "auto" : "none";
  };
  window.addEventListener("scroll", alternarTopo, { passive: true });
  alternarTopo();

  topo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduzMovimento ? "auto" : "smooth" });
  });
});
