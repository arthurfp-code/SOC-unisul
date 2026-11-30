// SOC-unisul — lógica do protótipo.
// Os filtros vivem na URL: dá para voltar do detalhe sem perder o contexto.

function lerFiltros() {
  const p = new URLSearchParams(window.location.search);
  return {
    sev: SEVERIDADES.includes(p.get("sev")) ? p.get("sev") : "",
    est: ESTADOS.includes(p.get("est")) ? p.get("est") : "",
    q: (p.get("q") || "").trim()
  };
}

function filtrosParaURL(f) {
  const p = new URLSearchParams();
  if (f.sev) p.set("sev", f.sev);
  if (f.est) p.set("est", f.est);
  if (f.q) p.set("q", f.q);
  const s = p.toString();
  return s ? "?" + s : "";
}

function aplicarFiltros(f) {
  return ALERTAS.filter(function (a) {
    if (f.sev && a.severidade !== f.sev) return false;
    if (f.est && a.estado !== f.est) return false;
    if (f.q) {
      const alvo = (a.id + " " + a.titulo + " " + a.ativo).toLowerCase();
      if (alvo.indexOf(f.q.toLowerCase()) === -1) return false;
    }
    return true;
  });
}

function montarChips(f) {
  const caixa = document.getElementById("chips");
  if (!caixa) return;
  caixa.innerHTML = "";
  const temAlgo = f.sev || f.est || f.q;
  if (!temAlgo) {
    caixa.hidden = true;
    return;
  }
  caixa.hidden = false;

  function chip(texto, tipo) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.setAttribute("aria-label", "Remover filtro: " + texto);
    b.innerHTML = '<span>' + texto + '</span><span class="x" aria-hidden="true">✕</span>';
    b.addEventListener("click", function () {
      const atual = lerFiltros();
      if (tipo === "sev") atual.sev = "";
      if (tipo === "est") atual.est = "";
      if (tipo === "q") atual.q = "";
      window.location.href = "alertas.html" + filtrosParaURL(atual);
    });
    return b;
  }

  const rotulo = document.createElement("span");
  rotulo.className = "rotulo-chips";
  rotulo.textContent = "Filtros aplicados:";
  caixa.appendChild(rotulo);

  if (f.sev) caixa.appendChild(chip("Severidade: " + f.sev, "sev"));
  if (f.est) caixa.appendChild(chip("Estado: " + f.est, "est"));
  if (f.q) caixa.appendChild(chip('Pesquisa: "' + f.q + '"', "q"));
}

function linhaTabela(a) {
  const tr = document.createElement("tr");
  tr.innerHTML =
    '<td class="id"><a href="detalhe.html?id=' + a.id + '">' + a.id + "</a></td>" +
    "<td>" + a.titulo + "</td>" +
    '<td><span class="etiqueta ' + rotuloClasse(a.severidade) + '">' + a.severidade + "</span></td>" +
    '<td class="col-estado"><span class="etiqueta ' + rotuloClasse(a.estado) + '">' + a.estado + "</span></td>" +
    "<td>" + a.ativo + "</td>" +
    '<td class="quando">' + a.horario + "</td>";
  return tr;
}

