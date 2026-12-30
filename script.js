{
  const $$ = (s) => document.querySelectorAll(s);

  // Preenche os dados de config.js; o que falta aparece marcado.
  $$("[data-campo]").forEach((el) => {
    const valor = DADOS[el.dataset.campo];
    if (valor) { el.textContent = valor; return; }
    const falta = document.createElement("span");
    falta.className = "falta";
    falta.textContent = el.textContent + " a preencher";
    el.replaceChildren(falta);
  });

  // Perguntas opcionais só aparecem quando o dado existe.
  $$("[data-opcional]").forEach((el) => { if (!DADOS[el.dataset.opcional]) el.remove(); });

  $$("[data-email]").forEach((a) => { a.href = "mailto:" + DADOS.email; a.textContent = DADOS.email; });

  if (DADOS.foto) {
    const img = new Image();
    img.src = DADOS.foto;
    img.alt = "Danielle Rodrigues Guimarães";
    const retrato = document.getElementById("retrato");
    retrato.replaceChildren(img);
    retrato.classList.add("com-foto");
  }

  if (DADOS.fotoContato) {
    const img = new Image();
    img.src = DADOS.fotoContato;
    img.alt = "Danielle segurando um livro de Terapia Cognitivo-Comportamental";
    document.querySelector("#contato .dentro").prepend(img);
  }

  // Botões de contato
  const mensagens = {
    criancas: "Olá, Danielle! Gostaria de informações sobre terapia para uma criança.",
    adolescentes: "Olá, Danielle! Gostaria de informações sobre terapia para adolescente.",
    adultos: "Olá, Danielle! Gostaria de informações sobre a terapia."
  };
  const nomes = { whatsapp: "o número do WhatsApp", instagram: "o usuário do Instagram" };

  function atualizarLinks(idade) {
    $$("[data-link]").forEach((a) => {
      const tipo = a.dataset.link;
      if (!DADOS[tipo]) return;
      a.href = tipo === "whatsapp"
        ? `https://wa.me/${DADOS.whatsapp}?text=${encodeURIComponent(mensagens[idade])}`
        : `https://www.instagram.com/${DADOS.instagram}/`;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }
  $$("[data-link]").forEach((a) => a.addEventListener("click", () => {
    if (!DADOS[a.dataset.link]) {
      document.getElementById("aviso").textContent = `Prévia: falta informar ${nomes[a.dataset.link]} para este botão funcionar.`;
    }
  }));

  // A idade escolhida muda a poltrona da sala, os sinais e a mensagem do WhatsApp.
  function escolher(idade) {
    $$("[data-idade]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idade === idade));
    $$("[data-lugar]").forEach((g) => g.classList.toggle("ativo", g.dataset.lugar === idade));
    $$("[data-painel]").forEach((p) => { p.hidden = p.dataset.painel !== idade; });
    atualizarLinks(idade);
  }
  $$("[data-idade]").forEach((b) => b.addEventListener("click", () => escolher(b.dataset.idade)));
  escolher("adultos");
}
