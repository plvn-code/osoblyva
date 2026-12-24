"""Minimal .xlsx reader (no openpyxl): rows of cell values per sheet. usage: xlsx.py file.xlsx → prints; import read()."""
import re, sys, zipfile, html


def read(path):
    z = zipfile.ZipFile(path)
    ss = []
    if 'xl/sharedStrings.xml' in z.namelist():
        x = z.read('xl/sharedStrings.xml').decode('utf8')
        for si in re.findall(r'<si>(.*?)</si>', x, re.S):
            ss.append(html.unescape(''.join(re.findall(r'<t[^>]*>(.*?)</t>', si, re.S))))
    wb = z.read('xl/workbook.xml').decode('utf8')
    names = re.findall(r'<sheet [^>]*name="([^"]+)"', wb)
    rels = z.read('xl/_rels/workbook.xml.rels').decode('utf8')
    targets = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
    rids = re.findall(r'<sheet [^>]*r:id="([^"]+)"', wb)
    out = {}
    for name, rid in zip(names, rids):
        t = targets[rid].lstrip('/'); t = t if t.startswith('xl/') else 'xl/' + t
        x = z.read(t).decode('utf8')
        rows = []
        for row in re.findall(r'<row[^>]*>(.*?)</row>', x, re.S):
            cells = {}
            for m in re.finditer(r'<c r="([A-Z]+)\d+"([^>]*?)(?:/>|>(.*?)</c>)', row, re.S):
                col, attrs, inner = m.group(1), m.group(2), m.group(3) or ''
                v = re.search(r'<v>(.*?)</v>', inner, re.S)
                val = None
                if 't="s"' in attrs and v: val = ss[int(v.group(1))]
                elif 't="inlineStr"' in attrs: val = html.unescape(''.join(re.findall(r'<t[^>]*>(.*?)</t>', inner, re.S)))
                elif v: val = html.unescape(v.group(1))
                idx = 0
                for ch in col: idx = idx * 26 + ord(ch) - 64
                cells[idx - 1] = val
            if cells:
                rows.append([cells.get(i) for i in range(max(cells) + 1)])
        out[name] = rows
    return out


if __name__ == '__main__':
    for name, rows in read(sys.argv[1]).items():
        print('== SHEET', name, len(rows))
        for r in rows[: int(sys.argv[2]) if len(sys.argv) > 2 else 60]:
            if any(c not in (None, '') for c in r): print(r)
