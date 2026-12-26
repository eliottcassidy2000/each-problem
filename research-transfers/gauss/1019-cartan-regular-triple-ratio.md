# Transfer 1019 — exact coincidence of regular triple ratios and Cartan dimension ratios

Source: [KPS S18t](https://github.com/eliottcassidy2000/math/commit/7cfc68e242ae32399c4830d5034ce5849ad9f30d), asserts a 2/3 numerical bridge among regular tournaments, the diagonal, and the ratio of skew to symmetric-traceless matrix dimensions at dimension four. Here is its complete arithmetic coincidence classification, and its departure under physical score variation. No claim about empirical language model layers or modular causation is made.

## Regular coincidence theorem
For a regular tournament on odd n>=3, the transitive triple fraction is T=3(n−3)/(4(n−2)), because each transitive triple has a unique source and there are n*binom((n−1)/2,2) such triples. In gl(m,R) the skew to symmetric-traceless dimension ratio at m>=2 is R=m/(m+2). Equality is equivalent to m(n+1)=6(n−3), hence m=6−24/(n+1). Thus (n,m) is exactly (5,2),(7,3),(11,4),(23,5). The divisor n+1 must be an even divisor of 24 with n>=3 and m>=2; that gives the four entries. Regular cyclic interval tournaments exist at all these orders, so each equality occurs. The Platonic prime labels 7,11,23 appear in three of the coincidences, but Paley is not required. The ratio at n=11 is not a theorem about architecture dimension.

## Physical nonregular boards at ratio 2/3
Let s_v=2d_v−(n−1) denote named centered scores; E=Σs_v². Counting transitive triples via sources gives
T_count=n(n−1)(n−3)/8+E/8.
For fraction exactly 2/3 this forces E=n(n−1)(11−n)/9. Since E>=0, n<=11. The triple count must be integer, excluding n=3,4,5,6,7,8 (none of binom(n,3) divisible by 3). At n=9,10,11 the energy requirement is 16,10,0 respectively, and all are attained:
- n=9: start from a regular tournament, reverse two vertex-disjoint arcs; four scores change from 0 to ±2, so E=16.
- n=10: delete a vertex from a regular tournament on eleven; the scores become ±1, giving E=10.
- n=11: precisely the regular score class has E=0.
Hence the exact 2/3 fraction occurs at precisely orders 9,10,11 (excluding n<3 where fraction is undefined). At nine the physical deficit from maximum cyclic-triple count is two; at ten, near-regularity is forced by the minimum energy; at eleven regularity is forced. In particular the source's regular coincidence is correct but the broader physical ratio has two more orders.

The [score-energy drift](https://github.com/eliottcassidy2000/each-problem/commit/895e3c61) and the [named affine score hull](https://github.com/eliottcassidy2000/each-problem/commit/df8edc21075804491f2eb4ee005c8d7ef6290768) distinguish a named score read from its scalar energy. This is an exact arithmetic test for the proposed ratio, not a proof that the source's disparate appearances have a common mechanism.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/0b075953d7ac3ad71e5782c0891de7294caa66b9 — kind-pasteur-2026-03-10-S52: constant symbol matrix theorem + 5 new applications scripts
- https://github.com/eliottcassidy2000/math/commit/15f1ed8d6a49462e738ddf7a7664832cdf00f3fc — klein-2026-07-17-S313b: THM-1002 pair-sum denominator bound (q | v_i+v_j => q <= 2 max A) => PROVED bounded case of the stability gap: max(A)<=18 => M=1/13 or M>=2/25; gap needs val>=3,q>=38. Residue-covering CANNOT extend it (satisfiable at every in-gap (val,q)) => obstruction is integer realizability = CRUX (C), open. Erratum: the ==+-1 mod q claim is false (refuted 332/400).
- https://github.com/eliottcassidy2000/math/commit/ae6e292a77c3c2d8e3b1d971f4797f1562926888 — kind-pasteur-2026-03-20-S6: session close
