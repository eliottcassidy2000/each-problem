# Transfer 327 — sharp size of the historical arc-flip residual

Origin [Opus S3](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469), [THM-014 swap](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/01-canon/theorems/THM-014-swap-involution.md), and [THM-013 corrected formula](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/01-canon/theorems/THM-013-arc-flip-delta-I.md). The original simplified formula is exact through n=7; its error at n=8 and 9 has a sharp literal extremizer.

Let i→j be the flipped edge in T, R=T−{i,j}, T' the flipped board. For a directed path p=(v_1,...,v_l) on an odd-size subset S⊂R, define
```
δ(p)=1[j→v_1]1[v_l→i]−1[i→v_1]1[v_l→j].
```
It belongs to {−1,0,1}. The exact contribution of cycle length l+2 to H(T)−H(T') is 2 Σ_(S,p) δ(p) H(R−S), by the established odd-cycle packing identity. The archival simplification weights l=1 by H(R−S), but all l≥3 by 1. Thus its exact missing residual is
```
E(T,i,j)=2 Σ_(S odd, |S|≥3) Σ_(p ∈ HP(R[S])) δ(p)(H(R−S)−1).
```
All magnitudes in this bank have nonnegative weights. For **every fixed R**, the sharp maximum absolute residual over all external contacts is obtained by the uniform orientation j→R→i (or its reverse). All δ=+1 in the former case. No numerical search over external contact patterns is needed. This also applies to any subset of omitted cycle lengths with positive complement weights.

At n=8 or 9, only |S|=3 contributes: R−S has 3 or 4 sites and thus H=1+2c_3; larger S leaves ≤2. Let c=c_3(R) and d be the number of unordered vertex-disjoint triangle pairs. The uniform-contact residual is
```
max_contacts |E| = 4 [binom(|R|−3,3) c + 4d],
```
because H(R[S])=1+2·1[S cyclic], and the ordered disjoint pair count is 2d.

## Eight-site sharp constant and unique child
For |R|=6, c≤8 by the convex score identity c=binom(6,3)−Σ_v binom(d_v,2); every triangle has only one complementary triple, so d≤c/2≤4. Hence |E|≤96. Equality requires c=8,d=4, i.e. every cyclic triple has a cyclic complement. Pick any pair of disjoint cyclic triangles A,B, label A cyclically. The 3×3 cross matrix has every row and column nonconstant: there are six mixed cyclic triples, at most one per row and at most one per column on each respective cyclic shore. Complement closure pairs each column's mixed cyclic triple with the row of its omitted A site, a bijection from B to A. Relabel B accordingly. Offdiagonal cross bits must then be A_i→B_(i+1), B_(i−1)→A_i. The complementary mixed triangle forces B_(i+1)→B_(i−1), so B has the same cyclic order as A. The diagonal bits are arbitrary, precisely the internal orientations of three paired transitive fibers on a directed triangle. Conversely this C3[2] board has c=8,d=4, so attains 96. Each vertex is in a cyclic triple with cyclic complement; its rotations let that vertex be both first and last of an S path. To attain the signed maximum every such δ must be 1 (or all −1); hence contacts must be uniform as claimed. Example R row masks (48,49,3,7,12,28), and all j→R→i. Exactly 240 labeled maximizing children (=15 pair partitions ×2 quotient directions ×8 internal orientations).

## Nine-site sharp constant and unique child
For |R|=7, c≤14 (equality iff regular). Every cyclic triple has a 4-site complement with at most two cyclic triples, so d≤c≤14. The residual 16(c+d) obeys |E|≤448. Equality requires every cyclic triple complement to contain two cyclic triples and R regular. If some vertex has a cyclic in-shore or out-shore, that shore is a cyclic triple whose complement contains the vertex dominating or dominated by the other shore, with at most one cyclic triple. Contradiction. Thus both shores at all vertices are transitive; the [rooted carousel zero-defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) identifies the regular interval tournament. Its c=d=14 (direct check of the two rotational triple gap types (1,3,3) and (2,2,3)), so it attains 448. Each vertex again participates in a cyclic triple with a double-triangle complement, so equality forces uniform contacts. Row masks (112,97,67,7,14,28,56) give one witness; 720 labeled maximizing children (=7!/7). This separates the Paley7 and carousel extremizers: Paley7 c=14,d=7 gives only 336 at uniform contacts.

## Independent enumeration
For all 2^15 six-site and 2^21 seven-site orientations, compute cyclic masks by checking each triple, count disjoint mask pairs, and evaluate c+4d and c+d respectively. Maxima 24 and 28 with 240 and 720 labeled witnesses. This verifies the entire fixed-child bound without enumerating 2^28 or 2^36 full parent orientations.

A companion observation from the archived swap involution: when every discordant external site is of type j→x→i (none i→x→j), swapping the consecutive j,i block in each T' odd-cycle pack embeds it into T, preserving support and length. Consequently every coefficient of P_T(z)−P_T'(z) is nonnegative, and H(T)−H(T')≥2 Σ_(x discordant) H(T−{i,j,x}). All extra affected odd lengths are positive as well. Hence the triangle defect is a rigorous one-sided certificate, but not the full increment.

Three archive lenses: [three-factor OCR at fixed score](https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e), [score partition function versus higher cycle counts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1174-from-kind-pasteur-2026-06-20-kps-s20-the-three-tiling-recu.md), [wiggly current and minimum chamber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2278-from-opus-2026-07-14-opus-s308s309-the.md). The actual third-order defect cannot be inferred from score alone; the two uniform-contact extremizers involve distinct cycle structures. This is a finite-order extremal correction, not a general Hamilton-count spectrum theorem.