function mostrarEstado(nome, contexto) {
  const area = document.getElementById("area-resultados");
  const contagem = document.getElementById("contagem");
  area.innerHTML = "";

  if (nome === "carregando") {
    contagem.textContent = "Carregando alertas…";
    const bloco = document.createElement("div");
    bloco.className = "estado-caixa";
    bloco.setAttribute("aria-busy", "true");
    let html = '<h2>Carregando alertas…</h2><p>A consulta está em andamento. Os filtros continuam visíveis.</p>';
    for (let i = 0; i < 4; i++) {
      html += '<div class="esqueleto-linha' + (i % 2 ? " curta" : "") + '"></div>';
    }
    bloco.innerHTML = html;
    area.appendChild(bloco);
    return;
  }

  if (nome === "erro") {
    contagem.textContent = "Consulta interrompida";
    const bloco = document.createElement("div");
    bloco.className = "estado-caixa";
    bloco.setAttribute("role", "alert");
    bloco.innerHTML =
      "<h2>Não foi possível carregar os alertas</h2>" +
      "<p>A consulta falhou antes de retornar os registros. Seus filtros continuam aplicados; tentar de novo não apaga nada.</p>" +
      '<button class="botao primario" type="button" id="repetir">Tentar novamente</button>';
    area.appendChild(bloco);
    document.getElementById("repetir").addEventListener("click", function () {
      window.location.href = "alertas.html" + filtrosParaURL(lerFiltros());
    });
    return;
  }

  if (nome === "vazio") {
    const f = contexto;
    contagem.textContent = "Nenhum alerta encontrado";
    const partes = [];
    if (f.sev) partes.push("Severidade " + f.sev);
    if (f.est) partes.push("Estado " + f.est);
    if (f.q) partes.push('pesquisa "' + f.q + '"');
    const descricao = partes.length
      ? "Filtros aplicados: " + partes.join(", ") + "."
      : "Não há registros no período de demonstração.";
    const bloco = document.createElement("div");
    bloco.className = "estado-caixa";
    bloco.innerHTML =
      "<h2>Nenhum alerta encontrado</h2>" +
      "<p>" + descricao + " Retire um filtro para ampliar a lista.</p>" +
      '<button class="botao" type="button" id="limpar">Limpar filtros</button>';
    area.appendChild(bloco);
    document.getElementById("limpar").addEventListener("click", function () {
      window.location.href = "alertas.html";
    });
    return;
  }

  // sucesso
  const lista = aplicarFiltros(contexto);
  contagem.innerHTML = "<strong>" + lista.length + "</strong> " +
    (lista.length === 1 ? "alerta encontrado" : "alertas encontrados");

  if (lista.length === 0) {
    mostrarEstado("vazio", contexto);
    return;
  }

  const tabela = document.createElement("table");
  tabela.className = "tabela-alertas";
  tabela.innerHTML =
    "<thead><tr>" +
    "<th scope=\"col\">Identificador</th>" +
    "<th scope=\"col\">Evento</th>" +
    "<th scope=\"col\">Severidade</th>" +
    "<th scope=\"col\" class=\"col-estado\">Estado</th>" +
    "<th scope=\"col\">Ativo afetado</th>" +
    "<th scope=\"col\">Horário do evento</th>" +
    "</tr></thead>";
  const corpo = document.createElement("tbody");
  lista.forEach(function (a) { corpo.appendChild(linhaTabela(a)); });
  tabela.appendChild(corpo);
  area.appendChild(tabela);
}

function iniciarLista() {
  const f = lerFiltros();
  const campoSev = document.getElementById("severidade");
  const campoEst = document.getElementById("estado");
  const campoQ = document.getElementById("pesquisa");
  if (campoSev) campoSev.value = f.sev || "";
  if (campoEst) campoEst.value = f.est || "";
  if (campoQ) campoQ.value = f.q;

  montarChips(f);
  mostrarEstado("carregando", f);

  window.setTimeout(function () {
    mostrarEstado("sucesso", f);
  }, 600);

  const form = document.getElementById("form-filtros");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const novo = {
        sev: campoSev.value,
        est: campoEst.value,
        q: campoQ.value.trim()
      };
      window.location.href = "alertas.html" + filtrosParaURL(novo);
    });
  }

  const demo = document.getElementById("demo-barra");
  if (demo) {
    demo.addEventListener("click", function (ev) {
      const alvo = ev.target.getAttribute("data-estado");
      if (!alvo) return;
      if (alvo === "normal") {
        window.location.href = "alertas.html" + filtrosParaURL(f);
        return;
      }
      mostrarEstado(alvo, f);
    });
  }
}

function contarPor(campo, valor) {
  return ALERTAS.filter(function (a) { return a[campo] === valor; }).length;
}

