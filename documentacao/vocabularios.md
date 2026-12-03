# Pesquisa de Ontologias, Vocabulários e Links Externos (LOD)

## 1. Vocabulários e ontologias avaliados

| Vocabulário / Ontologia | Prefixo | Avaliação e Decisão |
| :--- | :--- | :--- |
| **FOAF** (*Friend of a Friend*) | `foaf:` | **Reutilizado.** Padrão consolidado para pessoas (`foaf:Person`), projetos (`foaf:Project`), grupos (`foaf:Group`), nomes, e-mail (`foaf:mbox`) e interesses (`foaf:topic_interest`). |
| **W3C ORG** (*Organization Ontology*) | `org:` | **Reutilizado.** Recomendação oficial do W3C para estruturas organizacionais (`org:Organization`, `org:OrganizationalUnit`, `org:memberOf`, `org:unitOf`), ideal para modelar universidade, unidades e departamentos. |
| **Dublin Core Terms** | `dcterms:` | **Reutilizado.** Padrão para metadados descritivos e de publicação (`dcterms:title`, `dcterms:description`, `dcterms:creator`, `dcterms:license`, `dcterms:source`, `dcterms:modified`). |
| **SKOS** (*Simple Knowledge Organization System*) | `skos:` | **Reutilizado.** Usado para estruturar as áreas de pesquisa como conceitos controlados (`skos:Concept`, `skos:ConceptScheme`, `skos:prefLabel`) e alinhá-las a bases externas (`skos:exactMatch`, `skos:relatedMatch`). |
| **Schema.org** | `schema:` | **Alinhado.** Amplamente adotado na Web para interoperabilidade (`schema:CollegeOrUniversity`, `schema:Course`, `schema:ScholarlyArticle`). |
| **BIBO** (*Bibliographic Ontology*) | `bibo:` | **Alinhado.** Vocabulário bibliográfico alinhado à classe `acad:Publicacao` (`bibo:Document`). |
| **VoID** (*Vocabulary of Interlinked Datasets*) | `void:` | **Reutilizado.** Usado para descrever o conjunto de dados publicados (`void:Dataset`). |
| **VIVO Ontology** | `vivo:` | **Avaliado e não adotado integralmente.** Embora específico para o domínio acadêmico, o VIVO possui alta complexidade estrutural (baseado em BFO/IAO) desproporcional ao escopo desta aplicação. Optou-se por uma ontologia de aplicação enxuta (`acad:`) alinhada a padrões leves do W3C. |

## 2. Taxonomia / Vocabulário controlado
As áreas de atuação e interesse são modeladas como conceitos SKOS pertencentes ao esquema `res:esquema-areas` (`skos:ConceptScheme`). Isso evita duplicidade textual (ex.: "Dados Abertos" vs. "dados abertos") e facilita a consulta semântica e o mapeamento para bases externas.

## 3. Links externos (Linked Open Data) e justificativa
Os dados locais foram vinculados a mais de 3 recursos externos públicos em **Wikidata** e **DBpedia**:

1. `res:area-web-semantica` → `skos:exactMatch <https://www.wikidata.org/entity/Q54837>` e `rdfs:seeAlso <http://dbpedia.org/resource/Semantic_Web>`
2. `res:area-dados-abertos` → `skos:exactMatch <https://www.wikidata.org/entity/Q309901>` e `rdfs:seeAlso <http://dbpedia.org/resource/Open_data>`
3. `res:area-ia` → `skos:exactMatch <https://www.wikidata.org/entity/Q11660>` e `rdfs:seeAlso <http://dbpedia.org/resource/Artificial_intelligence>`
4. `res:area-ciencia-dados` → `skos:exactMatch <https://www.wikidata.org/entity/Q2374463>` e `rdfs:seeAlso <http://dbpedia.org/resource/Data_science>`
5. `res:curso-si` → `skos:relatedMatch <http://dbpedia.org/resource/Information_system>`

**Por que não utilizamos `owl:sameAs`?**
A propriedade `owl:sameAs` afirma identidade lógica absoluta entre dois indivíduos (o que funde todas as suas propriedades em um raciocinador). Como nossas áreas são conceitos de uma taxonomia acadêmica local e os cursos representam programas de uma instituição fictícia, o uso de `skos:exactMatch`, `skos:relatedMatch` e `rdfs:seeAlso` é semanticamente correto e evita inferências indevidas.