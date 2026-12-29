# Transfer 1073 — symmetry tax for any number of named marks
Source: [S92z](https://github.com/eliottcassidy2000/math/commit/563cabad1036b31817cf76c34ebfbf357576e918).
Write T(n) for classes, P_r(n) for classes with ordered r distinct marked sites (0≤r≤n), N=binom(n,2), and Q=2^N/n!. Let 
L₃=2 binom(n,3)2^{−2n+4}, L₅=24 binom(n,5)2^{−4n+12}, L₃₃=40 binom(n,6)2^{−4n+14},
F_s(r)=1−(n−r)_s/(n)_s.
Then uniformly over every r, as n→∞,
1−P_r(n)/[(n)_r T(n)]
=F₃(r)L₃+F₅(r)L₅+F₆(r)L₃₃−F₃(r)L₃²+O(n^9 2^{−6n}).
For r/n→α it has leading factor 1−(1−α)^3 relative to L₃ (if α>0); for fixed positive r, F₃=3r/n+O(n⁻²). This gives a uniform normalization, not a ranking-accuracy theorem.

Proof: Burnside weights of a permutation moving s sites in T are multiplied by (n−s)_r for P_r. After division by (n)_r, the lost relative contribution is F_s; the falling-factorial identity yields the displayed F_s including r>n−s, where it is one. The first three odd-cycle types are one 3-cycle, one 5-cycle, two 3-cycles. Their counts and orbit losses give exactly L₃,L₅,L₃₃. All other types have d=Σ(cycle length−1)≥6, support s≤3d/2, fixed-vertex loss d(n−s). For fixed d=6 the loss is ≥6(n−9), there are O(n⁹) permutations; for 8≤d with s≤n/10 the loss is ≥0.9dn, and the count of all permutations with support≤3d/2 is at most 2n^{3d/2} for n≥2 (sum the n^s upper bounds). This is exponentially smaller than n^9·2^(−6n) for large n. For s>n/10, internally only nonfixed unordered pairs with orbit size≥3 occur (odd permutations), giving Ω(n²) loss and n! possibilities, again negligible. This bounds the total remaining normalized weight, and F_s≤1 makes it uniform in r. Divide by T/Q=1+L₃+L₅+L₃₃+O(n⁹2^{−6n}); the cross product of the numerator's first and denominator's first terms is −F₃ L₃². All remaining products fit the error. 

Thus the nontrivial symmetry tax is exponentially small at a precise 4^(−n) scale times a polynomial, not the archive's extrapolation from a central binomial. For exactly one mark it agrees with our moved-root Burnside correction; for every positive fraction of marks it tends to the total nonidentity symmetry scale. This does not identify the automorphism orbit of a particular board, nor guarantee practical ranking accuracy from a small observation bank.
