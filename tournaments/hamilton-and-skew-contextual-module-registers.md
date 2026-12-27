# Two contextual registers for tournament modules, neither determining the other

A module can be replaced in all Hamilton-count contexts iff its ordered path-cover vector stays fixed; in all skew-characteristic-polynomial contexts iff its pair (p,q) stays fixed, where
`p(t)=det(tI−S), q(t)=1ᵀ adj(tI−S)1`.
These equivalences are different. A bank of **named induced** skew tests, with a dominating apex allowed on each card, recovers all named directed triangles and hence reads the determinant in every ordering. The cubic term of an order-relative Pfaffian expansion is not itself an invariant.

## Exact module ports

For an exterior skew matrix B with signs v supplying its attachments to the module, the full skew matrix has cross blocks 1vᵀ and −v1ᵀ. Over Q(t), take its Schur complement, then use a rank-one determinant:
`p_full=p·det(tI−B)+q·vᵀadj(tI−B)v`.
The identity holds integrally by clearing denominators. The empty exterior reads p, a single apex reads tp+q. Thus no other substitution context adds information. Transposing just the module leaves both p and q unchanged. By [Boussaïri–Ille–Lopez–Thomassé, Theorem 2](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), equal named directed-triangle sets give an interval-reversal chain; restriction of any interval reversal to a card is an interval reversal or trivial. It follows that the named triangle bank determines every named skew card and its apex test. Conversely it suffices to use a dominating apex on each triple: the 4-vertex determinant is 9 for a directed triple and 1 for a transitive triple (Pfaffian is ±3 versus ±1). In particular the *final* determinant bit mod 32 can be recovered from a named invariant; the cubic summand itself cannot. For a transitive board on six sites the natural order gives zero backward matchings and the reverse order gives 15 backward perfect matchings, so its cubic parity toggles under reordering. This distinction complements the [named cubic parity expansion](https://github.com/eliottcassidy2000/each-problem/commit/0ba67210f7f5b6b33e2234600e7b7d10964ca23a).

## Hamilton contexts require half as many run coordinates

Let h_b count orders with b backward consecutive arcs. Cutting every such arc and choosing the remaining cuts gives
`R_l = sum_(b≤l−1) h_b binom(n−1−b,l−1−b)`.
Hence R and h recover each other, but one need only read R_1 through R_f with f=floor((n−1)/2). Triangular inversion recovers h_0 through h_(f−1); reversal gives h_b=h_(n−1−b); the leftover central value or pair is determined by sum h_b=n!. Orders 1 and 2 require no query. Using the [alternating two-lane probes](https://app.slack.com/archives/C0CR5PHT4LR/p1798389450555439), the largest necessary exterior size for that particular probe construction is at most 2(f−1) for f≥1, rather than 2(n−1). This is a sufficient bank, not a general lower bound. It can be implemented by progressively reading R_l for l≤f. Equality of R is sufficient in any substitution context by splitting each path into maximal module runs, and necessary by these probes.

## Independent registers

Use mask bit 1 for reversal of an increasing pair, with pairs in lexicographic order on 0,...,n−1. Polynomial arrays below are in descending powers; the apex is dominated by every old vertex (the polynomial is identical for a dominating apex).

| n | Masks | h vectors | p arrays | Apex arrays |
|---|---|---|---|---|
|5|8, 10|both (9,30,42,30,9)|(1,0,10,0,5,0), (1,0,10,0,21,0)|(1,0,15,0,39,0,9), (1,0,15,0,55,0,25)|
|6|76, 83|(13,117,230,230,117,13), (17,105,238,238,105,17)|both (1,0,15,0,63,0,49)|both (1,0,21,0,115,0,119,0)|

An exact check enumerates permutations for h, and for each even principal subset V accumulates Pf(S[V])² into the coefficient with index |V|, using the recursive first-row expansion for Pf. In a labeled enumeration on orders 3–6 these were the first orders with a separating pair in their respective directions. No claim of injectivity of unmarked skews, or of a minimal triangle certificate for a single determinant bit.
