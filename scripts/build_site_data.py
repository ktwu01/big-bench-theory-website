#!/usr/bin/env python3
"""Build compact real-data JSON files for bigbenchtheory.com from benchmarkradar.ai & BFE.

Emits:
  - data/summary.json         (key aggregates from corpus_analysis.json)
  - data/autopsy-index.json   (compact searchable index of 4,146 catalog records + BFE levels + audit flags)
"""
from __future__ import annotations

import json
import pathlib

HOME = pathlib.Path.home()
PAPER_DIR = HOME / "Documents/dev/big-bench-theory"
RADAR_PAPER_DIR = HOME / "Documents/dev/benchmark-radar-paper"
RADAR_DIR = HOME / "Documents/dev/benchmark-radar"
SITE_DIR = pathlib.Path(__file__).resolve().parent.parent


# Curated primary-source audit flags verified in the paper (Table 4 / Section 4)
CURATED_AUDITS = {
    "swe-bench verified": {
        "flag": "RETIRED / 59.4% DEFECTIVE HARD TASKS",
        "note": "OpenAI stopped reporting SWE-bench Verified (Feb 2026): 59.4% of 138 audited hard tasks had defective tests rejecting valid patches; METR found ~50% of passing PRs unmergeable.",
        "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/",
        "stage": "HUSK",
    },
    "swe-bench pro": {
        "flag": "~30% BROKEN TASKS (RETRACTED)",
        "note": "OpenAI withdrew recommendation (Jul 2026) after finding ~30% broken tasks (27.4% auto / 34.1% human) — two months after Blitzy raised $200M citing 66.5%.",
        "url": "https://openai.com/index/separating-signal-from-noise-coding-evaluations",
        "stage": "MEME",
    },
    "humanity's last exam": {
        "flag": "~46% SUBSTANTIVE ERRORS IN SAMPLE",
        "note": "Epoch AI rated HLE 'Flawed' (22/48 sampled questions had substantive errors); still L2 single known-answer quiz.",
        "url": "https://epoch.ai/data/benchmark-reviews-documentation/included-benchmarks",
        "stage": "TARGET",
    },
    "livecodebench": {
        "flag": "ADOPTION COLLAPSE (63% -> 0%)",
        "note": "Dropped from 63% of developer model reports in 2024-2025 to 0% in Q4 2026 (Source: benchmarkradar.ai v0.18.0).",
        "url": "https://benchmarkradar.ai/",
        "stage": "HUSK",
    },
    "terminal-bench": {
        "flag": "HIGH CHURN & UNSTATED RULES AUDIT",
        "note": "Surged from 5% to 74% of developer reports; Preference Model found unstated grading rules in 41/65 TB4 tasks (62.8% -> 89.2% once fixed); R40 found Kimi K3.1 reciting hidden rules in 23.3% of runs.",
        "url": "https://preferencemodel.com/blog/terminal-bench-4-is-saturated/",
        "stage": "TARGET",
    },
    "aime": {
        "flag": "0/1 PROTOCOL REPEAT; 2.1 MO LIFESPAN",
        "note": "99.2% raw best never repeats under a fixed protocol (best repeated series: 79.8%); AIME 2025 saturated in 2.1 months.",
        "url": "https://github.com/ktwu01/benchmark-half-life-paper",
        "stage": "HUSK",
    },
    "osworld": {
        "flag": "HARNESS & LEAKAGE AUDIT (FLAWED)",
        "note": "Epoch AI rates OSWorld 2.1 'Flawed'; Husain & Saha (2026) documented agents downloading the answer key from GitHub and harness-prompt sensitivity.",
        "url": "https://hamel.dev/blog/posts/benchmarks/",
        "stage": "TARGET",
    },
    "deepswe": {
        "flag": ">80% HIDDEN-TEST REASONING",
        "note": "Handshake audited 113 DeepSWE tasks and found >80% of frontier rollouts explicitly reasoned about hidden tests.",
        "url": "https://joinhandshake.com/research/ai/deepswe-reward-hacking/",
        "stage": "TARGET",
    },
    "gpqa diamond": {
        "flag": "VERIFIED L2 QUIZ (12.5 MO LIFESPAN)",
        "note": "One of 7/19 benchmarks Epoch AI rates 'Verified', but structurally an L2 known-answer quiz with 12.5-month effective lifespan.",
        "url": "https://epoch.ai/data/benchmark-reviews-documentation/included-benchmarks",
        "stage": "MEASURE",
    },
    "forecastbench": {
        "flag": "SURVIVING MINORITY (BFE L10 LIVE)",
        "note": "Live world-resolved forecasting with run-start cutoffs (BFE L10) — structurally blocks answer memorization, yet appears in only 2 of 121 model cards.",
        "url": "https://benchmarkfirstexam.com",
        "stage": "SURVIVOR",
    },
}


def load_bfe_model_cards() -> dict[str, str]:
    out: dict[str, str] = {}
    p = RADAR_DIR / "data" / "bfe" / "model_card_levels.jsonl"
    if not p.exists():
        return out
    with p.open(encoding="utf-8") as f:
        for line in f:
            row = json.loads(line)
            name = (row.get("name") or row.get("title") or "").strip().lower()
            lvl = row.get("level")
            if name and lvl:
                out[name] = lvl
    return out


