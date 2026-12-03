import csv
from pathlib import Path
from rdflib import Graph

BASE_DIR = Path(__file__).resolve().parent.parent
ONTOLOGIA_TTL = BASE_DIR / "ontologia" / "ontologia.ttl"
ONTOLOGIA_OWL = BASE_DIR / "ontologia" / "ontologia.owl"
DADOS_TTL = BASE_DIR / "ontologia" / "dados.ttl"
CONSULTAS_DIR = BASE_DIR / "consultas"
RESULTADOS_DIR = CONSULTAS_DIR / "resultados"


def imprimir_tabela(colunas, linhas):
    if not linhas:
        print("  (Nenhum resultado encontrado)")
        return
    larguras = [len(c) for c in colunas]
    for linha in linhas:
        for i, val in enumerate(linha):
            larguras[i] = max(larguras[i], len(val))

    sep = "+-" + "-+-".join("-" * w for w in larguras) + "-+"
    cab = "| " + " | ".join(colunas[i].ljust(larguras[i]) for i in range(len(colunas))) + " |"
    print(sep)
    print(cab)
    print(sep)
    for linha in linhas:
        print("| " + " | ".join(linha[i].ljust(larguras[i]) for i in range(len(colunas))) + " |")
    print(sep)


def main():
    RESULTADOS_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Carrega a ontologia e exporta automaticamente para OWL (RDF/XML)
    g_ont = Graph()
    g_ont.parse(ONTOLOGIA_TTL, format="turtle")
    g_ont.serialize(destination=ONTOLOGIA_OWL, format="xml")
    print(f"[OK] Ontologia validada ({len(g_ont)} triplas) e exportada para: {ONTOLOGIA_OWL.name}")

    # 2. Carrega os dados RDF junto com a ontologia no mesmo grafo
    g = Graph()
    g.parse(ONTOLOGIA_TTL, format="turtle")
    g.parse(DADOS_TTL, format="turtle")
    print(f"[OK] Grafo completo carregado ({len(g)} triplas no total).\n")

    # 3. Executa todas as consultas .rq em ordem
    arquivos_rq = sorted(CONSULTAS_DIR.glob("consulta*.rq"))
    resumo_md = ["# Resultados das Consultas SPARQL\n"]

    for arq in arquivos_rq:
        sparql = arq.read_text(encoding="utf-8")
        resultado = g.query(sparql)

        colunas = [str(v) for v in resultado.vars]
        linhas = [[str(cel) if cel is not None else "—" for cel in row] for row in resultado]

        print("=" * 80)
        print(f"EXECUTANDO: {arq.name}")
        print("=" * 80)
        imprimir_tabela(colunas, linhas)
        print()

        # Salva CSV individual
        csv_path = RESULTADOS_DIR / f"{arq.stem}.csv"
        with csv_path.open("w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow(colunas)
            writer.writerows(linhas)

        # Acumula no Markdown de resultados
        resumo_md.append(f"## {arq.name}\n")
        resumo_md.append("| " + " | ".join(colunas) + " |")
        resumo_md.append("| " + " | ".join(["---"] * len(colunas)) + " |")
        for l in linhas:
            resumo_md.append("| " + " | ".join(l) + " |")
        resumo_md.append("")

    md_path = RESULTADOS_DIR / "resultados.md"
    md_path.write_text("\n".join(resumo_md), encoding="utf-8")
    print(f"[OK] Evidências salvas em: {RESULTADOS_DIR}")


if __name__ == "__main__":
    main()