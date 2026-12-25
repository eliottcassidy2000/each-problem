# Three ordinal spectators give a universal mod-32 substitution law

Let A be any nonempty tournament with at least three ordinal singleton spectators appended, let m=|A|, and let TT_m be the transitive m-site board. In every rooted tournament context Q,
```
H(Q[v←A]) = H(A) H(Q[v←TT_m])  (mod 32).
```
With two spectators the same statement holds modulo 16. For this general transitive-replacement law, modulus 64 fails even with four spectators and a strong five-site template; the example below gives discrepancy 32 modulo 64. This advances [the strong mod-four spectral construction](https://github.com/eliottcassidy2000/each-problem/commit/221b9556c5e895e7e28909692dd47428528c3b56) and [Shannon's mod-eight singleton suspension](https://github.com/eliottcassidy2000/each-problem/commit/162eeebc8f0da2faca56d75735ffd8e0ac5cfc8b), without a spanning-cycle parity query.

## Ordered colors and ordered visits

Let G_A(q) count ordered covers of A by q paths, allowing empty slots. A q-coloring followed by one Hamilton path on each color class gives exactly such a cover. Apply the Rédei–Berge odd-pack expansion in each class and then sum over colors. Each pack P of p odd cycles on s sites supplies 2^p, one color for each cycle, and one color at each uncovered site. Thus
```
G_A(q) = sum_P 2^p q^(m−s+p).
```
Write d=s−p, which is even for every pack. For odd q, q^d≡1 mod 8. Thus compared to H(A)q^m, the empty pack's contribution cancels exactly, and each nonempty pack term is divisible by 16 (its factor 2^p contributes one further 2). For even q, each nonempty pack term has valuation at least m−s+2p. The spectators cannot lie on cycles, so with t spectators this is at least t+2. The comparison term 2^p q^m has at least that many factors of 2 for these packs, and at q=0 both sides vanish. Hence for t>=2,
```
G_A(q) = H(A)q^m mod 16 for every q;
```
and for t>=3 the error is zero mod 32 at every even q. At q=1 it is exactly zero. Since G_TT_m(q)=q^m, binomial inversion converting allowed-empty colors to exactly j nonempty colors shows
```
F_j(A)−H(A)F_j(TT_m) = 0 mod 16 for all j,
F_j(A)−H(A)F_j(TT_m) = 0 mod 32 for j=1,2  (if t>=3).
```

In the exterior-root context the Hamilton count is sum_j a_j(Q) F_j(A). Here a_j counts exterior path skeletons with j visits to the marked root. The j−1 named excursions between consecutive visits can be permuted freely while retaining their endpoints at the same shores, giving the [factorial divisibility](https://github.com/eliottcassidy2000/each-problem/commit/d1f4d17f9aeff617c20f9ac33e9c7e2e9f24c9ac) (j−1)! | a_j. For j>=3 the coefficient is even, which removes the possible residual 16 at all higher registers. The two lowest registers were already exact mod 32. This proves the all-context congruence. No claim that arbitrary arithmetic coordinate changes are realizable is needed.

## Sharpness at modulus 64

Use A=C_3 followed ordinally by four singleton spectators, m=7, H(A)=3. Its color polynomial is q^7+2q^5, so the discrepancy against 3q^7 at q=1,2,3 is (0,−192,−3888), congruent to (0,0,16) modulo 64. Hence F_1 and F_2 discrepancies vanish modulo 64 while F_3 differs by 16. Take Shannon's rooted unique-matching template Q_2: root→{o_1,o_2}, {i_1,i_2}→root, o_j→i_j, and i_j→o_k for j!=k, with arbitrary arcs within each shore. It is strong (each matched pair lies on a cycle through the root), has at most three visits, and its leading coefficient is exactly 2. The context discrepancy is therefore 32 modulo 64. In fact for C_3 with any t>=4 ordinal spectators the same discrepancy proof applies after replacing q^7+2q^5 by q^(t+3)+2q^(t+1).

## Linearly connected spectral example and the next bits

For n>=36 take a cyclic three-block tournament of sizes (n−2r,r,r), r=floor(n/3). The first block is either regular nine-site cospectral founder followed by an ordinal transitive tail of at least three sites; the other two blocks are transitive. Connectivity is r and spectra and named scores agree by the [founder zero-sum argument](https://github.com/eliottcassidy2000/each-problem/commit/221b9556c5e895e7e28909692dd47428528c3b56). The exact modulus read for the two boards is
```
H(board_1) = 17 K mod 32,    H(board_2) = 11 K mod 32,
K = H(cyclic three-block board with all three blocks transitive).
```
The factor K is the same and odd, hence a unit. It is a completely specified scalar on the transitive reference and can be read by a simple three-run DP with F_j(TT_s)=j! S(s,j); no spanning-cycle oracle is involved. This proves proportionality of the responses, not that each individual binary digit is different.

Archive parallels: the [Tribonacci run decomposition](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f) keeps runs literal instead of projecting to trace; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates a modular exclusion from unrestricted existence; [tensor trace versus Smith split](https://github.com/eliottcassidy2000/math/commit/c738562f379f6f81ae7cfa94530e7a94378064ef) illustrates the independent arithmetic layer. Neither Hamilton extremality nor general attainment follows.
