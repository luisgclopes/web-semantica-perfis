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
```bash
python3 -m http.server 8000