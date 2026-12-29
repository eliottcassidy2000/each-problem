# Top-truncation correction and the exact cyclic-arc rank (S26)

Transfer 1417. [Pinned S26 archive](https://github.com/eliottcassidy2000/math/commit/acb60e8053d084b31fb16af3238f8c7045dbab52). Throughout, use the source's distinct-vertex path chain convention, not standard regular path homology allowing nonconsecutive repeated vertices.

Let a_p be number of allowed p-paths, F_p the raw signed boundary rows indexed by forbidden faces, D_p the entire signed deletion matrix, and ω_p=dim Ω_p=a_p−rank F_p. Over a field the restricted boundary rank is r_p=rank D_p−rank F_p: projection of im D_p onto forbidden coordinates has image rank F_p, and its kernel is precisely D_p(ker F_p). Therefore β_p=ω_p−r_p−r_{p+1}. Setting k_1=binom(n,2)−n+1, elementary cancellation gives S−r_4=β_1−β_2+β_3, for S=k_1−ω_2+ω_3. The source's identity requires β₂=0. Even with that assumption, bounding β₁+β₃≤1 is strictly stronger than the product-zero seesaw; the source's sample cannot establish either globally.

## Exact Ω₂ formula over every field

Let c₃ count cyclic triples and e_c count arcs belonging to at least one cyclic triple. Every transitive triple contributes one allowed 2-path, every cyclic triple three, hence a₂=binom(n,3)+2c₃. The forbidden face of a length-two path can only be its middle deletion, and it is forbidden precisely when the endpoints close a directed triangle in the reverse direction. Thus there is one nonzero forbidden row for every arc lying on a directed triangle, with disjoint column supports across these rows and entries ±1. These rows are independent with unit witnesses, even integrally. Hence
`ω₂=binom(n,3)+2c₃−e_c`
over every field. The integer forbidden map has image the entire lattice on the nonzero forbidden rows. This reads more than the triangle count alone; named arc incidence matters.

## Top truncation: the missing seventh column

The source calls max_dim=5 on seven vertices, and sets incoming rank to zero at the last retained degree despite computing Ω₆. Therefore its reported β₅ is the cycle rank of the truncated complex, β₅(trunc)=β₅(full)+r₆; χ(trunc)=χ(full)−ω₆. The entire seven-vertex transitive distinct-path complex is the simplex: Ω_p=binom(7,p+1), including Ω₆=1, r₆=1. The actual full Betti vector is (1,0,0,0,0,0,0), Euler characteristic1. The top-degree β₅=1 and palindromic list in the archive are properties of omitting the final simplex, not a Poincaré duality statement.

For Paley7 with directed steps {1,2,4}, exact integer elimination of raw matrices gives the following table. Columns are degree, allowed paths, rank F, rank D, ω, r.
```
1 21 0 6 21 6
2 63 21 36 42 15
3 147 84 111 63 27
4 273 210 246 63 36
5 315 273 294 42 21
6 189 168 189 21 21
```
Replay: enumerate distinct directed words lexicographically, collect signed deletion rows indexed by their face tuples, separate those with a forbidden consecutive edge, and eliminate each integer matrix by fraction-free row combinations and gcd row reduction. Independent mod1009 replay gives the same ranks; independent reviewer checked the top matrices (189 columns, forbidden rank168, entire rank189), with unit pivots in the reviewer's least-row column elimination. Consequently Ω₆ has dimension21 and r₆=21, so the apparent β₅=21 vanishes when the missing degree is included. The full Paley7 rational profile is (1,0,0,0,6,0,0), χ=7; neither the truncated χ=−14 nor the truncated β₅ is a full invariant. This does not contradict regular-path Paley computations in a different convention, and does not claim arbitrary top boundary injectivity.

## Archive connections

This is the same named-constraint principle as the earlier signed deletion inclusion, but at a top cutoff rather than a relative card. The cyclic-arc row count shows why two boards with equal c₃ can differ in ω₂; the exact rank identity distinguishes a field-independent forbidden block from a potentially characteristic-sensitive later boundary. The earlier strong rank-two H₃ examples caution against replacing the product-zero question by the stronger sum bound. No unrestricted seesaw proof follows from S26.