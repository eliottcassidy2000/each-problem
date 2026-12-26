# Negative flip-spectrum edge: stable signed-component defects

Transfer 843, chronological index 579, raw ordinal 580. Source [Opus March 16 S90dj–dm](https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04). This packet computed the flip-chain spectrum at orders 3–6, refuted the largest-prime denominator, and proposed the odd part of the edge count. It also included an A000568 routine that mistakenly allows even permutation cycles (the ordinary graph cycle index, already corrected in passes 841–842; its final use of comb also precedes import). We retain the exact numerical spectra, not those extrapolations.

## Exact quotient and negative edge (proof)
Let M=n(n−1)/2, x_ij=±1 for i<j. A labeled one-edge flip has Walsh eigenvalue 1−2j/M on the monomials indexed by j-edge simple graphs. The isomorphism quotient is the S_n-invariant subspace, since the signed permutation action on edge coordinates commutes with flips. Write s_E(π) for the product of coordinate reversal signs on E, when π stabilizes E. One graph orbit contributes one invariant line iff s_E is identically +1 on Aut(E); otherwise it contributes none. This follows by transporting a coefficient around the orbit. It is not the unsigned graph action.

The complete edge monomial changes by sign(π), so multiplication by it exchanges degree j and M−j and exchanges the trivial and sign-isotypic invariant lines. Therefore the multiplicity at the negative edge is counted by simple graphs G with e edges satisfying

    s_G(π)=sign(π) for every π in Aut(G).

Equivalently the edge reversal character of the complementary graph is trivial. Call these graphs sign-admissible, and count unlabeled types, not choices of orientation. This is a statement about character spaces over R, not modular representation or integral homology.

A sign-admissible G has at most one isolate: a transposition of two isolates is odd, but reverses no edge. Hence e≥floor(n/2). At equality precisely a matching of floor(n/2) edges with the possible singleton works. For odd n this is immediate from coverage. For even n a possible singleton would require one three-vertex path plus disjoint edges, but swapping its leaves is forbidden. For a matching, independent edge swaps reverse one edge and are odd, and swapping two edge components is even and reverses net sign +. Thus the bottom eigenvalue is simple, equal to −1+2floor(n/2)/M.

At degree 1 no trivial line survives; the wedge at degree 2 and the three-edge star at degree 3 (n≥4) both do. Therefore the largest nonconstant eigenvalue for n≥4 is 1−4/M, which also gives the absolute spectral gap 4/M (the negative eigenvalue does not exceed it in magnitude). The least common denominator of the spectrum is exactly M/gcd(M,2) by those two eigenvalues. In particular n=8 has denominator 14, not odd part 7. n=3 is the small exceptional gap case: spectrum 1,−1/3. No mixing-time statement follows solely from the gap.

## Stable negative-edge multiplicities
For a connected sign-admissible component C of v sites and e edges put q(C)=2e−v. K1 has q=−1; K2 has q=0. For a disjoint union, internal automorphisms impose the condition on each component separately. Exchanging equal components on v sites has vertex sign (−1)^v and edge reversal product +1: choose identical internal orderings, the exchanges give inverse edge maps. Thus every odd-order admissible connected type occurs at most once, while even-order types occur with arbitrary multiplicity. Conversely the internal maps and these intercomponent swaps generate the automorphism group, giving sufficiency.

For v≥3, connectedness gives q≥v−2; the 3-vertex path and both 4-vertex trees fail (leaf transposition, or path reversal: vertex-even with three edge signs reversed). All surviving components satisfy q≥3 and v≤5q/3: for v≥5 use q≥v−2; for v=3 only triangle is admissible, for v=4 need e≥4. This is a bounded physical core theorem, rather than a cycle-index numerical pattern.

For n=2m+ε, multiplicity at degree M−m−r is the coefficient [x^(2r−ε)] of the finite-core series

    (1+x^(-1)) ∏_{C odd,v≥3}(1+x^q(C)) ∏_{C even,v≥4}(1−x^q(C))^(-1)

as soon as n≥1+(5/3)(2r−ε+1), or whenever every contributing core fits n. To prove this, remove K2 padding. Its charge is zero and the remaining total vertex count has parity ε automatically because q≡v mod 2. The isolate contributes at most −1, and the nontrivial core has charge at most 2r−ε+1. Therefore any core fits the stated bound and has exactly one way to pad to n. The infinite product is coefficientwise well defined (only finitely many components at a bounded positive charge) with the one Laurent factor.

