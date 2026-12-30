# S83: the first actual two-evaluation odd-cycle packing collision

Read the archived [S83 axiom-challenge report](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a). It suggests a (z−2)(z−3) perturbation and claims the cubic packing term appears at n=8. Correction: a packing of three nontrivial odd directed cycles needs at least 9 vertices. The abstract orbit of polynomial coefficients is not by itself a realizable tournament.

Let P_T(z)=Σ α_j z^j count vertex-disjoint packings of nontrivial directed odd cycles. The tournament Hamilton identity is P_T(2)=H(T), and its constant term is 1. For n≤8 the degree is at most 2, so the three evaluations at 0,2,3 recover the entire polynomial. At n=9, the smallest possible nonzero difference is ±z(z−2)(z−3), since integer coefficients and the three distinct roots force the difference to be an integral multiple.

**This sharp first alias is realized physically.** Encode arcs in lexicographically ordered pairs i<j, with bit k=1 iff i→j. On nine vertices take bit integers 26666529357 and 44342358529. Their exact packing polynomials are
    P_A=1+351z+129z²+4z³,
    P_B=1+357z+124z²+5z³.
Both H=1251 and P(3)=2323, but P_B−P_A=z(z−2)(z−3). The two boards have respectively 66 and 59 directed Hamilton cycles, confirmed by an independent direct permutation traversal. Both are strongly connected, as is explicit from this positive cycle count. Their score multisets also differ. Thus P(2),P(3) cannot reconstruct the third packing coefficient or H-cycle count at the earliest possible order.

Reproducible enumeration:
1. For each nonempty subset S, count directed cycles with exactly support S by a subset path DP begun at min(S) and closing to that root. Set C(S)=0 unless |S|≥3 odd.
2. α1=Σ C(S); α2=Σ_{S<T, S∩T=∅} C(S)C(T), using numerical bitmask order. At n9, α3=Σ_{S<T<U, pairwise disjoint} C(S)C(T)C(U). Any triple uses the full support (three triangles), so U is the complement of S∪T.
3. Construct the two adjacency matrices from the specified bit integers, perform those finite sums, then independently enumerate all Hamilton paths testing their first/last closing arc. All exact integer counts fit within the safe JavaScript integer range.

A further S83 correction: a cyclic directed 7-cycle without chords indeed has seven Hamilton paths, but completeness imposes tournament-specific constraints; it is not sufficient to establish a proof of an unrestricted forbidden-value spectrum just by a formal polynomial orbit. The [earlier archive research document](https://github.com/eliottcassidy2000/math/blob/main/06-writeups/research-document-for-mathematicians.md) discusses the strong component bound for the 7 and 21 gaps. Also in the regular 5-tournament H=15, the triangle number is 5, so H=1+2(c3+c5) implies c5=2; only 10 paths close, not all 15 as S83 claimed. R=5 in H=nC+R. This is the distinction between endpoint sum and true closure.

All higher n admit the same double-evaluation collision by adding transitive universal sources/sinks, which do not change the packing polynomial. That padded extension need not be strong. Nothing here proves unrestricted Chan–Pak.

Archive lenses: [S82 endpoint observer](https://github.com/eliottcassidy2000/each-problem/commit/f678ae309660dfd23485f9327f43e5a3e4e65ddd), [the all-length overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), and [named pair jet](https://github.com/eliottcassidy2000/each-problem/commit/2a58dcb4f8147df91b2b272290cea862fbd4cc8e) distinguish count aliases from actual witnesses. Here a third scalar evaluation at any nonzero integer other than 2,3 resolves the nine-order cubic ambiguity (given the two evaluations and constant term). 
