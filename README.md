# Perfis Acadêmicos com Web Semântica e Linked Open Data (UFRRJ)

Aplicação web e ecossistema de dados semânticos (**OWL / RDF / SPARQL**) para modelagem, publicação e consulta de perfis acadêmicos de docentes e discentes integrados à Web Semântica e a Linked Open Data (LOD).

**Instituição:** Universidade Federal Rural do Rio de Janeiro (UFRRJ) — Instituto de Ciências Exatas (ICE) — Departamento de Computação  
**Curso:** Bacharelado em Sistemas de Informação

## Integrantes
- **Luis Gustavo da Costa Lopes** — Matrícula: `20220008827`
- **Matheus Pereira de Oliveira** — Matrícula: `20190038471`

## Endereços Públicos
- **Repositório GitHub:** https://github.com/luisgclopes/web-semantica-perfis
- **Site (Diretório de Perfis):** https://luisgclopes.github.io/web-semantica-perfis/
- **Dados Estruturados (JSON):** https://luisgclopes.github.io/web-semantica-perfis/site/dados/perfis.json
- **Ontologia (Turtle):** https://luisgclopes.github.io/web-semantica-perfis/ontologia/ontologia.ttl
- **Ontologia (OWL/XML):** https://luisgclopes.github.io/web-semantica-perfis/ontologia/ontologia.owl
- **Dados RDF (Turtle):** https://luisgclopes.github.io/web-semantica-perfis/ontologia/dados.ttl

## Estrutura do Repositório
- `index.html` — Redirecionamento automático da raiz do GitHub Pages para `site/`.
- `site/` — Aplicação web dinâmica (`index.html`, `perfil.html`, `estilos.css`, `foto-exemplo.svg`, `js/`, `dados/perfis.json`).
- `ontologia/` — Ontologia de aplicação (`ontologia.ttl` e `ontologia.owl`, 191 triplas) e dados RDF publicados (`dados.ttl`, totalizando 424 triplas com a ontologia).
- `consultas/` — Seis consultas SPARQL (`consulta01.rq` a `consulta06.rq`), script de validação e execução (`executar_consultas.py`) e evidências em `consultas/resultados/` (`.csv` e `resultados.md`).
- `proposta/` — Descrição do sistema, requisitos, justificativa dos campos e decisões de modelagem (`descricao.md`).
- `documentacao/` — Dicionário de dados (`dicionario-dados.md`), pesquisa de vocabulários/LOD (`vocabularios.md`) e documentação da ontologia com diagrama e explicação das consultas (`ontologia.md`).

## Como Reproduzir Localmente

### 1. Executar a aplicação web
Na raiz do repositório, inicie um servidor HTTP local:

    python3 -m http.server 8000

Acesse no navegador: `http://localhost:8000/` (redireciona automaticamente para `http://localhost:8000/site/`).

### 2. Validar a ontologia e executar as 6 consultas SPARQL
Instale a biblioteca `rdflib` (no Ubuntu/Debian: `sudo apt install -y python3-rdflib`, ou via `pip install rdflib`) e execute na raiz do repositório:

    python3 consultas/executar_consultas.py

O script valida sintaticamente `ontologia/ontologia.ttl`, gera `ontologia/ontologia.owl` (RDF/XML), carrega o grafo completo com `ontologia/dados.ttl`, executa as 6 consultas SPARQL e salva as evidências em `consultas/resultados/`.

## Proveniência, Links Externos e Licença
- **Fonte dos dados:** Dados inteiramente fictícios baseados nos modelos HTML/CSS fornecidos na disciplina de Web Semântica e Linked Open Data (UFRRJ). Nenhum dado pessoal sensível ou privado de terceiros foi publicado.
- **Integração LOD:** Os recursos de áreas de conhecimento e cursos são vinculados a recursos externos no **Wikidata** e na **DBpedia** por meio de `skos:exactMatch`, `skos:relatedMatch` e `rdfs:seeAlso` (sem uso indevido de `owl:sameAs`).
- **Licença de reutilização:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
- **Última atualização:** 2026-11-02.

## Declaração de Uso de Ferramentas de Inteligência Artificial
- **Ferramenta e finalidade:** Foi utilizado o modelo de linguagem **Gemini** de forma auxiliar para tirar dúvidas de sintaxe (Turtle/OWL e SPARQL), acelerar a escrita da lógica de renderização em JavaScript e apoiar a revisão textual da documentação.
- **Síntese dos pedidos:** Consultas pontuais sobre estruturação dinâmica de páginas a partir de JSON, boas práticas de reutilização de vocabulários (FOAF, W3C ORG, SKOS, Dublin Core, Schema.org e BIBO), ajustes em consultas SPARQL e automação da execução local com `rdflib`.
- **Partes com apoio de IA:** Auxílio na implementação da lógica JavaScript (`site/js/`), revisão da serialização Turtle (`ontologia/`), apoio no script de testes (`consultas/executar_consultas.py`) e revisão da documentação em Markdown.
- **Verificação e validação:** Todos os artefatos foram revisados, adaptados e testados pelo grupo em ambiente local e no GitHub Pages — incluindo validação sintática do grafo completo via `rdflib` (424 triplas), conferência dos resultados das seis consultas SPARQL frente aos perfis publicados e checagem manual das URIs e links externos.