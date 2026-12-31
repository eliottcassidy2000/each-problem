# A marked Collatz inverse poset gives a norm obstruction for a cyclic tournament family

**Conclusion.** An explicit finite leaf observer of the positive Collatz inverse poset has Hamilton-path counts of the form X²+2Y² at every nontrivial depth. Thus neither 7 nor 21 occurs for this observer, and any occurrence of a prime congruent to 5 or 7 mod 8 in such a count has even valuation. This is a theorem about this specific family, not a proof of unrestricted Chan–Pak, positive Collatz convergence, or the number of Fermat primes.

## The arithmetic tree is forced by one parent map and one residue cut

For positive odd y prime to 3, take the six consecutive exponent slots k=3,...,8 in the accelerated inverse formula x=(2^k y−1)/3. Exactly three have integral x. They correspond to the exponents of a fixed parity because 2 generates the units modulo 3. Modulo 9, 2 generates the group of order 6. Consequently these three 2^k y values are 1,4,7 modulo 9 in some order: the three x values are uniquely tagged by residues 0,1,2 modulo 3. Each is odd and strictly larger than y. The residue-zero child is intrinsically terminal for odd inverses, since 2^k x≡1 mod 3 is then impossible for every k. Repeat the construction only at the two other children. The exact forward parent is y=(3x+1)/2^v2(3x+1). It is unique, and strict increase away from the root forbids repeated vertices across levels. This gives a canonical tagged tree within the chosen inverse bank, and the same finite tagged poset for every permitted root at a fixed truncation depth. It is not an enumeration of all inverse exponents.

## The two-run register survives cyclic gluing

At each internal node, orient arcs between leaves by the tags at their first split, using 0→1→2→0. This is a tournament on the leaves, with T_0 a singleton and T_h=C3[1,T_(h−1),T_(h−1)] up to named order. The leaf map uses the whole tagged ancestor relation, not just the list of vertex counts.

More generally let A→B→c→A be a cyclic join of nonempty tournaments A,B and a singleton c. Write H(U) for its Hamilton paths and P(U) for ordered pairs of nonempty disjoint directed paths covering U. A Hamilton path on the join has a run word among ABC, BCA, CAB, ABCA, BCAB, ABCAB. Compression to runs is unique. Hence

    H(join)=3H(A)H(B)+P(A)H(B)+H(A)P(B)+P(A)P(B)
           =(H(A)+P(A))(H(B)+P(B))+2H(A)H(B).

Even if A and B are not isomorphic, it suffices that their two registers (H,P) agree. For T_h they do, so H(T_h)=(H(T_(h−1))+P(T_(h−1)))²+2H(T_(h−1))². The table (depth, leaves, H, P) from an independent subset/end-vertex dynamic program is (0,1,1,0), (1,3,3,6), (2,7,99,1134), (3,15,1539891,125845326). Deleting the singleton changes the join to A→B, in which H=H(A)H(B); retaining a genuinely separate return port changes the allowed run words. This is the precise counterpart here of the Moore-shell gluing distinction: the local branches alone do not specify the transports around their closure. It does not identify the two constructions.

## Prime consequences and the limit of the analogy

For p=7, −2 is not a square modulo 7, so p dividing X²+2Y² forces p dividing both X and Y. Iteration gives even valuation. The same argument applies whenever the Legendre symbol of −2 is −1, namely odd primes congruent to 5 or 7 mod 8. In particular it also rules out the Fermat prime 5 as a count in this family; for Fermat numbers F_m=2^(2^m)+1 with m≥2 the residue is 1 mod 8, so this norm obstruction does not apply to any prime among them. That hierarchy of outcomes follows from the quadratic norm, not from the numbers of vertices. An asymmetric join that does not preserve (H,P) need not be a norm: for A a singleton and B a transitive two-vertex tournament the formula gives 5. Thus an actual order-to-count implication requires a two-register symmetry, not just the cyclic quotient.

Three archive parallels: [guarded ternary slots](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b) preserve the branch mark; [Rédei telescoping](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) uses path-dependent lifts, here replaced by uniquely recovered path runs; [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) distinguishes a certified symmetric class from a claim over unrestricted carriers.
