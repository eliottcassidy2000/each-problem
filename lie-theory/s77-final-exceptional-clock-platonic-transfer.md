# S77 final transfer: irreducible Coxeter clocks and exact structure replacing numeric echoes

Source https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb, historical session S77 (2026-03-14). Read full session log, all fourteen hypothesis index entries, broadcast and inbox, and personally read all six actual scripts to EOF: exceptional_platonic_tournament.py, lie_tournament_bridge.py, e7_deep_structure.py, tournament_lie_synthesis.py, frank_equals_h.py, hilbert3_lie_bridge.py (archival head 7aa86d85a019c1b5744e217af7c38e608234b470). No claim of rerunning each historical computation.

## Exact classification of the irreducible cyclotomic clock

For simple finite crystallographic root systems, the Coxeter characteristic polynomial equals the single primitive cyclotomic factor Φ_h exactly for the following types:
- A_n, when n+1 is prime;
- B_n,C_n, when n is a power of 2 (in their usual nonredundant rank ranges);
- G2,F4,E8;
and no D_n,E6,E7.

Reason: by the Coxeter exponent theorem the eigenvalues are exp(2πim_i/h); exponent 1 ensures the primitive factor Φ_h divides the rational characteristic polynomial. Therefore rank equals φ(h) precisely when the characteristic polynomial is Φ_h. In type A the exponents are 1,…,n, h=n+1, so φ(h)=h−1 iff h prime. In B,C all exponents odd ≤2n−1 and h=2n; φ(2n)≤n with equality iff 2n has no odd prime divisor. In D, h=2n−2 and φ(h)≤n−1<rank. The finite exceptional rank/φ(h) pairs are (2,2),(4,4),(6,4),(7,6),(8,8). This theorem identifies the precise boundary between one irreducible rational clock and several, replacing the false universal exponent-prime analogy.

## Substantive new transfers completed during S77

- [Freudenthal dimension matrix integral quotient](https://github.com/eliottcassidy2000/each-problem/commit/7e385d69246ff75198c9e3641fef3471866c635c): exact formula, primitive radical (-10,21,-14,3), quotient U⊕<3>, Smith 1,1,3,0.
- [Exceptional Coxeter clock gluing](https://github.com/eliottcassidy2000/each-problem/commit/6e5e1e41842c64699180213919888111ae2e2723): integral cyclic modules E6,E7,E8; primitive-component quotient (Z/2)^2 for E6, Z/3 for E7, exchanging the Cartan-discriminant primes.
- [Platonic angle independence](https://github.com/eliottcassidy2000/each-problem/commit/563a34689298fce1d025155bc740440ca5f14042): tetrahedral, dodecahedral and icosahedral angle classes Q-independent modulo π; exact scaled Dehn cancellation cone, with tetra/octa complementary and cube invisible.
- [Icosahedral cyclic-face maximum](https://github.com/eliottcassidy2000/each-problem/commit/14e9bff51973686a85deff6cc02fcc99ccf3165c): prescribed facet cyclicity iff induced dual bipartite, maximum 14, exact 16,000 geometric-edge orientations, marked spatial orbit count.

## Source-specific corrections

The polynomial f(r)=r²−5r+6 equals Coxeter h only for A1,A5,B6,C6,E6,E8 among nonredundant simple classical/exceptional types. G2 is not a match, f(2)=0; F4 discrepancy −10, not −2. Type A_n has n vertices in its Dynkin path (not n+1); the Weyl group S_(n+1) acts on the n+1 coordinate indices. Product of exponent-plus-one equals |W|, not |W|/center. E7 exponents are primitive 18th root exponents plus 9, so φ(18)=6 not rank7. E6 has primitive twelve-clock plus primitive three-clock. McKay's ordinary binary polyhedral ADE correspondence gives affine E6,E7,E8 for the binary tetrahedral/octahedral/icosahedral groups, not non-simply-laced G2/F4 as additional binary-group cases. The group SO(3) rotation order differs from the full reflection group.

A tournament's reversal is a converse, not the undirected self-complementary graph condition: transitive tournaments are self-converse at every order; no general n≡3 mod4 restriction. An odd triangle orientation occurs in 2 of 8 choices (probability1/4); the geometric face count source interchanged that with the transitive case. The odd-cycle Euler value is I(-1)=1−χ, not χ. The universal bound I(-1)≤1 and Cauchy–Schwarz inference are false (see preceding S76 transfer). Arbitrarily orienting a Dynkin tree gives an acyclic digraph, not a tournament unless its missing pairs are oriented too. Numerical identities among h, determinants, Platonic counts and small Hamilton counts are not structure-preserving maps by themselves.

All these are narrowly scoped verified deductions, not a proof of Chan–Pak, least-Sierpiński, or a global mathematical conjecture from number coincidences.
