# Exact marked anti-involution incidence polynomial for the tournament tiling cube

Archive rotation 2814, codex S8, July 14 2026. [THM-781](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-781-hamiltonian-path-inverse-metagraph-fibre.md) gives the fibre HP(T)/Aut(T); [RARE.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_reflected_converse_20261129/RARE.md) gives two leading asymptotic terms for rare self-converse black flags. We sharpen its raw marked incidence count exactly (not the unmarked count of isomorphism classes).

Take n=2m+e, e in {0,1}, and an involution rho on the n ordered sites with m transpositions and e fixed sites. Let A(rho) be the number of unordered pairs of distinct consecutive path edges exchanged with their increasing orientation preserved by rho, and B(rho) the number exchanged with increasing orientation reversed. An edge whose endpoints are swapped by rho is not counted in B: its singleton edge orbit needs no relation. Let I_n=n!/(2^m m!) be the number of these involutions, I_0=1.

**Joint polynomial theorem**
```
sum_rho X^A Y^B =
sum_{k=0}^m I_{n-2k} [z^k]
 (1 + sum_{u>=1} [(X-1)^u+(Y-1)^u] z^u)^(m-k)
 (1-(Y-1)z)^(-e).
```
All symbols are formal, so the extraction is finite.

Proof: expand X^A Y^B by choosing a subset of distinct path-edge exchange events, giving weight X−1 per selected ascending event and Y−1 per selected descending event. Take the union of the path edges in selected events. Its connected components are consecutive intervals of sites (including isolated sites) invariant as a family under rho. A nontrivial component is matched to a distinct interval of equal size, order-preservingly or order-reversingly, or maps to itself by reflection. The latter must be odd-size, since the central edge of an even interval would be singleton under rho and cannot belong to the union. An interval mapped to itself increasingly would fix all its sites and hence can only be one site. Since rho has at most one fixed site, only one odd reflected component is possible. Compress each component to a site; each selected event removes two sites. With k selected events this gives an allowed involution on n−2k sites. Conversely expand each of its m−k paired sites to two intervals of length u+1 with u selected exchange events: choose increasing or reversing map for u≥1 with weights (X−1)^u or (Y−1)^u; for u=0 there is only one expansion. Expand the optional fixed site to length 2u+1 with u descending events. These expansions are uniquely reversible, also when consecutive selected components touch at an unselected edge. Counting proves the formula.

**Corollary: exact signed cancellation of path constraints.** In a random labelled tournament conditioned to contain the increasing Hamiltonian path, rho can be an anti-automorphism iff A=0; every two-edge nonspine orbit then requires one binary constraint unless both edges are fixed by the path (the B events). A singleton orbit is automatically allowed. Thus its conditional probability is 2^(-K+B), K=(binom(n,2)−m)/2. The expected number of anti-involutions of this random fixed-path tiling is 2^(-K) W_n, where
```
W_n = sum_{k=0}^m I_{n-2k} [z^k]
 ((1+z^2)/(1-z^2))^(m-k) (1-z)^(-e).
```
The ascent and descent terms cancel exactly for odd expansion depth on each paired interval. This resolves the interaction of named spine constraints in the raw incidence count; it does not assert uniqueness of the reversing involution or give an exact unmarked self-converse fibre count. The probability formula also proves the reversal rho(i)=n−1−i maximizes the conditional probability among fixed named anti-involutions, because B≤floor((n−1)/2).

Direct enumeration n=2..15 checked every admissible involution and the coefficient formula (including more than two million at n=15). W_n: 1,4,3,19,17,130,117,1135,1037,12166,11259,154981,144857,2287852. These are weighted incidences before division by 2^K, not metagraph node counts. The expansion yields nonnegative W_n coefficients despite inclusion-exclusion.

## Archive bridges and next obligation
- THM-582 anti-palindromic Hamiltonian path parity, THM-647 anti-Rédei and THM-4731 twisted-Burnside line pairing distinguish a path witness, a normalized fixed tiling and a merged isomorphism class. The formula lives at the first two levels only.
- The old path-complement rare-event theorem RARE.md bounds multiplicity by automorphisms; an elementary improvement: any orbit of size s has its induced tournament regular, hence for any vertex of outdegree d and indegree n−1−d, s≤2 min(d,n−1−d)+1. The stabilizer embeds into automorphism groups of the two neighborhoods. By induction |Aut(T)|≤4^n/(n+1), since s(n+1)≤4(d+1)(n−d). This replaces its 256^n/(n+1)^2 crude bound, still not sufficient to divide exactly.
- [Abstract fixed winding lift](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-tournament-projection/frobenius-fixed-winding-lift.md) and [elliptic torsion translation](https://github.com/eliottcassidy2000/translations/blob/main/tournaments/elliptic-torsion-to-tournament-translation-autocorrelation.md) warn that local quotient symmetries need a shared lift. Here maximal selected interval contraction preserves the full marked involution and signs.
- Peer [punctured dyadic word fibers](https://github.com/eliottcassidy2000/each-problem/commit/1f10c8f74559a7dd3081e82da660f16da1f1f798) uses the same marked path incidence perspective: parity depends on actual paired slots, not total free count. Our contraction computes exact joint counts rather than only parity.

Next: quantify multiple anti-involution incidence using odd automorphism cycles. A second-moment or rigidity estimate would turn the exact marked count into an asymptotic unmarked count. Chan–Pak remains open.
