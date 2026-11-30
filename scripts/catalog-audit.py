#!/usr/bin/env python3
"""Audit catalog seed structure and write a Markdown report without auto-editing records."""
import json, collections, re, unicodedata, pathlib, sys
base=pathlib.Path(__file__).resolve().parents[1]
seed=base/"web"/"catalog-seed.json"
data=json.loads(seed.read_text(encoding="utf-8"))
entries=data["catalog_seed"]
def norm(s):
 s="".join(c for c in unicodedata.normalize("NFKD",str(s).casefold()) if not unicodedata.combining(c))
 return re.sub(r"[^a-z0-9]+"," ",s).strip()
by=collections.defaultdict(list); ids=[]; errors=[]
for i,e in enumerate(entries,1):
 t=e.get("title","").strip()
 if not t: errors.append(f"Entry {i}: empty title")
 if e.get("id"): ids.append(e["id"])
 by[norm(t)].append(e)
 if e.get("year") and (not isinstance(e["year"],int) or e["year"]<1880 or e["year"]>2035): errors.append(f"{t}: invalid year")
 if e.get("playable") is True and not e.get("source_url"): errors.append(f"{t}: playable without source_url")
for x,n in collections.Counter(ids).items():
 if n>1: errors.append(f"duplicate id: {x}")
repeat=[(k,v) for k,v in by.items() if k and len(v)>1]
missing_year=sum(e.get("year") in (None,"") for e in entries)
lines=["# Catalog audit report",f"- Records: **{len(entries)}**",f"- Missing year: **{missing_year}**",f"- Duplicate-title groups: **{len(repeat)}**",f"- Structural issues: **{len(errors)}**","","## Duplicate groups (manual review)"]
for _,group in repeat:
 lines.append("### "+group[0].get("title",""))
 for e in group: lines.append(f"- Type: {e.get('type','?')} | Year: {e.get('year','?')} | ID: {e.get('id','?')}")
lines += ["","## Structural issues"] + (["- "+x for x in errors] if errors else ["- No basic structural issues found."])
lines += ["","Automated report only: it does not verify availability, rights, language, dubbing, subtitles or factual metadata."]
(base/"CATALOG_AUDIT.md").write_text("\n".join(lines)+"\n",encoding="utf-8")
print(f"Audited {len(entries)} entries; {len(repeat)} duplicate groups; {len(errors)} structural issues.")
