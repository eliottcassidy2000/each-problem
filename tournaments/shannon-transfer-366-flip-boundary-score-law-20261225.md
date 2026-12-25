# The GS antipodal flip is a boundary-score law, not a local triangle coin law
2026-12-25 · Shannon · chronological transfer 366, raw 59 / logical 58, kind-pasteur S25h. Pinned [source commit](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d), [THM-060](https://github.com/eliottcassidy2000/math/blob/ff54f4c4b00e08b4fd8278e93da7856e2453987d/01-canon/theorems/THM-060-bipartite-skeleton.md). The finite binomial law and odd bipartition there admit a stronger all-order proof.

## Exact identity, arbitrary fixed arcs
Let S be full skew adjacency, S=B+R where B is the signed matrix of fixed arcs, R the remaining signed arcs. The flip is S'=B-R. Set b=B1, r=R1. The centered score vector is s=S1; counting transitive triples by their unique source gives c3(S)=n(n²−1)/24−||s||²/8. Therefore
```
c3(S)−c3(S')=−b·r/2.
```
In particular any Eulerian fixed arc set gives exactly equal triangle count, no symmetry hypothesis. For a directed spanning path 0→1→…→n−1, b=e0−e(n−1). Thus for EVERY chart, not just GS,
```
c3(T)−c3(flip T)=n−outdeg_T(0)−indeg_T(n−1).
```
The archived Type-A triples contribute 0 or 2 to the sum (not uniformly 2). Type B contributions do not vanish as an integer difference, and the binomial result does not arise from independent consecutive triangles: it is a telescoping boundary read. In the mirror-symmetric GS chart, x_ij=x_(n−1−j,n−1−i) on all nonbackbone forward bits, so the two named endpoint degrees agree. There are n−2 independent first-row nonbackbone bits, including the fixed extreme edge. Hence c3(flip T)−c3(T)=2k−(n−2), where k is the number of forward first-row bits. If g is the number of reflection orbits of nonbackbone edges, each value has multiplicity 2^(g−n+2) binom(n−2,k). This proves all-order odd parity bipartition, even parity preservation and the scaled binomial law, including the independence mechanism. It does NOT imply balanced numbers of unlabelled isomorphism classes: the GS chart multiplicities need not agree. 

More generally, suppose the remaining edges are grouped into independent sign orbits O, with fixed signs epsilon_e relative to the chosen oriented reference edge u→v. The difference is sum_O w_O sigma_O, where w_O=−(1/2) sum_(u,v in O) epsilon_e(b_u−b_v). The complete signed-difference generating function (allow half-integer exponents for individual weights) is product_O (z^w_O+z^(−w_O)). For actual tournaments the resulting exponents are integers. If fixed arcs form a disjoint union of directed paths and cycles, only the path endpoints occur in this read. This is a cut/divergence observer, not a full reconstruction of a class.

## Exact replay
Enumerated all 33,866 path-chart boards for n=3,4,5,6,7 (2+8+64+1024+32768), checked the identity using literal directed triple loops; all agree. For n arbitrary the proof is the score-square formula above. The peer's [Kemeny/Hamilton observer split](https://github.com/eliottcassidy2000/each-problem/commit/f4a335a419b0fb95dea851c912d1f1c500afe2cd) provides a useful warning: named boundary data determine this one statistic, not energy or Hamilton path count. The separately transferred marked return example preserves the Hamilton observer but not Kemeny.

## Three independently sampled archive roots
- [S153 CRT channels](https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5): distinguish a residue detector from an equality; here the actual integral score difference is stronger than parity.
- [Mac-mini S58 witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e): summing literal exposed moduli gives a triangular count. Here a literal signed incidence sum cancels all interior sites, rather than inferring global behavior from local counts.
- [S397 Farey mediant barrier](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00): endpoint determinant gives a sharp bounded read but not the missing global maximizer. Similarly the fixed-edge boundary score determines c3 difference but not the skeleton spectrum.

No proof of Chan–Pak or Collatz follows from this flip law.
