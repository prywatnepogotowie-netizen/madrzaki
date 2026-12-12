#!/usr/bin/env python3
# Buduje dane "Koloruj po numerkach" z SVG (kolorowe pola) + opcjonalny *_ink.svg (linie zawsze widoczne)
import sys, re, json, io, base64, zlib
import numpy as np, cv2, cairosvg
from PIL import Image

N = 720
MIN_AREA = 160  # px przy N=720; mniejsze pola doklejane do sąsiada

def render(svg):
    png = cairosvg.svg2png(bytestring=svg.encode(), output_width=N, output_height=N)
    return np.array(Image.open(io.BytesIO(png)).convert("RGB"))

def build(name):
    svg = open(name + ".svg").read()
    cols = []
    for c in re.findall(r'fill="(#[0-9a-fA-F]{6})"', svg):
        c = c.lower()
        if c not in cols: cols.append(c)
    pal = np.array([[int(c[i:i+2], 16) for i in (1, 3, 5)] for c in cols], float)
    img = render(svg).astype(float)
    d = ((img[:, :, None, :] - pal[None, None]) ** 2).sum(-1)
    ci = d.argmin(-1).astype(np.int32)
    # regiony = spójne składowe w obrębie koloru
    reg = np.zeros((N, N), np.int32); rc = []; nid = 0
    for k in range(len(cols)):
        n, lab = cv2.connectedComponents((ci == k).astype(np.uint8), connectivity=4)
        for j in range(1, n):
            reg[lab == j] = nid; rc.append(k); nid += 1
    # scalanie małych pól z sąsiadem o najdłuższej wspólnej granicy
    changed = True
    while changed:
        changed = False
        areas = np.bincount(reg.ravel(), minlength=nid)
        for r in np.argsort(areas):
            a = areas[r]
            if a == 0 or a >= MIN_AREA: continue
            m = (reg == r).astype(np.uint8)
            ring = cv2.dilate(m, np.ones((3, 3), np.uint8)).astype(bool) & (reg != r)
            nb = reg[ring]
            if nb.size == 0: continue
            t = np.bincount(nb).argmax()
            reg[m.astype(bool)] = t; changed = True
            areas = np.bincount(reg.ravel(), minlength=nid)
    used = np.unique(reg); remap = {o: i for i, o in enumerate(used)}
    reg = np.vectorize(remap.get)(reg).astype(np.int32)
    rcol = [rc[o] for o in used]
    # pozycje numerków: najdalej od brzegu
    labels = []
    for i in range(len(used)):
        m = (reg == i).astype(np.uint8)
        m = cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT, 0)
        dt = cv2.distanceTransform(m, cv2.DIST_L2, 5)
        y, x = np.unravel_index(dt.argmax(), dt.shape)
        labels.append([int(x - 1), int(y - 1), round(float(dt.max()), 1)])
    # kolejność kolorów w palecie: od najczęściej występującego? zostaw kolejność z SVG, usuń nieużyte
    usedc = sorted(set(rcol), key=lambda k: cols.index(cols[k]))
    cmap = {k: i for i, k in enumerate(usedc)}
    rcol = [cmap[k] for k in rcol]
    # RLE wiersz po wierszu (ciągły strumień)
    flat = reg.ravel(); runs = []
    s = 0
    for i in range(1, len(flat) + 1):
        if i == len(flat) or flat[i] != flat[s] or i - s == 65535:
            runs += [int(flat[s]), i - s]; s = i
    raw = np.array(runs, np.uint16).tobytes()
    out = {"n": N, "pal": [cols[k] for k in usedc], "rc": rcol, "lab": labels,
           "rle": base64.b64encode(raw).decode()}
    try: out["ink"] = open(name + "_ink.svg").read().replace("\n", "")
    except FileNotFoundError: pass
    print(name, "kolory", len(usedc), "pola", len(rcol), "rle kB", len(raw) // 1024)
    return out

if __name__ == "__main__":
    res = {}
    for a in sys.argv[2:]:
        nm, t = a.split(":", 1)
        res[nm] = build(nm); res[nm]["t"] = t
    open(sys.argv[1], "w").write(json.dumps(res, separators=(",", ":")))