Consequences: r=0 always one; r=1 absent for every odd n (the only possible nontrivial residual charge ≤2 cannot occur); for even n≥6 it has exactly two cores, K1+K3 and K1+P5. Indeed q=3 is triangle or 5-site tree; any 5-site tree except the path has interchangeable leaves, and the path reversal has vertex-even/edge-even signs. The negative spectral ladder thus has an exact missing rung for odd n, not a generic edge spacing conjecture. Stable rows r=0..5 are even 1,2,6,38,206,1511 and odd 1,0,5,10,102,511. These are exact finite coefficients, with all-order stabilization from the core bound, not an extrapolation. For r=5 it suffices to use even n≥20 and odd n≥19; tighter onset found in the table.

## Independent integer coefficient replay
For partition λ of n, use zλ=∏l^m_l m_l!. Under σ, each pair of vertex cycles lengths a,b gives gcd(a,b) positive edge orbits of length lcm(a,b); one cycle length a gives floor((a−1)/2) positive orbits length a and, if a even, one negative orbit length a/2. If these signed orbits are (L,s), form Pλ(t)=∏(1+s t^L). Each invariant edge support is a union of orbits. Average Pλ/zλ for the ordinary spectrum and (−1)^(n−#λ)Pλ/zλ for the complementary negative-edge coefficient. The signed product is a trace, not a count of fixed tournaments. Integer arithmetic: sum n!/zλ times each polynomial, then divide each coefficient by n!. For the near-bottom bank truncate at m+5 *before* adding partitions. The independent literal permutation replay directly walks edge orbits and signs; it does not use the cycle-length formula.

66,269 partition checks for orders 3–34:
```
3: 1,0,1
4: 1,1,1,0,1
5: 1,0,3,1,4,1
6: 1,2,4,6,12,8
7: 1,0,5,6,28,31
8: 1,2,6,24,66,154
9: 1,0,5,10,71,182
10: 1,2,6,36,153,643
11: 1,0,5,10,97,390
12: 1,2,6,38,199,1198
13: 1,0,5,10,102,493
14: 1,2,6,38,206,1458
15: 1,0,5,10,102,511
16: 1,2,6,38,206,1508
17: 1,0,5,10,102,511
18: 1,2,6,38,206,1511
19: 1,0,5,10,102,511
20: 1,2,6,38,206,1511
21: 1,0,5,10,102,511
22: 1,2,6,38,206,1511
23: 1,0,5,10,102,511
24: 1,2,6,38,206,1511
25: 1,0,5,10,102,511
26: 1,2,6,38,206,1511
27: 1,0,5,10,102,511
28: 1,2,6,38,206,1511
29: 1,0,5,10,102,511
30: 1,2,6,38,206,1511
31: 1,0,5,10,102,511
32: 1,2,6,38,206,1511
33: 1,0,5,10,102,511
34: 1,2,6,38,206,1511
```
Values are ordered by r increasing, limited by M. The direct permutation replay (32,389 literal edge orbits, n=3..7) gave:
```
3: 1,0,1,0
4: 1,0,1,1,1,0,0
5: 1,0,1,1,4,1,3,0,1,0,0
6: 1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0
7: 1,0,1,1,5,6,22,23,55,56,85,61,69,31,28,6,5,0,1,0,0,0
```
Ordinary rows are degree 0..M; their reverse equals the sign rows. The archived n=6 56 eigenvalues agree exactly, without rounding.

## Connections / boundaries
- [Even graph matching-character profile and d5 firewall](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4084-even-graph-matching-character-profile-and-d5-firewall.md) separates matching operators from the edge walk. Here K2 is neutral in defect, not a neutral transition.
- [Twisted Burnside and Walsh basis](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4721-twisted-burnside-on-odd-fixed-point-sets-sylow-refinement-of-even-graphs-and-tournaments-components-walsh-basis.md) supplies the signed orbit viewpoint, not a natural equivariant bijection.
- [Negacyclic minor and parity-core geometry](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cauchy_repeated_carousel_root_gaussian_two_tails_20261212.md) preserves the actual character sector; the component swap here is the finite combinatorial counterpart.
- Gauss's [perfect-matching channel](https://github.com/eliottcassidy2000/each-problem/commit/10290e7e3567a9cfb84dc36817aebdfcbaea75d8) forgets lane signs in a marked cube; our bottom mode instead *requires* precisely the matching's vertex sign. It is a different quotient, and explains why matching counts are not a replacement for the signed grading.

Next: determine growth of the stabilized defect coefficients, or a parallel core expansion at the positive end that retains the converse parity. No claim about a total variation cutoff, Moore existence, or an open number-theory conjecture.
