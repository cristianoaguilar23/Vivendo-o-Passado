#!/usr/bin/env python3
"""Enrich a small, source-cited batch of TV Manchete nostalgia records.
Historical sources do not imply playback rights or current availability.
"""
import json
from datetime import date
from pathlib import Path

P = Path(__file__).resolve().parents[1] / "web" / "catalog-seed.json"
obj = json.loads(P.read_text(encoding="utf-8"))
records = obj["catalog_seed"]
verified = "2026-11-28"
refs = {
    "jaspion-changeman": "https://www.crunchyroll.com/pt-br/news/features/2014/7/14/os-verdadeiros-pais-da-febre-japonesa-no-brasil",
    "tokusatsu-chronology": "https://serializando.com.br/listas/tokusatsu-anos-90",
    "jiban-jiraiya": "https://www.jbox.com.br/2023/12/23/jaspion-jiraiya-e-jiban-estao-dublados-no-mercado-play/",
    "historical-overview": "https://arara.me/o-status-do-tokusatsu-no-mundo-moderno/",
}
patches = {
    "O Fantástico Jaspion": (refs["jaspion-changeman"], "Produção japonesa de 1985; estreou na TV Manchete no Brasil em 1988. Referência histórica anexada; streaming, áudio e direitos não verificados."),
    "Esquadrão Relâmpago Changeman": (refs["jaspion-changeman"], "Produção japonesa de 1985; estreia brasileira na Manchete em 1988. Referência histórica anexada; streaming, áudio e direitos não verificados."),
    "Esquadrão Fênix Flashman": (refs["tokusatsu-chronology"], "Produção japonesa de 1986; estreia brasileira na Manchete em 1989, conforme cronologia pesquisada. Streaming, áudio e direitos não verificados."),
    "Jiraiya: O Incrível Ninja": (refs["jiban-jiraiya"], "Produção japonesa de 1988; estreia brasileira na Manchete em 1989. Referência histórica anexada; streaming, áudio e direitos não verificados."),
    "Esquadrão Especial Winspector": (refs["tokusatsu-chronology"], "Produção japonesa de 1990; exibida na Manchete a partir de 1994, conforme cronologia pesquisada. Streaming, áudio e direitos não verificados."),
    "Solbrain": (refs["historical-overview"], "Produção japonesa de 1991; exibida no Brasil pela Manchete em 1995. Referência histórica anexada; streaming, áudio e direitos não verificados."),
    "Cybercop": (refs["historical-overview"], "Série japonesa exibida na Manchete no início dos anos 1990; fonte consultada indica 1990. Streaming, áudio e direitos não verificados."),
    "Defensores da Luz Maskman": (refs["historical-overview"], "Série japonesa de 1987; exibida pela Manchete no Brasil em 1991. Referência histórica anexada; streaming, áudio e direitos não verificados."),
    "Kamen Rider Black RX": (refs["tokusatsu-chronology"], "Série japonesa de 1988; estreia brasileira na Manchete em 1995. Referência histórica anexada; streaming, áudio e direitos não verificados."),
}
updated = 0
for rec in records:
    if rec.get("title") in patches:
        url, note = patches[rec["title"]]
        rec["source_url"] = url
        rec["verified_at"] = verified
        rec["notes"] = note
        updated += 1

new_items = [
    {
      "id": "serie-1989-jiban-policial-de-aco", "title": "Jiban: O Policial de Aço", "year": 1989,
      "type": "série", "genres": ["tokusatsu", "ação", "ficção científica"], "decade": "1980s",
      "audio_preference": "pt-BR", "subtitle_preference": "pt-BR", "availability": "discovery_only", "playable": False,
      "source_url": refs["jiban-jiraiya"], "verified_at": verified,
      "notes": "Produção japonesa de 1989; estreia brasileira na Manchete em 1990. Cadastro para descoberta; streaming, direitos, áudio e legendas não verificados."
    },
    {
      "id": "serie-1986-spielvan", "title": "Spielvan", "year": 1986,
      "type": "série", "genres": ["tokusatsu", "ação", "ficção científica"], "decade": "1980s",
      "audio_preference": "pt-BR", "subtitle_preference": "pt-BR", "availability": "discovery_only", "playable": False,
      "source_url": refs["historical-overview"], "verified_at": verified,
      "notes": "Produção japonesa de 1986; exibida no Brasil pela Manchete em 1991. Cadastro para descoberta; streaming, direitos, áudio e legendas não verificados."
    },
    {
      "id": "serie-1987-black-kamen-rider", "title": "Black Kamen Rider", "year": 1987,
      "type": "série", "genres": ["tokusatsu", "ação", "ficção científica"], "decade": "1980s",
      "audio_preference": "pt-BR", "subtitle_preference": "pt-BR", "availability": "discovery_only", "playable": False,
      "source_url": refs["tokusatsu-chronology"], "verified_at": verified,
      "notes": "Produção japonesa de 1987; exibida pela Manchete no Brasil a partir de 1991. Cadastro para descoberta; streaming, direitos, áudio e legendas não verificados."
    }
]
existing_ids = {r.get("id") for r in records if r.get("id")}
existing_titles = {r["title"].casefold() for r in records}
added = 0
for item in new_items:
    if item["id"] not in existing_ids and item["title"].casefold() not in existing_titles:
        records.append(item); added += 1
obj["catalog_seed_count"] = len(records)
P.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"updated={updated}; added={added}; total={len(records)}")