function iniciarDashboard() {
  const periodo = "08/11 a 12/11/2026";
  const el = function (id) { return document.getElementById(id); };
  if (!el("ind-total")) return;
  el("ind-total").textContent = ALERTAS.length;
  el("ind-alta").textContent = contarPor("severidade", "Alta");
  el("ind-abertos").textContent = contarPor("estado", "Aberto");
  el("ind-analise").textContent = contarPor("estado", "Em análise");
  document.querySelectorAll("[data-periodo]").forEach(function (n) {
    n.textContent = periodo;
  });

  const maximo = Math.max.apply(null, SEVERIDADES.map(function (s) {
    return contarPor("severidade", s);
  }));
  SEVERIDADES.forEach(function (s) {
    const qtd = contarPor("severidade", s);
    const linha = document.querySelector('[data-barra="' + s + '"]');
    if (linha) {
      linha.querySelector(".preenchimento").style.width = Math.round((qtd / maximo) * 100) + "%";
      linha.querySelector(".quantidade").textContent = qtd + (qtd === 1 ? " alerta" : " alertas");
    }
  });
}

function iniciarDetalhe() {
  const p = new URLSearchParams(window.location.search);
  const id = p.get("id") || "ALT-0001";
  const a = ALERTAS.filter(function (x) { return x.id === id; })[0];
  const raiz = document.getElementById("ficha");
  if (!raiz) return;

  if (!a) {
    raiz.innerHTML =
      '<div class="linha"><div class="estado-caixa" style="border:0">' +
      "<h2>Alerta não encontrado</h2>" +
      "<p>O identificador " + id + " não existe nos dados de demonstração.</p>" +
      '<a class="botao primario" href="alertas.html">Voltar para a lista</a>' +
      "</div></div>";
    return;
  }

  document.title = a.id + " | SOC-unisul";
  document.getElementById("detalhe-id").textContent = a.id;
  document.getElementById("detalhe-sev").textContent = a.severidade;
  document.getElementById("detalhe-sev").className = "etiqueta " + rotuloClasse(a.severidade);
  document.getElementById("detalhe-est").textContent = a.estado;
  document.getElementById("detalhe-est").className = "etiqueta " + rotuloClasse(a.estado);
  document.getElementById("detalhe-titulo").textContent = a.titulo;

  const campos = {
    "campo-ativo": a.ativo,
    "campo-horario": a.horario + " (Horário de Brasília, UTC-3)",
    "campo-origem": a.origem,
    "campo-estado": a.estado,
    "campo-descricao": a.descricao + " Dado de demonstração."
  };
  Object.keys(campos).forEach(function (k) {
    const alvo = document.getElementById(k);
    if (alvo) alvo.textContent = campos[k];
  });

  const voltar = document.getElementById("voltar-lista");
  voltar.href = "alertas.html" + filtrosParaURL(lerFiltros());

  const marcar = document.getElementById("marcar-analise");
  if (marcar) {
    marcar.addEventListener("click", function () {
      mostrarConfirmacao("Alerta " + a.id + " marcado como Em análise (ação simulada).", function () {
        mostrarConfirmacao("Ação desfeita. O alerta continua Aberto.");
      });
    });
  }
}

let tempoConfirmacao = null;

function mostrarConfirmacao(texto, aoDesfazer) {
  const caixa = document.getElementById("confirmacao");
  caixa.querySelector(".texto").textContent = texto;
  const botao = caixa.querySelector("button");
  caixa.classList.add("visivel");

  const novo = botao.cloneNode(true);
  botao.parentNode.replaceChild(novo, botao);
  novo.addEventListener("click", function () {
    if (aoDesfazer) aoDesfazer();
    caixa.classList.remove("visivel");
  });

  window.clearTimeout(tempoConfirmacao);
  tempoConfirmacao = window.setTimeout(function () {
    caixa.classList.remove("visivel");
  }, 5000);
}
