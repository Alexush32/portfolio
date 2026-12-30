#!/usr/bin/env python3
"""Compila los módulos de src/ en el bundle final alexgaibor.es/index.html."""
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / 'src'
OUT = ROOT / 'alexgaibor.es' / 'index.html'


def compile_bundle():
    html = (SRC / 'index.html').read_text(encoding='utf-8')
    css = (SRC / 'styles.css').read_text(encoding='utf-8').strip()
    data_js = (SRC / 'data.js').read_text(encoding='utf-8').strip()
    app_js = (SRC / 'app.js').read_text(encoding='utf-8').strip()

    if '<!-- INLINE_CSS -->' not in html or '<!-- INLINE_JS -->' not in html:
        raise RuntimeError('Faltan marcadores <!-- INLINE_CSS --> o <!-- INLINE_JS --> en src/index.html')

    bundle = html.replace('<!-- INLINE_CSS -->', f'<style>\n{css}\n  </style>')
    bundle = bundle.replace('<!-- INLINE_JS -->', f'<script>\n{data_js}\n\n{app_js}\n  </script>')

    OUT.write_text(bundle, encoding='utf-8')
    print(f"Compilado correctamente -> {OUT} ({len(bundle.splitlines())} líneas)")


if __name__ == '__main__':
    compile_bundle()
