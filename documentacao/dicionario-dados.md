# Dicionário de Dados

| Entidade | Campo (JSON) | Propriedade RDF/OWL | Tipo | Obrigatório | Significado e Regras |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Pessoa | `id` | URI (`res:<id>`) | IRI | Sim | Identificador único do recurso na base. |
| Pessoa | `tipo` | `rdf:type` (`acad:Docente` / `acad:Discente`) | Classe OWL | Sim | Define o papel acadêmico (classes disjuntas). |
| Pessoa | `nome` | `foaf:name` | `xsd:string` | Sim | Nome completo exibido no perfil. |
| Pessoa | `cargo` | `acad:cargo` | `xsd:string` | Sim | Cargo docente ou vínculo discente. |
| Pessoa | `email` | `foaf:mbox` | IRI (`mailto:`) | Sim | Endereço de e-mail institucional fictício. |
| Pessoa | `paginaPessoal` | `foaf:homepage` | IRI | Não | URL da página pessoal do membro. |
| Pessoa | `unidadeId` | `acad:vinculadoAUnidade` | IRI (`acad:UnidadeAcademica`) | Sim | Unidade acadêmica à qual a pessoa pertence. |
| Docente | `departamentoId` | `acad:vinculadoAoDepartamento` | IRI (`acad:Departamento`) | Sim (Docente) | Departamento de lotação do docente. |
| Discente | `cursoId` | `acad:matriculadoNoCurso` | IRI (`acad:Curso`) | Sim (Discente) | Curso de graduação/pós em que o discente está matriculado. |
| Discente | `anoIngresso` | `acad:anoIngresso` | `xsd:gYear` | Não | Ano de entrada no curso (formato `YYYY`). |
| Discente | `periodoAtual` | `acad:periodoAtual` | `xsd:string` | Não | Período letivo atual do estudante. |
| Pessoa | `areasIds` | `acad:atuaNaArea` | IRI (`acad:AreaConhecimento`) | Sim | Lista de áreas de atuação/interesse (conceitos SKOS). |
| Docente | `disciplinas` | `acad:ministraDisciplina` | IRI (`acad:Disciplina`) | Não | Disciplinas lecionadas pelo docente. |
| Pessoa | `projetosParticipacao` | `acad:participaDeProjeto` | IRI (`acad:ProjetoPesquisa`) | Não | Projetos de pesquisa ou atividades acadêmicas compartilhadas. |
| Pessoa | `gruposParticipacao` | `acad:participaDeGrupo` | IRI (`acad:GrupoPesquisa`) | Não | Grupos de pesquisa vinculados. |
| Pessoa | `formacao` | `acad:possuiFormacao` | IRI (`acad:FormacaoAcademica`) | Sim | Titulações e formações acadêmicas. |
| Publicação | `titulo` | `dcterms:title` | `xsd:string` | Sim | Título da produção acadêmica. |
| Publicação | `ano` | `acad:anoPublicacao` | `xsd:gYear` | Sim | Ano de publicação. |
| Publicação | `tipo` | `acad:tipoPublicacao` | `xsd:string` | Sim | Categoria (artigo, resumo, trabalho acadêmico). |
| Publicação | `autores` | `acad:temAutor` | IRI (`foaf:Person`) | Sim | Relaciona a publicação aos seus autores e coautores. |
| Dataset | `fonte`, `licenca`, `dataAtualizacao` | `dcterms:source`, `dcterms:license`, `dcterms:modified` | Literal / IRI / `xsd:date` | Sim | Metadados de proveniência e licenciamento (CC BY 4.0). |