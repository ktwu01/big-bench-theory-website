# Big Bench Theory Website (`bigbenchtheory.com`)

Interactive static website for **Big Bench Theory: An Empirical Audit of AI Benchmarks, Goodhart Inversion, and What Replaces Them** by Koutian Wu (benchmarkradar.ai), Weihao Liu (University of Michigan), Jiajun Xu (MedArise, Inc.), Xuan Zhang (National University of Singapore), Xinmei Yang (Harvard University), and Xinye Li (The Chinese University of Hong Kong).

- **Live domain:** <https://bigbenchtheory.com>
- **Paper repository (private):** <https://github.com/ktwu01/big-bench-theory-paper>
- **Media Coverage / Press Inquiries:** Koutian Wu (`k@benchmark-radar.org`)
- **Stack:** Zero-dependency plain HTML + CSS + vanilla JS + static JSON (`data/autopsy-index.json`, 3,788 merged benchmarkradar.ai records).
- **Disclaimer:** External audits, defect reports, and ratings surfaced on this site are compiled from published third-party sources via `benchmarkradar.ai`. They are **not our audits** and **do not represent our views**; we do not rate or grade benchmarks—we only categorize and index existing published ratings and structural metadata.

## Interactive Features
1. **The Benchmark Autopsy:** Instant search over 3,788 merged benchmarkradar.ai records with BFE levels, primary-source audit flags, verdict stamps, and 1200×630 PNG share-card download.
2. **The Benchmark Graveyard & Conan CCTV Banner:** Primary-source case files of retired/flawed flagship leaderboards plus the four predictions of the Repression & Conan Meme hypothesis.
3. **Goodhart Cost-Inversion Simulator:** Live SVG plot of marginal cost per trustworthy bit vs. direct workflow evaluation with stakes, defect-rate, and API-cost sliders.
4. **2027–2028 Public Falsification Bet:** Five quantitative criteria that would falsify the paper's thesis by December 2028.
5. **7-Field Evaluation Receipt Generator:** Thermal-receipt preview with PNG download and Markdown copy for model cards and READMEs.
6. **Bilingual EN / 中文 toggle**, **Paper Figures gallery**, **Media Coverage / Press Fact Sheet**, and a **Paper** link to alphaXiv (<https://www.alphaxiv.org/abs/2612.big-bench-theory>).

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

## Refresh Data from Sibling Repos

```bash
python3 scripts/build_site_data.py
```

## Deployment (GitHub Pages or Cloudflare Pages)
- **GitHub Pages:** Already configured with `CNAME` (`bigbenchtheory.com`). Point your DNS `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) or `CNAME` (`ktwu01.github.io`) to GitHub Pages and enable Enforce HTTPS.
- **Cloudflare Pages:** Connect `ktwu01/big-bench-theory-website` (`main` branch, build command empty, output directory `/`) and attach custom domain `bigbenchtheory.com`.
