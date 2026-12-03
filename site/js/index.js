async function iniciarDiretorio() {
  const container = document.getElementById("lista-perfis");
  const inputBusca = document.getElementById("filtro-busca");
  const selectTipo = document.getElementById("filtro-tipo");
  const selectUnidade = document.getElementById("filtro-unidade");

  try {
    const resp = await fetch("dados/perfis.json");
    if (!resp.ok) throw new Error("Não foi possível carregar dados/perfis.json");
    const dados = await resp.json();

    // Preenche metadados gerais
    document.getElementById("site-title").textContent = dados.metadados.tituloSite;
    document.getElementById("site-subtitle").textContent = dados.metadados.subtituloSite;
    document.getElementById("nav-rdf").href = dados.metadados.dadosRdfUrl;
    document.getElementById("nav-owl").href = dados.metadados.ontologiaUrl;
    document.getElementById("meta-fonte").textContent = `Fonte: ${dados.metadados.fonte}`;
    document.getElementById("meta-licenca").innerHTML =
      `Licença: <a href="${dados.metadados.licencaUrl}" target="_blank" rel="noopener noreferrer">${dados.metadados.licenca}</a> · Última atualização: ${dados.metadados.dataAtualizacao}`;

    // Preenche filtro de unidades
    Object.values(dados.unidades).forEach((unid) => {
      const opt = document.createElement("option");
      opt.value = unid.id;
      opt.textContent = `${unid.nome} (${unid.sigla})`;
      selectUnidade.appendChild(opt);
    });

    function renderizarLista() {
      const termo = inputBusca.value.trim().toLowerCase();
      const tipo = selectTipo.value;
      const unidade = selectUnidade.value;

      const filtrados = dados.pessoas.filter((p) => {
        if (tipo !== "todos" && p.tipo !== tipo) return false;
        if (unidade !== "todas" && p.unidadeId !== unidade) return false;

        if (termo) {
          const nomesAreas = p.areasIds.map((id) => dados.areas[id]?.nome || "").join(" ");
          const textoAlvo = `${p.nome} ${p.cargo} ${nomesAreas}`.toLowerCase();
          if (!textoAlvo.includes(termo)) return false;
        }
        return true;
      });

      container.innerHTML = "";

      if (filtrados.length === 0) {
        const aviso = document.createElement("p");
        aviso.className = "note";
        aviso.textContent = "Nenhum perfil encontrado com os filtros selecionados.";
        container.appendChild(aviso);
        return;
      }

      filtrados.forEach((p) => {
        const unid = dados.unidades[p.unidadeId];
        const subVinculo = p.tipo === "docente"
          ? dados.departamentos[p.departamentoId]?.nome
          : `Curso de ${dados.cursos[p.cursoId]?.nome}`;

        const card = document.createElement("article");
        card.className = "card profile-card";

        const top = document.createElement("div");
        top.innerHTML = `
          <div class="profile-card-top">
            <img class="profile-thumb" src="${p.foto}" alt="Avatar de ${p.nome}">
            <div>
              <p class="eyebrow">Perfil de ${p.tipo}</p>
              <h3>${p.nome}</h3>
              <p class="meta">${p.cargo}</p>
            </div>
          </div>
          <p class="meta">${subVinculo || ""} · ${unid ? unid.nome : ""}</p>
        `;

        const ulTags = document.createElement("ul");
        ulTags.className = "tag-list";
        p.areasIds.forEach((areaId) => {
          const li = document.createElement("li");
          li.textContent = dados.areas[areaId]?.nome || areaId;
          ulTags.appendChild(li);
        });
        top.appendChild(ulTags);

        const bottom = document.createElement("div");
        const link = document.createElement("a");
        link.className = "btn-link";
        link.href = `perfil.html?id=${encodeURIComponent(p.id)}`;
        link.textContent = "Ver perfil completo";
        bottom.appendChild(link);

        card.appendChild(top);
        card.appendChild(bottom);
        container.appendChild(card);
      });
    }

    inputBusca.addEventListener("input", renderizarLista);
    selectTipo.addEventListener("change", renderizarLista);
    selectUnidade.addEventListener("change", renderizarLista);

    renderizarLista();
  } catch (erro) {
    container.innerHTML = `<div class="card"><p>Erro ao carregar o diretório: ${erro.message}</p><p class="note">Se estiver testando localmente, abra o projeto via servidor local (ex.: <code>python3 -m http.server</code> ou Live Server do VS Code).</p></div>`;
  }
}

iniciarDiretorio();