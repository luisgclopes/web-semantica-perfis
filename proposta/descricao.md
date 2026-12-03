# Proposta do Sistema e Decisões de Modelagem

## 1. Objetivo
Desenvolver um diretório web de perfis acadêmicos (docentes e discentes) integrado à Web Semântica e ao ecossistema de Linked Open Data (LOD), permitindo que os dados sejam consumidos tanto por humanos (via navegador) quanto por máquinas (via OWL/RDF e consultas SPARQL).

## 2. Público-alvo
- Estudantes interessados em conhecer linhas de pesquisa, disciplinas e projetos de docentes;
- Pesquisadores e colaboradores externos em busca de parcerias e produções científicas;
- Aplicações e agentes automatizados de coleta/integração de dados científicos abertos.

## 3. Tipos de perfil e informações selecionadas
- **Docentes:** nome, cargo, instituição, unidade acadêmica, departamento, e-mail, página pessoal, apresentação, formação acadêmica, áreas de atuação, disciplinas ministradas, projetos, grupos de pesquisa, publicações (com coautores) e redes acadêmicas.
- **Discentes:** nome, vínculo, instituição, unidade acadêmica, curso, ano de ingresso, período atual, e-mail, página pessoal, apresentação, formação, áreas de interesse, projetos/atividades, grupos de pesquisa, produções/trabalhos e redes acadêmicas.

**Justificativa:** Os campos atendem aos requisitos mínimos da atividade e refletem as entidades centrais para responder às seis perguntas de competência (vínculo institucional, lotação/curso, áreas de pesquisa, participação conjunta em projetos e coautoria em publicações).

## 4. Funcionalidades da aplicação
- Geração dinâmica do diretório (`index.html`) e das páginas individuais (`perfil.html?id=...`) a partir de uma fonte de dados estruturada (`site/dados/perfis.json`), eliminando páginas HTML estáticas duplicadas;
- Busca textual e filtros por tipo de perfil (docente/discente) e unidade acadêmica;
- Navegação clicável entre coautores de publicações;
- Exposição da URI do recurso, licença, data de atualização e links diretos para a ontologia (`ontologia.owl`) e os dados RDF (`dados.ttl`).

## 5. Decisões de modelagem
- Modelar **Unidade Acadêmica, Departamento, Curso, Área de Conhecimento, Projeto, Grupo de Pesquisa e Publicação** como recursos com URIs próprias (e não como strings soltas), viabilizando consultas relacionais em SPARQL;
- Criar uma superclasse `acad:PessoaAcademica` com subclasses disjuntas `acad:Docente` e `acad:Discente`, permitindo consultas unificadas por unidade (Pergunta 6) e restrições específicas por papel;
- Modelar coautores externos como instâncias de `foaf:Person` sem vínculo institucional (Pergunta 5);
- Usar dados inteiramente fictícios para preservar privacidade e direitos de terceiros.