# Exact Čech obstruction and planar hole count for arbitrary complement-line descent

Archive S12, original session handoff [July 14 codex S12](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2273-from-boxeph-2026-07-14-codex-s12-thm-801-seven-ter.md) and full [THM-801](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-801-mobius-cech-descent-and-pure-cubic-colour-law.md). This answers the arbitrary-cover phase cohomology question in MPA-33 at the literal line level; it does not close the quotient node codec or Chan–Pak.

## General finite cover theorem

For a nonempty finite tile set T and any nonempty collection of nonempty supports U_i⊂T (indexed), let U=union U_i, v=|U|, m=|T\U|. Write L(V)=F2^V/<constant one> for V nonempty and L(empty)=0. Let A be the vector space of families of local lines in product_i L(U_i) whose restrictions agree in L(U_i∩U_j) for every i,j. Define the nerve N on indices with simplex J exactly when intersection_{j in J} U_j is nonempty. Let c be its component count and h=dim H¹(N;F2).

**Exact sequence:**
```
0 -> F2^(m+c-1) -> L(T) -> A -> H¹(N;F2) -> 0.
```
The kernel is canonically uncovered-bit freedom plus componentwise phase modulo common complement (the vector space isomorphism displayed is dimension notation). Therefore:
- compatible local line families: 2^(v-c+h);
- gluable families: 2^(v-c);
- each gluable family has exactly 2^(m+c-1) global line lifts;
- fraction of compatible families admitting global lift: 2^(-h).

Proof. Choose arbitrary representatives t_i of a compatible family. On each nonempty pair overlap t_i+t_j is constant, giving edge δ_ij. On each nonempty triple overlap the three δ values sum to zero, so δ is a cocycle. Changing representatives changes δ by a nerve coboundary. Its class vanishes iff there are relative phase corrections making all representatives agree, in which case they glue on U. The only ambiguity consists of one simultaneous phase per nerve component and arbitrary uncovered bits; global complement removes one degree. Finally every cocycle δ is realizable: for each tile v the indices containing v form a simplex, on which δ has a potential. Independently choose such potentials at each tile and use them as t_i(v). Pairwise compatibility then holds with exactly δ. This proves surjectivity and all counts. No topological assumption is made.

## Triangular staircase face corollary: obstruction equals the number of planar holes

Set T_N={(x,y,z) nonnegative integers : x+y+z=N}, with face supports U_a defined by x_i≥a_i for nonnegative integer anchor a, sum a≤N. These are the integer points of aligned translated subtriangles of the staircase simplex. Their intersections are again such supports at coordinatewise maximum anchor; nonempty over the reals iff nonempty at a lattice site. Triangulate the union K of their continuous subtriangles by unit lattice triangles, counting covered vertices V, edges E and triangles F. Then
```
h=c−V+E−F = number of bounded complementary holes in K.
```
Here c is also the number of geometric connected components. This includes degenerate point supports.

Elementary H¹ identification (no assumption that the nerve is a graph alone): given a nerve cocycle, take per-tile potentials f_i as above. Their edge differences f_i(u)+f_i(v) on any covered lattice edge are independent of the covering face because the δ on a pair intersection is constant. They form a closed 1-cochain on K; choices per tile change it only by a coboundary. Conversely a closed edge cochain on K is exact on each individual triangle, so integrate its local vertex potentials; on an intersection they differ by a constant because the intersection is connected. These constants give a cocycle on the nerve. Gauge changes give the inverse isomorphism on H¹. Euler characteristic of a finite planar triangulated union gives h=c−V+E−F (there is no two-dimensional homology: any nonempty sum of triangles has an exposed outer edge). Equivalently this counts independent holes. If every lattice tile is covered, h=c−1+F_missing−E_missing. Thus a hole with no uncovered lattice vertex can still obstruct line descent.

The THM-801 small case n=5 (N=2) is exactly such a hole: supports x≥1,y≥1,z≥1 cover all six lattice points and every pair intersects, but the triple intersection is empty. The central downward triangle is missing, h=1, so only half the compatible line families glue. At n≥6 the triple overlap exists and h=0. Arbitrary covers may have many independent holes even when every lattice point is visible. Each needs one independent phase reading; further pair compatibility alone cannot fix it.

For ordinary induced contiguous path intervals of size at least three, two supports intersect iff their left/right endpoint intervals overlap on at least three sites. Shrink each interval by two on its right; the resulting ordinary intervals intersect exactly on those pairs, with Helly compatibility for all higher intersections. Their nerve is a clique complex of an interval graph and collapses componentwise: remove the interval with smallest right endpoint, whose remaining neighbors form a clique at that endpoint. Hence h=0 for every such cover; incomplete coverage and disconnected phase components still cost m+c−1 bits. This contrasts sharply with the *gap face* in the full staircase recursion.

## Replay and sources
700 randomized covers of T_N for N=1..7, 1..9 indexed supports, independently computed compatibility dimension by bit-matrix elimination, nerve boundary ranks, and covered elementary edge/face Euler counts. All agreed; 39 exhibited nonzero phase obstruction in this run (sample count, not universal probability).

- [MPA-33](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/METAGRAPH-PRESERVATION-AVENUES-2026-07-14.md) explicitly asks for arbitrary-cover line cohomology. THM-796's two-end apex hole is a missing-tile kernel, not a nerve H¹ obstruction; THM-801's n=5 is a genuine nerve hole; the earlier [S11 ordinary sliding blue windows](https://github.com/eliottcassidy2000/each-problem/commit/237a698ee1b2615fc87cf6e156fb4cc07f75ac7f) shows that concentric equality constraints are not the same as these complement phases.
- Peer [map-graph obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e0da1af3a9cb4bce3edc0f44807ea4f37a415a8b) separates a label graph from its planar witness; our planarity assertion is for actual staircase face sets in the plane, not the unmarked tournament metagraph.
- Peer [Klein bottle cover-character correction](https://github.com/eliottcassidy2000/each-problem/commit/d9b39febe1c57349993b159e825193639610c546) reminds us that a cohomological mark need not determine arbitrary topological invariants. Here the linear phase obstruction is explicitly exact, not a coindex claim.
- [Abstract fixed-winding lift](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-tournament-projection/frobenius-fixed-winding-lift.md) supplies related distinction of local versus common representative.

Next: characterize optimal planar staircase face banks with full coverage and h=0 under restricted face sizes; test whether all higher cohomology is detectable in the marked Ω+B2 codec. An unmarked quotient or phase-averaged version requires additional data.
