"""python work/diff.py REFERENCE_DIR LOCAL_DIR [home,menu] [1440,768,390]

Writes a Markdown table. Positive values mean the local page is taller.
The two roots should each contain <route>/<width>/metrics.json.
"""
from pathlib import Path
import json
import sys


def indexes(folder):
    return {
        (p.parent.parent.name, p.parent.name): p
        for p in folder.glob("*/*/metrics.json")
    }


def label(section):
    if section is None:
        return "missing"
    if section["tag"] in {"header", "footer"}:
        return section["tag"]
    classes = [c for c in section.get("class", "").split()
               if c not in {"section", "cream", "charcoal", "pattern", "dark", "light"}]
    return classes[0] if classes else section["tag"]


def pairs(ref, local):
    # Headers and footers can be fixed or absent. Preserve their independent
    # alignment, including when 404 has no measurable main in the reference.
    for tag in ["header", "body", "footer"]:
        def keep(section):
            return (section["tag"] not in {"header", "footer"}
                    if tag == "body" else section["tag"] == tag)
        a, b = [[s for s in batch if keep(s)] for batch in (ref, local)]
        for i in range(max(len(a), len(b))):
            yield (a[i] if i < len(a) else None,
                   b[i] if i < len(b) else None)


def row(route, width, first, second):
    a, b = (s["h"] if s else None for s in (first, second))
    delta = f"{b-a:+.1f}" if a is not None and b is not None else "n/a"
    fmt = lambda x: f"{x:.1f}" if x is not None else "—"
    print(f"| {route} | {width} | {label(first)} | {label(second)} | "
          f"{fmt(a)} | {fmt(b)} | {delta} |")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        raise SystemExit(__doc__)
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ref, local = map(indexes, map(Path, sys.argv[1:3]))
    routes = set(sys.argv[3].split(",")) if len(sys.argv)>3 and sys.argv[3] else None
    widths = set(sys.argv[4].split(",")) if len(sys.argv)>4 and sys.argv[4] else None
    keys = sorted(set(ref) | set(local), key=lambda key: (key[0] != "home",key[0],-int(key[1])))
    print("| Route | Width | Reference | Local | Ref h | Local h | Δ px |")
    print("|---|---:|---|---|---:|---:|---:|")
    matched = 0
    for route, w in keys:
        if routes and route not in routes or widths and w not in widths:
            continue
        key = route, w
        if key not in ref or key not in local:
            print(f"| {route} | {w} | {'present' if key in ref else 'missing'} | "
                  f"{'present' if key in local else 'missing'} | — | — | n/a |")
            continue
        first, second = [json.loads(d[key].read_text(encoding="utf-8-sig"))
                         for d in (ref, local)]
        matched += 1
        for a, b in pairs(first["sections"], second["sections"]):
            row(route, w, a, b)
        row(route, w, *[{"tag":"Full page", "h":data["scrollHeight"]}
                        for data in (first, second)])
    if not matched:
        raise SystemExit("No matching metrics were found.")
