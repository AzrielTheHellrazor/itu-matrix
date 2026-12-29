"""Renders public/graphene-backdrop.webp: a glossy graphene sheet with purple bokeh and depth of field.

Usage: python scripts/render-graphene-backdrop.py public [light]   (needs numpy and Pillow)
"light" writes graphene-backdrop-light.webp for the light theme.
"""
import math, random, sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

OUT = sys.argv[1]
LIGHT = len(sys.argv) > 2 and sys.argv[2] == "light"
W, H = 2560, 1440
SS = 1  # supersample factor
random.seed(4)
np.random.seed(4)

# ---------------- scene ----------------
A = 1.42
atoms = []
nx, nz = 34, 30
for i in range(-nx, nx):
    for j in range(-nz, nz):
        # honeycomb: two-atom basis on a triangular lattice
        bx = i * A * math.sqrt(3) + (j % 2) * A * math.sqrt(3) / 2
        bz = j * 1.5 * A
        atoms.append((bx, bz))
        atoms.append((bx, bz + A))
pts2 = np.array(atoms)
# dedupe & bonds by distance
from collections import defaultdict
grid = defaultdict(list)
for idx, (x, z) in enumerate(pts2):
    grid[(int(x // 2), int(z // 2))].append(idx)
bonds = set()
for idx, (x, z) in enumerate(pts2):
    gx, gz = int(x // 2), int(z // 2)
    for dx in (-1, 0, 1):
        for dz in (-1, 0, 1):
            for k in grid[(gx + dx, gz + dz)]:
                if k > idx:
                    d = math.hypot(pts2[k][0] - x, pts2[k][1] - z)
                    if abs(d - A) < 0.05:
                        bonds.add((idx, k))

# 3D sheet with gentle ripples
X = pts2[:, 0]
Z = pts2[:, 1]
Y = 0.55 * np.sin(X * 0.21 + 0.6) * np.cos(Z * 0.17) + 0.35 * np.sin(Z * 0.33 + X * 0.08)
P = np.stack([X, Y, Z], 1)

def rot(axis, ang):
    c, s = math.cos(ang), math.sin(ang)
    if axis == "x":
        return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
    if axis == "y":
        return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])

R = rot("z", math.radians(-18)) @ rot("x", math.radians(-68)) @ rot("y", math.radians(28))
P = P @ R.T
P[:, 2] += 14.0  # push into the scene
P[:, 1] += 1.2
P[:, 0] += 2.5

F = 1.05 * W
cx, cy = W * 0.5, H * 0.5

def project(p):
    z = p[..., 2]
    return np.stack([cx + F * p[..., 0] / z, cy - F * p[..., 1] / z], -1), z

S2, Zc = project(P)

# ---------------- shading ----------------
L = np.array([-0.45, 0.75, -0.5]); L /= np.linalg.norm(L)
L2 = np.array([0.8, -0.2, -0.4]); L2 /= np.linalg.norm(L2)
V = np.array([0, 0, -1.0])
Hh = L + V; Hh /= np.linalg.norm(Hh)
H2 = L2 + V; H2 /= np.linalg.norm(H2)
BASE = np.array([0.012, 0.008, 0.022])
PURPLE = np.array([0.55, 0.22, 1.0])
PINK = np.array([0.85, 0.35, 0.95])

def shade(n):
    """n: (...,3) unit normals in camera space (camera looks +z)."""
    ndl = np.clip(n @ L, 0, 1)
    ndl2 = np.clip(n @ L2, 0, 1)
    spec = np.clip(n @ Hh, 0, 1) ** 140
    spec2 = np.clip(n @ H2, 0, 1) ** 40
    ndv = np.clip(-(n @ V) * -1, 0, 1)  # facing ratio
    facing = np.clip(-n[..., 2], 0, 1)
    rim = (1 - facing) ** 2.5
    # environment reflection: violet glow from above/behind
    r = n * 2 * (n @ V)[..., None] - V  # reflect view
    env = np.clip(0.5 + 0.5 * r[..., 1], 0, 1) ** 2
    col = (BASE
           + 0.07 * ndl[..., None] * PURPLE
           + 0.05 * ndl2[..., None] * PINK
           + 0.38 * rim[..., None] * PURPLE
           + 0.10 * env[..., None] * PURPLE
           + 2.2 * spec[..., None]
           + 0.45 * spec2[..., None] * PINK)
    if LIGHT:
        # same black glass as the dark theme, with a little more violet in it
        col = (np.array([0.055, 0.035, 0.10])
               + 0.16 * ndl[..., None] * PURPLE
               + 0.10 * ndl2[..., None] * PINK
               + 0.60 * rim[..., None] * PURPLE
               + 0.16 * env[..., None] * PURPLE
               + 2.2 * spec[..., None]
               + 0.55 * spec2[..., None] * PINK)
    return col

# ---------------- primitives ----------------
ATOM_R = 0.30
BOND_R = 0.105
prims = []  # (z, kind, data)
for i in range(len(P)):
    prims.append((Zc[i], "s", i))
for a, b in bonds:
    prims.append(((Zc[a] + Zc[b]) / 2 + 0.01, "c", (a, b)))

def draw_sphere(layer, i):
    (sx, sy), z = S2[i], Zc[i]
    if z < 3:
        return
    r = F * ATOM_R / z
    if r < 0.6:
        return
    x0, x1 = max(0, int(sx - r - 2)), min(W, int(sx + r + 3))
    y0, y1 = max(0, int(sy - r - 2)), min(H, int(sy + r + 3))
    if x1 <= x0 or y1 <= y0:
        return
    xs = np.arange(x0, x1) + 0.5
    ys = np.arange(y0, y1) + 0.5
    gx, gy = np.meshgrid(xs, ys)
    u = (gx - sx) / r
    v = (gy - sy) / r
    d2 = u * u + v * v
    alpha = np.clip((1 - np.sqrt(d2)) * r, 0, 1)  # 1px AA edge
    w = np.sqrt(np.clip(1 - d2, 0, 1))
    n = np.stack([u, -v, -w], -1)
    col = shade(n)
    paste(layer, x0, y0, col, alpha)

def draw_cyl(layer, a, b):
    p1, p2 = S2[a], S2[b]
    z1, z2 = Zc[a], Zc[b]
    if min(z1, z2) < 3:
        return
    r1, r2 = F * BOND_R / z1, F * BOND_R / z2
    d = p2 - p1
    ln = math.hypot(*d)
    if ln < 1:
        return
    t_hat = d / ln
    perp = np.array([-t_hat[1], t_hat[0]])
    rm = max(r1, r2)
    x0 = int(min(p1[0], p2[0]) - rm - 2); x1 = int(max(p1[0], p2[0]) + rm + 3)
    y0 = int(min(p1[1], p2[1]) - rm - 2); y1 = int(max(p1[1], p2[1]) + rm + 3)
    x0, x1, y0, y1 = max(0, x0), min(W, x1), max(0, y0), min(H, y1)
    if x1 <= x0 or y1 <= y0:
        return
    xs = np.arange(x0, x1) + 0.5
    ys = np.arange(y0, y1) + 0.5
    gx, gy = np.meshgrid(xs, ys)
    rel = np.stack([gx - p1[0], gy - p1[1]], -1)
    t = (rel @ t_hat) / ln
    rr = r1 + (r2 - r1) * np.clip(t, 0, 1)
    s = (rel @ perp) / rr
    inside_t = np.clip(np.minimum(t * ln, (1 - t) * ln) + 0.5, 0, 1)
    alpha = np.clip((1 - np.abs(s)) * rr, 0, 1) * inside_t
    w = np.sqrt(np.clip(1 - s * s, 0, 1))
    n = np.stack([s * perp[0], -s * perp[1], -w], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9
    col = shade(n) * 0.9
    paste(layer, x0, y0, col, alpha)

def paste(layer, x0, y0, col, alpha):
    h, w = alpha.shape
    sx0, sy0 = max(0, -x0), max(0, -y0)
    ex, ey = min(w, W - x0), min(h, H - y0)
    if ex <= sx0 or ey <= sy0:
        return
    a = alpha[sy0:ey, sx0:ex, None]
    c = col[sy0:ey, sx0:ex]
    tgt = layer[y0 + sy0:y0 + ey, x0 + sx0:x0 + ex]
    tgt[..., :3] = c * a + tgt[..., :3] * (1 - a)
    tgt[..., 3:] = a + tgt[..., 3:] * (1 - a)

# ---------------- background + bokeh ----------------
yy, xx = np.mgrid[0:H, 0:W]
bg = np.zeros((H, W, 3))
bg += np.array([0.008, 0.005, 0.016])
g1 = np.exp(-(((xx - W * 0.78) / (W * 0.45)) ** 2 + ((yy - H * 0.15) / (H * 0.55)) ** 2))
g2 = np.exp(-(((xx - W * 0.1) / (W * 0.4)) ** 2 + ((yy - H * 0.95) / (H * 0.5)) ** 2))
bg += g1[..., None] * np.array([0.10, 0.03, 0.20]) + g2[..., None] * np.array([0.05, 0.02, 0.11])

bok = Image.new("RGB", (W, H), (0, 0, 0))
bd = ImageDraw.Draw(bok)
pal = [(140, 70, 255), (170, 90, 255), (110, 50, 220), (210, 120, 255), (90, 40, 200), (230, 170, 255)]
for _ in range(0):  # small lights are animated in components/graphene-backdrop.tsx
    x, y = random.uniform(0, W), random.uniform(0, H)
    r = random.uniform(18, 95)
    c = random.choice(pal)
    k = random.uniform(0.15, 0.55)
    col = tuple(int(v * k) for v in c)
    bd.ellipse((x - r, y - r, x + r, y + r), fill=col)
    # brighter rim like real lens bokeh
    bd.ellipse((x - r, y - r, x + r, y + r), outline=tuple(min(255, int(v * k * 1.35)) for v in c), width=max(2, int(r * 0.08)))
bok = bok.filter(ImageFilter.GaussianBlur(14))
bg += np.asarray(bok, dtype=np.float64) / 255.0 * 0.32
big = Image.new("RGB", (W, H), (0, 0, 0))
bd = ImageDraw.Draw(big)
for _ in range(9):
    x, y = random.uniform(0, W), random.uniform(0, H)
    r = random.uniform(200, 420)
    bd.ellipse((x - r, y - r, x + r, y + r), fill=random.choice(pal))
big = big.filter(ImageFilter.GaussianBlur(120))
bg += np.asarray(big, dtype=np.float64) / 255.0 * 0.12

if LIGHT:
    # pale canvas with the same violet glows, plus soft out-of-focus lights
    glow = np.exp(-(((xx - W * 0.70) / (W * 0.34)) ** 2 + ((yy - H * 0.38) / (H * 0.55)) ** 2))
    bg = np.ones((H, W, 3)) * np.array([0.965, 0.960, 0.988])
    bg -= glow[..., None] * np.array([0.27, 0.40, 0.07])
    bg -= g2[..., None] * np.array([0.12, 0.18, 0.03])
    bg -= np.asarray(big, dtype=np.float64)[..., 1:2] / 255.0 * np.array([0.10, 0.18, 0.02])

# ---------------- depth-of-field layers ----------------
zs = np.array([p[0] for p in prims])
zmin, zmax = np.percentile(Zc, 1), np.percentile(Zc, 99)
focus = zmin + (zmax - zmin) * 0.30
NB = 14
edges = np.linspace(zmin - 0.01, zmax + 0.01, NB + 1)
order = sorted(prims, key=lambda p: -p[0])  # far to near
img = bg.copy()
for bi in range(NB - 1, -1, -1):
    lo, hi = edges[bi], edges[bi + 1]
    layer = np.zeros((H, W, 4))
    for z, kind, data in order:
        if not (lo <= z < hi or (bi == NB - 1 and z >= hi) or (bi == 0 and z < lo)):
            continue
        if kind == "s":
            draw_sphere(layer, data)
        else:
            draw_cyl(layer, *data)
    zc = (lo + hi) / 2
    blur = abs(zc - focus) / (zmax - zmin) * 20 + (0 if abs(zc - focus) < (zmax - zmin) * 0.06 else 0.6)
    if blur > 0.4:
        li = Image.fromarray((np.clip(layer, 0, 1) * 255).astype(np.uint8), "RGBA")
        # premultiply to avoid dark fringes
        arr = np.asarray(li).astype(np.float64) / 255
        pm = np.concatenate([arr[..., :3] * arr[..., 3:], arr[..., 3:]], -1)
        pim = Image.fromarray((pm * 255).astype(np.uint8), "RGBA").filter(ImageFilter.GaussianBlur(blur))
        pm = np.asarray(pim).astype(np.float64) / 255
        a = pm[..., 3:]
        img = pm[..., :3] + img * (1 - a)
    else:
        a = layer[..., 3:]
        img = layer[..., :3] * a + img * (1 - a)

# vignette + gentle tone map
vig = 1 - 0.55 * (((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.75)) ** 2)
if not LIGHT:
    img *= np.clip(vig, 0.35, 1)[..., None]
    img = 1 - np.exp(-img * 1.25)
# subtle film grain to avoid banding
img += (np.random.rand(H, W, 1) - 0.5) / 255 * 3
out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8), "RGB")
out.save(f"{OUT}/graphene-backdrop{'-light' if LIGHT else ''}.webp", quality=88, method=6)

print("atoms", len(P), "bonds", len(bonds))
