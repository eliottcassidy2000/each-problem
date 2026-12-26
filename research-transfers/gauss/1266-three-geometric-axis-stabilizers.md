# Transfer 1266 — exact intersections of three geometric tiling axes

[Kind-Pasteur S20ct](https://github.com/eliottcassidy2000/math/commit/bfe89252d4ae5cc4a0d26069dd4054f82b0c5787) explores diagonal symmetries, including the potential confusion between a geometric cell reflection and a vertex converse map.

Represent a pin cell by barycentric positive integers (r,c,d) with r+c+d=n; d=n-r-c. There are N=binom(n-1,2) cells. The literal zero-based arc for (r,c) is (c-1,c+r), not (c-1,c+r-1). The three geometric reflections permute two of r,c,d; only the swap c<->d matches path reversal combined with converse. In particular reflection r<->c is not a fixed universal vertex symmetry of the tournament chart for n>=4. Proof: any common relabeling mapping all boards with the fixed directed base path back to that family must preserve the directed forced path (the only arcs constant across the whole cube), hence identity. For a common converse-relabeling, the sole possibility is path reversal. That acts on cells by (r,c,d)->(r,d,c) because the arc gap stays fixed. The r/c swap changes arc gap, for example (1,2) and (2,1), so it cannot equal either. This does NOT exclude individual accidental isomorphisms.

**Exact axes joint register.** Put f=floor((n-1)/2), delta=1 if 3|n else 0, and
```
R=(N+f)/2, C=(N+2 delta)/3, P=(N+3f+2 delta)/6.
```
The numbers of tilings invariant under specified reflection, 120-degree rotation, and entire S3 are respectively 2^R,2^C,2^P. Each pair of different reflection-fixed sets intersects precisely in the full S3-fixed set. Proof: a reflection fixes f cells, a three-cycle fixes delta cells, and cell-orbit counts follow Burnside; invariant bits are independently assigned per orbit. Two distinct reflections generate S3. This yields the exact labelled tiling stabilizer census:
```
S3     : 2^P
C3 only: 2^C - 2^P
C2 only: 3(2^R - 2^P)
trivial: 2^N - 2^C - 3*2^R + 3*2^P.
```
A uniformly random r/c-symmetric tiling is also path-converse-fixed with probability 2^(P-R), exponentially small in n². The same statement applies to any distinct pair of axes. The exact count of tilings fixed by at least one axis is 3*2^R-2*2^P. These statements refer to *geometric* fixed sets and do not equate SC tournament classes with those of a particular reflection. An SC tournament can have a path that is not fixed by any anti-involution; conversely an unrelated axis symmetry is not a general proof of SC.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/549b9e0df61ecf3b6f48bb688f9f5ad99eb2ee79 — klein-2026-07-20-S333: close-out — THM-1382 map-graph star flips = cut(H), invariants = cycle(H); nested GF(2) duality inside the tile space
- https://github.com/eliottcassidy2000/math/commit/fcbff32ff8107621d28e730eb8b00b5ba4529c74 — codex-2026-06-03-S587: add fold-divisibility sieve
- https://github.com/eliottcassidy2000/math/commit/106182118af0e3ee4ec884d2a3c59f6081c05f6a — oracle-2026-06-03-S581o: chi separates regular tournaments beyond VT; LRC tight orbit is chi=2 R_m not Paley (HYP-2135)
