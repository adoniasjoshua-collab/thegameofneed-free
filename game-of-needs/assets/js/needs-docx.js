(() => {
  const safeText = (el) => (el ? el.textContent.trim() : "");

  const extractSection = (container, keyword) => {
    if (!container) return "";
    const match = Array.from(container.querySelectorAll("h4")).find((h4) =>
      h4.textContent.toLowerCase().includes(keyword)
    );
    if (match && match.nextElementSibling) {
      return match.nextElementSibling.textContent.trim();
    }
    return "";
  };

  const extractActions = (container) => {
    if (!container) return [];
    const list = container.querySelector("ul");
    if (!list) return [];
    return Array.from(list.querySelectorAll("li")).map((li) => li.textContent.trim());
  };

  function collectPageData() {
    const nameEl = document.getElementById("user-name");
    const cityEl = document.getElementById("user-city");
    const areaEl = document.getElementById("selected-area");

    const userRecognition = safeText(document.getElementById("user-recognition"));
    const areaEvaluated = safeText(document.getElementById("area-evaluated"));

    let name = safeText(nameEl);
    if (!name && userRecognition) {
      const m = userRecognition.match(/por:\s*(.+)$/i);
      if (m) name = m[1].trim();
    }

    let city = safeText(cityEl);
    if (!city) {
      try {
        const stored = JSON.parse(localStorage.getItem("currentUser")) || {};
        city = stored.city || "";
      } catch (e) {
        city = "";
      }
    }

    const area =
      safeText(areaEl) || areaEvaluated.replace(/^\s*\D*:\s*/i, "").trim() || "Nao informado";

    const needs = Array.from(document.querySelectorAll(".need-card")).map((card) => {
      const title = safeText(card.querySelector("h3"));
      const score = safeText(card.querySelector(".score")) || "-";
      const content =
        card.querySelector(".need-card-content") || card.querySelector(".summary-placeholder");

      const diag = extractSection(content, "diagnostico");
      const vidaReal = extractSection(content, "vida real");
      const risco = extractSection(content, "risco");
      const acoes = extractActions(content);
      const fechamento = extractSection(content, "perspectiva") || risco;

      return { title, score, diag, vidaReal, risco, acoes, fechamento };
    });

    const resumo = `Relatorio gerado em ${new Date().toLocaleDateString(
      "pt-BR"
    )} para ${name || "Nao informado"} (${city || "Nao informado"}) na area: ${area}.`;

    return {
      name: name || "Nao informado",
      city: city || "Nao informado",
      area,
      needs,
      resumo,
    };
  }

  function buildHtml(data) {
    const needsHtml = data.needs
      .map((need) => {
        const lista = need.acoes.map((a) => `<li>${a}</li>`).join("");
        return `
          <h2>${need.title} - Nota ${need.score}</h2>
          <p><strong>Diagnóstico:</strong> ${need.diag || "Não disponível."}</p>
          <p><strong>Vida real:</strong> ${need.vidaReal || "Não disponível."}</p>
          <p><strong>Risco se nada mudar:</strong> ${need.risco || "Não disponível."}</p>
          ${lista ? `<p><strong>Ações práticas:</strong></p><ul>${lista}</ul>` : ""}
          ${need.fechamento ? `<p><strong>Ponto de atenção:</strong> ${need.fechamento}</p>` : ""}
          <hr/>
        `;
      })
      .join("");

    const notas = data.needs
      .map((n) => `<tr><td>${n.title}</td><td>${n.score}</td></tr>`)
      .join("");

    return `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="utf-8">
          <title>Avaliacao Avancada - As 6 Necessidades Humanas</title>
          <style>
            body { font-family: Calibri, Arial, sans-serif; line-height: 1.4; }
            h1 { text-align: center; font-size: 22pt; }
            h2 { font-size: 14pt; margin-top: 18pt; }
            h3 { font-size: 12pt; margin-top: 12pt; }
            table { width: 100%; border-collapse: collapse; margin: 12pt 0; }
            td, th { border: 1px solid #ccc; padding: 6pt; }
          </style>
        </head>
        <body>
          <h1>Avaliacao Avancada - As 6 Necessidades Humanas</h1>
          <h3 style="text-align:center; color:#555;">
            Relatorio de ${data.name} - ${data.city} - Area Avaliada: ${data.area}
          </h3>
          <p><strong>Resumo Geral:</strong> ${data.resumo}</p>
          <p><strong>Grafico:</strong> Grafico Radar disponivel na versao PDF/HTML.</p>
          <h3>Tabela de Notas</h3>
          <table>
            <tr><th>Necessidade</th><th>Nota</th></tr>
            ${notas}
          </table>
          ${needsHtml}
          <h3>Conclusao</h3>
          <p>Relatório editável. Ajuste, complemente e compartilhe conforme necessitar.</p>
        </body>
      </html>
    `;
  }

  async function gerarDocx() {
    try {
      const data = collectPageData();
      const html = buildHtml(data);
      const blob = new Blob([html], {
        type: "application/msword",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "avaliacao-avancada-6-necessidades.docx";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Erro ao gerar DOCX:", err);
      alert("Erro ao gerar o arquivo Word. Verifique o console do navegador para detalhes.");
    }
  }

  const btn = document.getElementById("download-docx-btn");
  if (btn) {
    btn.addEventListener("click", gerarDocx);
  }
})();
