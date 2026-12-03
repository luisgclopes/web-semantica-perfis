function criarElemento(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function criarCard(titulo) {
  const section = criarElemento("section", "card");
  section.appendChild(criarElemento("h2", null, titulo));
  return section;
}

async function carregarPerfil() {
  const main = document.getElementById("conteudo-perfil");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  try {
    const resp = await fetch("dados/perfis.json");
    if (!resp.ok) throw new Error("Não foi possível carregar dados/perfis.json");
    const dados = await resp.json();

    document.getElementById("site-title").textContent = dados.metadados.tituloSite;
    document.getElementById("site-subtitle").textContent = dados.metadados.subtituloSite;
    document.getElementById("nav-rdf").href = dados.metadados.dadosRdfUrl;

    const pessoa = dados.pessoas.find((p) => p.id === id) || (!id ? dados.pessoas[0] : null);
    if (!pessoa) {
      main.innerHTML = `<div class="card"><h2>Perfil não encontrado</h2><p>O identificador solicitado não existe na base de dados.</p><p><a href="index.html">Voltar ao diretório de perfis</a></p></div>`;
      return;
    }

    const isDocente = pessoa.tipo === "docente";
    const unidade = dados.unidades[pessoa.unidadeId];
    const departamento = pessoa.departamentoId ? dados.departamentos[pessoa.departamentoId] : null;
    const curso = pessoa.cursoId ? dados.cursos[pessoa.cursoId] : null;
    const uriRecurso = `${dados.metadados.baseUri}${pessoa.id}`;

    document.title = `${pessoa.nome} | ${dados.metadados.tituloSite}`;
    main.innerHTML = "";

    // Link de retorno
    const voltar = criarElemento("a", "back-link", "← Voltar para o diretório de perfis");
    voltar.href = "index.html";
    main.appendChild(voltar);

    // Cabeçalho do perfil (segue exatamente docente.html / discente.html)
    const heading = criarElemento("section", "profile-heading");
    heading.setAttribute("aria-labelledby", "nome");

    const foto = criarElemento("img", "profile-photo");
    foto.src = pessoa.foto;
    foto.alt = `Avatar de ${pessoa.nome}`;
    heading.appendChild(foto);

    const headInfo = document.createElement("div");
    headInfo.appendChild(criarElemento("p", "eyebrow", `Perfil de ${pessoa.tipo}`));
    const h1 = criarElemento("h1", null, pessoa.nome);
    h1.id = "nome";
    headInfo.appendChild(h1);
    headInfo.appendChild(criarElemento("p", "role", pessoa.cargo));

    const quickText = isDocente
      ? `${departamento?.nome || ""} · ${unidade?.nome || ""}`
      : `${unidade?.nome || ""} · Ingresso: ${pessoa.anoIngresso || "—"}`;
    headInfo.appendChild(criarElemento("p", "quick-info", quickText));
    heading.appendChild(headInfo);
    main.appendChild(heading);

    // Layout 2 colunas
    const layout = criarElemento("div", "layout");
    const colPrincipal = document.createElement("div");
    const aside = document.createElement("aside");

    // 1. Apresentação
    const cardApres = criarCard("Apresentação");
    cardApres.appendChild(criarElemento("p", null, pessoa.apresentacao));
    colPrincipal.appendChild(cardApres);

    // 2. Formação acadêmica
    const cardFormacao = criarCard("Formação acadêmica");
    const ulForm = criarElemento("ul", "clean-list");
    pessoa.formacao.forEach((f) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${f.titulo}</strong> — ${f.instituicao} (${f.ano}).`;
      ulForm.appendChild(li);
    });
    cardFormacao.appendChild(ulForm);
    colPrincipal.appendChild(cardFormacao);

    // 3. Áreas de atuação / interesse
    const cardAreas = criarCard(isDocente ? "Áreas de atuação e interesses" : "Áreas de interesse");
    const ulAreas = criarElemento("ul", "tag-list");
    pessoa.areasIds.forEach((areaId) => {
      const area = dados.areas[areaId];
      if (area) ulAreas.appendChild(criarElemento("li", null, area.nome));
    });
    cardAreas.appendChild(ulAreas);
    colPrincipal.appendChild(cardAreas);

    // 4. Disciplinas (para docentes)
    if (pessoa.disciplinas && pessoa.disciplinas.length > 0) {
      const cardDisc = criarCard("Disciplinas");
      const ulDisc = criarElemento("ul", "clean-list");
      pessoa.disciplinas.forEach((d) => ulDisc.appendChild(criarElemento("li", null, d)));
      cardDisc.appendChild(ulDisc);
      colPrincipal.appendChild(cardDisc);
    }

    // 5. Projetos e grupos de pesquisa / atividades
    const cardProj = criarCard(isDocente ? "Projetos e grupos de pesquisa" : "Projetos e atividades");
    const ulProj = criarElemento("ul", "clean-list");

    pessoa.projetosParticipacao.forEach((item) => {
      const proj = dados.projetos[item.projetoId];
      if (!proj) return;
      const li = document.createElement("li");
      li.innerHTML = `<strong>${proj.nome}</strong> (${item.papel}) — ${proj.descricao}`;
      ulProj.appendChild(li);
    });

    pessoa.gruposParticipacao.forEach((item) => {
      const gp = dados.gruposPesquisa[item.grupoId];
      if (!gp) return;
      const li = document.createElement("li");
      li.innerHTML = `<strong>${gp.nome}</strong> (${item.papel}) — ${gp.descricao}`;
      ulProj.appendChild(li);
    });

    cardProj.appendChild(ulProj);
    colPrincipal.appendChild(cardProj);

    // 6. Publicações / Produções (com links clicáveis para coautores do diretório)
    const cardPub = criarCard(isDocente ? "Publicações selecionadas" : "Produções e trabalhos");
    const listaPub = criarElemento(isDocente ? "ol" : "ul", "clean-list");

    pessoa.publicacoesIds.forEach((pubId) => {
      const pub = dados.publicacoes[pubId];
      if (!pub) return;
      const li = document.createElement("li");
      li.appendChild(document.createTextNode(pub.referencia));

      if (pub.autores && pub.autores.length > 1) {
        const spanCo = criarElemento("span", "coauthors");
        spanCo.appendChild(document.createTextNode("Autores: "));
        pub.autores.forEach((autor, idx) => {
          if (idx > 0) spanCo.appendChild(document.createTextNode(", "));
          if (autor.pessoaId && autor.pessoaId !== pessoa.id) {
            const a = document.createElement("a");
            a.href = `perfil.html?id=${encodeURIComponent(autor.pessoaId)}`;
            a.textContent = autor.nome;
            spanCo.appendChild(a);
          } else {
            spanCo.appendChild(document.createTextNode(autor.nome));
          }
        });
        li.appendChild(spanCo);
      }
      listaPub.appendChild(li);
    });

    cardPub.appendChild(listaPub);
    colPrincipal.appendChild(cardPub);

    // --- COLUNA LATERAL (ASIDE) ---

    // Vínculo institucional
    const cardVinc = criarCard("Vínculo institucional");
    const dl = criarElemento("dl", "contact-list");
    const camposVinculo = [
      ["Instituição", dados.instituicao.nome],
      ["Unidade", unidade?.nome || "—"],
      ["Departamento/Curso", isDocente ? (departamento?.nome || "—") : (curso?.nome || "—")],
      ["E-mail", pessoa.email, `mailto:${pessoa.email}`]
    ];

    camposVinculo.forEach(([rotulo, valor, href]) => {
      const div = document.createElement("div");
      div.appendChild(criarElemento("dt", null, rotulo));
      const dd = document.createElement("dd");
      if (href) {
        const a = criarElemento("a", null, valor);
        a.href = href;
        dd.appendChild(a);
      } else {
        dd.textContent = valor;
      }
      div.appendChild(dd);
      dl.appendChild(div);
    });
    cardVinc.appendChild(dl);
    aside.appendChild(cardVinc);

    // Página pessoal
    if (pessoa.paginaPessoal) {
      const cardPag = criarCard("Página pessoal");
      const pLink = document.createElement("p");
      const a = criarElemento("a", null, "Acesse minha página pessoal");
      a.href = pessoa.paginaPessoal;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      pLink.appendChild(a);
      cardPag.appendChild(pLink);
      cardPag.appendChild(criarElemento("p", "note", "Link ilustrativo de perfil demonstrativo."));
      aside.appendChild(cardPag);
    }

    // Redes e perfis acadêmicos
    if (pessoa.redes && pessoa.redes.length > 0) {
      const cardRedes = criarCard("Redes e perfis acadêmicos");
      const ulRedes = criarElemento("ul", "social-links");
      pessoa.redes.forEach((r) => {
        const li = document.createElement("li");
        const a = criarElemento("a", null, r.nome);
        a.href = r.url;
        a.rel = "me noopener noreferrer";
        a.target = "_blank";
        li.appendChild(a);
        ulRedes.appendChild(li);
      });
      cardRedes.appendChild(ulRedes);
      cardRedes.appendChild(criarElemento("p", "note", "Links ilustrativos — dados fictícios."));
      aside.appendChild(cardRedes);
    }

    // Metadados Semânticos / LOD (correspondência direta com o RDF)
    const cardLod = criarCard("Dados Semânticos (LOD)");
    cardLod.appendChild(criarElemento("p", "note", "URI do recurso:"));
    cardLod.appendChild(criarElemento("div", "uri-box", uriRecurso));
    const pLinksLod = document.createElement("p");
    pLinksLod.innerHTML = `<a href="${dados.metadados.dadosRdfUrl}">Baixar RDF (Turtle)</a> · <a href="${dados.metadados.ontologiaUrl}">Ontologia (OWL)</a>`;
    cardLod.appendChild(pLinksLod);
    cardLod.appendChild(criarElemento("p", "note", `Licença: ${dados.metadados.licenca} · Atualizado em ${dados.metadados.dataAtualizacao}`));
    aside.appendChild(cardLod);

    layout.appendChild(colPrincipal);
    layout.appendChild(aside);
    main.appendChild(layout);
  } catch (erro) {
    main.innerHTML = `<div class="card"><p>Erro ao carregar perfil: ${erro.message}</p></div>`;
  }
}

carregarPerfil();