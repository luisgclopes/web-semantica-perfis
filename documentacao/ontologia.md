# Documentação da Ontologia de Aplicação (`acad:`)

## 1. Diagrama Conceitual e de Classes

```mermaid
classDiagram
    class PessoaAcademica["acad:PessoaAcademica (foaf:Person)"]
    class Docente["acad:Docente"]
    class Discente["acad:Discente"]
    class Instituicao["acad:Instituicao (org:Organization)"]
    class UnidadeAcademica["acad:UnidadeAcademica (org:OrganizationalUnit)"]
    class Departamento["acad:Departamento (org:OrganizationalUnit)"]
    class Curso["acad:Curso (schema:Course)"]
    class Disciplina["acad:Disciplina (schema:Course)"]
    class AreaConhecimento["acad:AreaConhecimento (skos:Concept)"]
    class ProjetoPesquisa["acad:ProjetoPesquisa (foaf:Project)"]
    class GrupoPesquisa["acad:GrupoPesquisa (foaf:Group)"]
    class Publicacao["acad:Publicacao (bibo:Document)"]
    class FormacaoAcademica["acad:FormacaoAcademica"]

    PessoaAcademica <|-- Docente
    PessoaAcademica <|-- Discente

    PessoaAcademica --> Instituicao : vinculadoAInstituicao
    PessoaAcademica --> UnidadeAcademica : vinculadoAUnidade
    Docente --> Departamento : vinculadoAoDepartamento
    Discente --> Curso : matriculadoNoCurso
    Departamento --> UnidadeAcademica : pertenceAUnidade
    Curso --> UnidadeAcademica : pertenceAUnidade

    PessoaAcademica --> AreaConhecimento : atuaNaArea
    Docente --> Disciplina : ministraDisciplina
    PessoaAcademica --> ProjetoPesquisa : participaDeProjeto
    PessoaAcademica --> GrupoPesquisa : participaDeGrupo
    PessoaAcademica --> FormacaoAcademica : possuiFormacao
    Publicacao --> PessoaAcademica : temAutor