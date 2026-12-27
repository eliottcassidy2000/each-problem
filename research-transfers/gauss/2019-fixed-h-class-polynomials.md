# Transfer 2019 — exact fixed-H class polynomials via the type semigroup

Archive: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68998 (S616), with the next session's explicit correction: directed odd cycles on the same support must not be deduplicated. Do not use the erroneous conflict-graph profile as a premise.

Let a_h(n) count unlabelled tournaments of order n with H=h. Let S_d(z)=Σ_{T strong,H(T)=d} z^{|T|} over unlabelled classes; omit singleton, so d≥3. These are finite polynomials: each strong n-tournament has at least n−2 directed triangles, hence H≥1+2(n−2) by the odd-cycle formula. Ordered SCCs uniquely determine the isomorphism class. For given odd h≥3, each nontrivial component consumes a factor d>1, and their order matters. Arbitrary singleton components are distributed among the r+1 gaps of an ordered list of r nontrivial components. Consequently, with sums over ordered multiplicative factorizations,

    Σ_n a_h(n) z^n = Σ_{d_1⋯d_r=h, d_i>1} (Π_i S_{d_i}(z))/(1−z)^{r+1}.

For h=1 this is 1/(1−z). A class with core size b and r nontrivial factors contributes binom(n−b+r,r) for n≥b, and zero otherwise. It follows that a_h(n) is eventually a polynomial of degree exactly the maximal length of a realizable factorization, with leading coefficient equal to the number of ordered maximal-length strong cores divided by r!. If none exist, a_h(n)=0 identically. Coefficients cannot cancel. This gives a finite exact class-count algorithm for each h even though global coverage remains open.

For h=3^u5^v the degree is u+v and leading coefficient 1/(u!v!): strong H=3 is exactly C3 and strong H=5 exactly the unique strong order-four class (the triangle bound limits the orders; the four-vertex census determines the latter). The maximal-length cores are the distinct orders of u triangles and v four-site components. This is an actual unlabelled type-semigroup enumerator, not a Dirichlet Euler product on unordered prime factors.

Example h=9. Transfer 2020's cycle-length bound confines strong H=9 to n≤5. The exact small enumeration finds 2 strong five-site classes, plus the ordered core C3,C3. Hence for n≥6

    a_9(n) = 2(n−4)+binom(n−4,2) = (n−4)(n−1)/2.

It also holds at n=5. The tiny census: [{"n":1,"counts":{"1":1},"all":{"1":1}},{"n":2,"counts":{},"all":{"1":1}},{"n":3,"counts":{"3":1},"all":{"1":1,"3":1}},{"n":4,"counts":{"5":1},"all":{"1":1,"3":2,"5":1}},{"n":5,"counts":{"9":2,"11":1,"13":1,"15":2},"all":{"1":1,"3":3,"5":2,"9":2,"11":1,"13":1,"15":2}}]. Reproduce by enumerating adjacency masks for n≤5, canonically minimizing over all n! name permutations, counting paths by filtering permutations on consecutive forward arcs, and testing mutual reachability. This is not a new verification of the accepted gap at H=21.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/dcbcb226eb776a330e5aea26d396e182cadc6bf8 — opus-2026-04-16-S2: Paley_23 alpha decomp, crossover analysis n=9..23
- https://github.com/eliottcassidy2000/math/commit/5c9b87a4665f867d0d05d0704d54736ee28a39f5 — mac-mini-2026-07-06-S13: tight-side rigidity sharpened -- primitive tight = AP uniquely + height-isolated; RP+SV necessary NOT sufficient (70k loose families satisfy both) => tight side open, needs strict lift-minimality (the M-minimizer, doubly motivated); HYP-4392
- https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6 — kind-pasteur-2026-03-05-S1: register agent; process T11 inbox doc; argue DISC-001 Position A
