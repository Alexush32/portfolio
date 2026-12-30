#!/usr/bin/env python3
"""Validador léxico instantáneo (<0.05s) para JS, CSS y HTML embebido."""
import re
import sys
from pathlib import Path

PAIRS = {'{': '}', '(': ')', '[': ']'}
CLOSING = set(PAIRS.values())


def check_balance(code: str, label: str) -> list[str]:
    errors = []
    stack = []
    i = 0
    n = len(code)
    line = 1
    in_str = None
    in_line_comment = False
    in_block_comment = False

    while i < n:
        ch = code[i]
        nxt = code[i + 1] if i + 1 < n else ''

        if ch == '\n':
            line += 1
            in_line_comment = False
            i += 1
            continue

        if in_line_comment:
            i += 1
            continue

        if in_block_comment:
            if ch == '*' and nxt == '/':
                in_block_comment = False
                i += 2
            else:
                i += 1
            continue

        if in_str:
            if ch == '\\':
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue

        if ch == '/' and nxt == '/':
            in_line_comment = True
            i += 2
            continue
        if ch == '/' and nxt == '*':
            in_block_comment = True
            i += 2
            continue
        if ch in ('"', "'", '`'):
            in_str = ch
            i += 1
            continue

        if ch in PAIRS:
            stack.append((ch, line))
        elif ch in CLOSING:
            if not stack:
                errors.append(f"{label}:{line}: cierre inesperado '{ch}'")
            else:
                top, top_line = stack.pop()
                if PAIRS[top] != ch:
                    errors.append(f"{label}:{line}: esperaba '{PAIRS[top]}' (abierto en línea {top_line}), encontró '{ch}'")
        i += 1

    if in_str:
        errors.append(f"{label}: cadena sin cerrar ({in_str})")
    if in_block_comment:
        errors.append(f"{label}: comentario de bloque sin cerrar")
    for ch, ln in stack:
        errors.append(f"{label}:{ln}: '{ch}' sin cerrar")

    return errors


def validate_file(path: Path) -> list[str]:
    text = path.read_text(encoding='utf-8')
    if path.suffix in ('.js', '.css'):
        return check_balance(text, str(path))
    if path.suffix == '.html':
        errs = []
        for idx, m in enumerate(re.finditer(r'<script[^>]*>(.*?)</script>', text, re.S), 1):
            errs.extend(check_balance(m.group(1), f"{path}[script#{idx}]"))
        for idx, m in enumerate(re.finditer(r'<style[^>]*>(.*?)</style>', text, re.S), 1):
            errs.extend(check_balance(m.group(1), f"{path}[style#{idx}]"))
        if 'src=""' in text:
            errs.append(f"{path}: atributo src=\"\" vacío detectado")
        return errs
    return []


def main():
    targets = [Path(p) for p in sys.argv[1:]] if len(sys.argv) > 1 else [
        Path('src/styles.css'),
        Path('src/data.js'),
        Path('src/app.js'),
        Path('src/index.html'),
        Path('alexgaibor.es/index.html'),
    ]
    all_errors = []
    for t in targets:
        if t.exists():
            errs = validate_file(t)
            all_errors.extend(errs)
            print(f"[{'OK' if not errs else 'FAIL'}] {t}")
    if all_errors:
        for e in all_errors:
            print("  ERROR:", e)
        sys.exit(1)
    print("Validación léxica completada sin errores.")


if __name__ == '__main__':
    main()