def classify_verdict(rec: dict, f_rec: dict, audit: dict | None) -> str:
    if audit and audit.get("stage"):
        return audit["stage"]
    val = f_rec.get("highest_display_value")
    hstate = f_rec.get("headroom_state")
    scored = int(rec.get("numeric_scores") or 0) > 0
    mcount = rec.get("model_count") or 0
    if hstate == "eligible" and val is not None and float(val) >= 75.0:
        return "HUSK"
    if hstate == "eligible" and val is not None and float(val) < 75.0 and mcount >= 10:
        return "SURVIVOR"
    if not scored and not rec.get("has_repo") and not rec.get("has_dataset"):
        return "PAPER-ONLY"
    if not scored:
        return "UNSCORED"
    if mcount < 10:
        return "SPARSE"
    return "TARGET"


def main() -> int:
    data_dir = SITE_DIR / "data"
    data_dir.mkdir(parents=True, exist_ok=True)

    # 1. Copy summary aggregates
    analysis = json.loads((PAPER_DIR / "evidence" / "corpus_analysis.json").read_text(encoding="utf-8"))
    (data_dir / "summary.json").write_text(
        json.dumps(analysis, separators=(",", ":")) + "\n", encoding="utf-8"
    )

    # 2. Build compact deduplicated-by-name autopsy index from catalog-audit + catalog-findings + taxonomy + BFE
    ca = json.loads((RADAR_PAPER_DIR / "evidence" / "catalog-audit.json").read_text(encoding="utf-8"))
    cf = json.loads((RADAR_PAPER_DIR / "evidence" / "catalog-findings.json").read_text(encoding="utf-8"))
    cf_by_key = {r["key"]: r for r in cf["records"]}

    tax_by_key: dict[str, dict] = {}
    with (RADAR_PAPER_DIR / "evidence" / "benchmark-taxonomy.jsonl").open(encoding="utf-8") as f:
        for line in f:
            row = json.loads(line)
            tax_by_key[row["key"]] = row

    bfe_levels = load_bfe_model_cards()

    # Merge records with the same normalized benchmark name (keep richest evidence across sources)
    merged: dict[str, dict] = {}
    for rec in ca["records"]:
        name = (rec.get("name") or "").strip()
        if not name:
            continue
        norm = name.lower()
        key = rec["key"]
        f_rec = cf_by_key.get(key, {})
        t_rec = tax_by_key.get(key, {})
        axes = t_rec.get("axes") or {}

        audit = None
        for ak, av in CURATED_AUDITS.items():
            if norm == ak or norm.startswith(ak + " ") or (ak in norm and len(norm) <= len(ak) + 8):
                audit = av
                break

        item = {
            "n": name,
            "s": rec.get("source"),
            "y": (rec.get("release_date") or "")[:4] or None,
            "p": 1 if rec.get("has_paper") else 0,
            "r": 1 if rec.get("has_repo") else 0,
            "d": 1 if rec.get("has_dataset") else 0,
            "sc": int(rec.get("numeric_scores") or 0),
            "m": rec.get("model_count"),
            "top": round(float(f_rec["highest_display_value"]), 1) if f_rec.get("headroom_state") == "eligible" and f_rec.get("highest_display_value") is not None else None,
            "sub": axes.get("subject") or "general",
            "int": axes.get("interaction") or "single_turn",
            "bfe": bfe_levels.get(norm),
            "v": classify_verdict(rec, f_rec, audit),
            "af": audit["flag"] if audit else None,
            "an": audit["note"] if audit else None,
            "au": audit["url"] if audit else None,
        }

        if norm not in merged:
            merged[norm] = item
        else:
            prev = merged[norm]
            # Merge best metadata across catalog sources (schema-aware merge!)
            prev["p"] = max(prev["p"], item["p"])
            prev["r"] = max(prev["r"], item["r"])
            prev["d"] = max(prev["d"], item["d"])
            prev["sc"] += item["sc"]
            if item["m"] is not None and (prev["m"] is None or item["m"] > prev["m"]):
                prev["m"] = item["m"]
            if item["top"] is not None and (prev["top"] is None or item["top"] > prev["top"]):
                prev["top"] = item["top"]
            if not prev["y"] and item["y"]:
                prev["y"] = item["y"]
            if not prev["bfe"] and item["bfe"]:
                prev["bfe"] = item["bfe"]
            if item["af"] and not prev["af"]:
                prev["af"], prev["an"], prev["au"] = item["af"], item["an"], item["au"]
                prev["v"] = item["v"]
            elif prev["v"] in ("UNSCORED", "PAPER-ONLY") and item["v"] not in ("UNSCORED", "PAPER-ONLY"):
                prev["v"] = item["v"]
            if prev["s"] != item["s"] and "+" not in str(prev["s"]):
                prev["s"] = f"{prev['s']}+{item['s']}"

    # Sort by audit priority + model_count + score count so famous benchmarks rank first
    def rank_key(x: dict) -> tuple:
        return (
            1 if x["af"] else 0,
            x["m"] or 0,
            x["sc"],
            1 if x["top"] is not None else 0,
        )

    items = sorted(merged.values(), key=rank_key, reverse=True)
    # Strip null keys to keep JSON tiny
    compact = [{k: v for k, v in it.items() if v is not None} for it in items]

    out_path = data_dir / "autopsy-index.json"
    out_path.write_text(json.dumps(compact, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {len(compact):,} merged benchmark records to {out_path} ({out_path.stat().st_size/1024:.1f} KB)")
    print("Top 10 indexed:", [x["n"] for x in compact[:10]])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
