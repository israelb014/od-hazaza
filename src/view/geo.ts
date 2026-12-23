import * as THREE from 'three';

/** Rounded slab with a soft bevel. Attributes: at (0..1 across the face), side (0 top/bottom … 1 wall), slab (planar, unfolded). */
export function slabGeometry(w: number, d: number, h: number, r = 0.11, bevel = 0.05, seg = 6, bseg = 4): THREE.BufferGeometry {
  const ring: { x: number; z: number; nx: number; nz: number }[] = [];
  const hw = w / 2, hd = d / 2;
  const corners = [[hw - r, hd - r, 0], [-hw + r, hd - r, 1], [-hw + r, -hd + r, 2], [hw - r, -hd + r, 3]];
  for (const [cx, cz, q] of corners) for (let i = 0; i <= seg; i++) {
    const a = (q + i / seg) * Math.PI / 2;
    ring.push({ x: cx, z: cz, nx: Math.cos(a), nz: Math.sin(a) });
  }
  const N = ring.length;
  // profile from the top edge of the bevel down to the bottom one: [radius offset, y, normal out, normal up]
  const prof: [number, number, number, number][] = [];
  for (let i = 0; i <= bseg; i++) { const a = (i / bseg) * Math.PI / 2; prof.push([r - bevel + bevel * Math.sin(a), h / 2 - bevel + bevel * Math.cos(a), Math.sin(a), Math.cos(a)]); }
  for (let i = 0; i <= bseg; i++) { const a = (i / bseg) * Math.PI / 2; prof.push([r - bevel + bevel * Math.cos(a), -h / 2 + bevel - bevel * Math.sin(a), Math.cos(a), -Math.sin(a)]); }
  const pos: number[] = [], nor: number[] = [], at: number[] = [], side: number[] = [], slab: number[] = [], idx: number[] = [];
  const put = (x: number, y: number, z: number, nx: number, ny: number, nz: number, s: number, out: number, ox: number, oz: number) => {
    pos.push(x, y, z); nor.push(nx, ny, nz); at.push(x / w + 0.5, 0.5 + z / d); side.push(s); slab.push(x + ox * out, z + oz * out);
    return pos.length / 3 - 1;
  };
  const rows = prof.map(([o, y, no, nu]) => ring.map((p) => put(p.x + p.nx * o, y, p.z + p.nz * o, p.nx * no, nu, p.nz * no, 1 - Math.abs(nu), h / 2 - y, p.nx, p.nz)));
  for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < N; i++) {
    const a = rows[k][i], b = rows[k][(i + 1) % N], c = rows[k + 1][i], e = rows[k + 1][(i + 1) % N];
    idx.push(a, b, c, b, e, c);
  }
  for (const [row, y, up] of [[rows[0], h / 2, 1], [rows[rows.length - 1], -h / 2, -1]] as [number[], number, number][]) {
    const c = put(0, y, 0, 0, up, 0, 0, 0, 0, 0);
    for (let i = 0; i < N; i++) { const a = row[i], b = row[(i + 1) % N]; if (up > 0) idx.push(c, b, a); else idx.push(c, a, b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('at', new THREE.Float32BufferAttribute(at, 2));
  g.setAttribute('side', new THREE.Float32BufferAttribute(side, 1));
  g.setAttribute('slab', new THREE.Float32BufferAttribute(slab, 2));
  g.setIndex(idx);
  return g;
}

/** Rounded rectangular ring (the tray wall) with a profile bevel on both upper edges. */
export function frameGeometry(iw: number, id: number, thick: number, h: number, ri: number, ro: number, bevel = 0.05, seg = 10): THREE.BufferGeometry {
  const loop = (w: number, d: number, r: number) => {
    const out: [number, number, number, number][] = [];
    const hw = w / 2 - r, hd = d / 2 - r;
    for (const [cx, cz, q] of [[hw, hd, 0], [-hw, hd, 1], [-hw, -hd, 2], [hw, -hd, 3]]) for (let i = 0; i <= seg; i++) {
      const a = (q + i / seg) * Math.PI / 2; out.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r, Math.cos(a), Math.sin(a)]);
    }
    return out;
  };
  const inner = loop(iw, id, ri), outer = loop(iw + thick * 2, id + thick * 2, ro);
  const N = inner.length;
  const pos: number[] = [], nor: number[] = [], side: number[] = [], slab: number[] = [], at: number[] = [], idx: number[] = [];
  const rows: number[][] = [];
  const row = (l: [number, number, number, number][], off: number, y: number, no: number, nu: number, drop: number) => {
    rows.push(l.map(([x, z, nx, nz]) => { pos.push(x + nx * off, y, z + nz * off); const L = Math.hypot(no, nu); nor.push(nx * no / L, nu / L, nz * no / L); side.push(1 - Math.abs(nu / L)); slab.push(x + nx * (off + drop), z + nz * (off + drop)); at.push(0, 0); return pos.length / 3 - 1; }));
  };
  row(inner, 0, 0, -1, 0, -h);
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; row(inner, bevel - bevel * Math.cos(a), h - bevel + bevel * Math.sin(a), -Math.cos(a), Math.sin(a), 0); }
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; row(outer, -bevel + bevel * Math.sin(a), h - bevel + bevel * Math.cos(a), Math.sin(a), Math.cos(a), 0); }
  row(outer, 0, 0, 1, 0, h);
  for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < N; i++) {
    const a = rows[k][i], b = rows[k][(i + 1) % N], c = rows[k + 1][i], e = rows[k + 1][(i + 1) % N];
    idx.push(a, b, c, b, e, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('side', new THREE.Float32BufferAttribute(side, 1));
  g.setAttribute('slab', new THREE.Float32BufferAttribute(slab, 2));
  g.setAttribute('at', new THREE.Float32BufferAttribute(at, 2));
  g.setIndex(idx);
  return g;
}
