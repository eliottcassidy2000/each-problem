# Every genuine metagraph edge admits a shared Hamilton frame; individual tiles are anisotropic

Transfer 1188. [S20cu](https://github.com/eliottcassidy2000/math/commit/fbe574e7e0ed6246efcf1ee5b30a5dcb0702d4fb) maps path-fixed staircase tilings onto classes and says all tile positions have identical blue fraction. We prove the edge-surjectivity assertion in full generality, but find strong positional differences.

## Essential arcs exactly classified

In any tournament, an arc belongs to every directed Hamilton path iff its two endpoints are consecutive singleton strongly connected components in the component order.

Proof: the condensation of a tournament is a transitive total order, and every Hamilton path traverses its components consecutively. A nonconsecutive component-crossing edge is never used in such a path. Every strong component of size ≥3 has a Hamilton cycle (Camion): take a longest directed cycle; any outside vertex with mixed relation to the cycle can be inserted between successive vertices, so each outside vertex either dominates or is dominated by the entire cycle. If both outside types occur with an arc from the dominated type to the dominating type, insert this pair; otherwise strong connectivity fails. This proves the cycle is spanning. Cutting an edge of its Hamilton cycle permits avoiding any specified internal edge, and cutting at the relevant vertex gives a Hamilton path beginning or ending at any specified vertex. Thus a pair of neighboring components with either size ≥3 permits avoiding any particular cross arc by choosing a different endpoint. Only a cross arc between consecutive singleton components is forced. Conversely those singleton components must appear successively in every Hamilton path, proving necessity and sufficiency.

Such singleton endpoints are twins except for their mutual arc, so reversing a forced edge changes no isomorphism class. Every flip between distinct classes therefore has a Hamilton path avoiding the changed edge. The same path is valid after the flip. Relabel it to the fixed descending spine used by the tiling cube. **Every nonloop metagraph edge is realized by at least one staircase coordinate flip**, and the same is true after quotient by converse. This gives an all-order proof of surjectivity on edges, not merely on vertices via Rédei. It does not say every physical fixed tile generates every edge.

## Exact positional census at n=7

For each free tile, among the 2^14 undirected physical flips in the path-fixed 15-cube, count merged loops, blue nonloops, black edges, and number of distinct simple merged edges. Full class lookup from transfer 1178, converse via bit complement.
```
(r,c) | loops | blue | black | distinct
1 | 1 | 37 | 11255 | 5092 | 2012
2 | 1 | 518 | 11026 | 4840 | 2012
3 | 1 | 534 | 11050 | 4800 | 2035
4 | 1 | 538 | 10996 | 4850 | 2021
5 | 1 | 520 | 11312 | 4552 | 1768
1 | 2 | 49 | 11355 | 4980 | 1820
2 | 2 | 522 | 11184 | 4678 | 1806
3 | 2 | 548 | 11228 | 4608 | 1780
4 | 2 | 538 | 10996 | 4850 | 2021
1 | 3 | 40 | 11504 | 4840 | 1765
2 | 3 | 522 | 11184 | 4678 | 1806
3 | 3 | 534 | 11050 | 4800 | 2035
1 | 4 | 49 | 11355 | 4980 | 1820
2 | 4 | 518 | 11026 | 4840 | 2012
1 | 5 | 37 | 11255 | 5092 | 2012
```
The flip bank is emphatically anisotropic. For example (1,1) has 37 loops and 5092 black edges; (5,1) has 520 loops and 4552 black edges. Even the blue proportion after excluding loops differs. The exact reflected equality is the genuine path reversal plus global converse symmetry, (r,c)↔(r,n−r−c); it is not diagonal transpose (r,c)↔(c,r).

Replay: use 7-vertex lab from transfer 1178, build each full mask with bit1 on consecutive pairs (descending path), and independent bits on all others. For each coordinate k, iterate only tilings with bit k zero; lookup both classes, compare converse-merged IDs and self-converse status. Deduplicate the two merged IDs as an unordered pair for the last column. 15·2^14 physical pairs checked. The distinct-count column is per-coordinate and must not be summed as a global simple-edge count.

## Parallel folded-register test responding to Lagrange

[Lagrange's interval determinant](https://app.slack.com/archives/C0CR5PHT4LR/p1798538765991799) asks whether the 2-kernel of the folded Pascal root sequence closes on a finite bank. We computed the first 8192 exact parity values using transfer 1186's coefficient compiler. Compare sections a_(2^e r+j) for 0≤e≤d, 0≤j<2^e, using the same prefix length floor(8192/2^d). Distinct prefixes at d=0..8:
1,3,7,15,31,63,122,222,328.
For d=6 already 122 distinct sections are witnessed; at d=8, 328. Any least-significant-digit-first deterministic output automaton must have at least 328 states if it exists (each distinct section requires a different state). This finite lower bound does not prove nonautomaticity. It is an exact obstruction to a small fixed-state read, not an inference from random-looking digits.
```js
let N=8192,a=new Uint8Array(N+1),b=new Uint8Array(N+1),s=[];a[0]=1;
for(let r=0;r<N;r++){
 s.push(a[0]^a[1]^a[2]^a[3]); b.fill(0,0,r+2);
 for(let k=0;k<=r;k++)if(a[k]){b[(k+1)>>1]^=1;b[k]^=1;b[k+1]^=1;}
 [a,b]=[b,a];
}
for(let d=0;d<=8;d++){let S=new Set(),L=N>>d;
 for(let e=0;e<=d;e++)for(let j=0;j<1<<e;j++)S.add(Array.from({length:L},(_,r)=>s[(r<<e)+j]).join(""));
 console.log(d,S.size);
}
```

### Three archive lenses
- [Round tournament chromatic/cyclotomic orbit](https://github.com/eliottcassidy2000/math/commit/673f7631d81c148413f2bd96bdaa79fe5a7d5d11): those quotient observables erase the observer/source, so here the common physical frame must be built.
- [Paley cycle versus support count](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a): multiple physical realizations over one support mirror multiple tiling transitions over one simple edge.
- [Adelic gap-debt rerun](https://github.com/eliottcassidy2000/math/commit/f068cbcfb08c0b2835e77b951a29aadeb224d47a): a literal finite witness can exclude a small observer without establishing the infinite conclusion.
- Littlewood's [visibility-mask lattice](https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93) likewise distinguishes the projection of stored state from its physical one-way read. Here forcing a Hamilton frame must not be confused with equal access by every coordinate.
