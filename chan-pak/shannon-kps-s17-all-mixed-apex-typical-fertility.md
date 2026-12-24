# KPS Nov 8 S17: almost every tournament is fertile in EVERY mixed apex chart

[Archived creator-generation session](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) reports all order-10 creators fertile, with at least 564/1024 attachment masks fertile. The all-order asymptotic strengthening proved here is much sharper:

**For a uniformly random labeled n-vertex tournament, with probability 1-O(n^-4), every mixed one-vertex extension is a first creator, and the two uniform extensions are not.** In particular the fertility is exactly 2^n−2 on this event for all sufficiently large n. The parent itself is a first creator; it, and all mixed children, are strongly connected with probability tending to one. The same asymptotic probability-one statement holds for uniformly random isomorphism classes by the [earlier orbit-mass transfer](https://github.com/eliottcassidy2000/each-problem/commit/5290a34fdf4bb26e90a89b268e114d71d7ff8245). This theorem concerns typical creators, not all worst-case creators or the unresolved 63-style orphan classification.

## 1. Literal endpoint and bridge registers

Set mu_n=n!/2^(n−1). Let S_j and E_i count paths starting at j or ending at i. For i≠j, let B_ij count ordered two-path covers (P,Q) with P ending at i and Q starting at j, both nonempty, disjoint, and collectively spanning. Equivalently concatenate P,Q into a permutation with the forced adjacency i,j, and omit the requirement that the edge i→j be oriented forward. Their expectations under independent fair arcs are

    E[S_j]=E[E_i]=mu_n/n,
    E[B_ij]=2mu_n/n.

For a new apex with outneighbors O and inneighbors I, deletion of the apex gives the exact attachment identity

    H(T+x) = sum_(j in O) S_j + sum_(i in I) E_i + sum_(i in I,j in O) B_ij.

The three terms classify its first, last, and internal position. In particular it is enough to control O(n²) actual named coefficients before varying the exponentially many cuts.

## 2. Uniform concentration of the named coefficients

We prove that, simultaneously, every S_j,E_i,B_ij is within relative error n^-1/16 of its expectation except on an event of probability O(n^-4). Use the independent signs of the unordered tournament edges as Walsh coordinates. For a directed required arc the indicator is (1±sign)/2. Dividing any one register by its mean makes its expansion an average over uniformly chosen constrained permutations of the products of (1±sign) over required arcs; the bridges omit the i,j factor. Thus its constant term is 1.

Consider any degree-k Walsh monomial with k≥1. For an endpoint register, its required unordered edges must form a linear forest, with the distinguished endpoint in an isolated singleton or on an end of one component. For the bridge register adjoin the forced (but not read) edge {i,j}; monomials containing this edge have zero coefficient. The enlarged forest must be linear. The component containing the marked singleton or the forced edge is the special component. Let r be the number of Walsh edges in it, b the number of other nontrivial components. Reversing any ordinary component is an involution of the constrained permutation set and changes its Walsh sign by (-1)^(component length). Thus every ordinary component must have even length, and b≤(k-r)/2. The signs of the special component are fixed by its endpoint or by the ordered i,j adjacency.

After contracting the chosen edges (and in the bridge case starting with the pair already contracted), the number of remaining orders is (n−1−k)!, with two choices of orientation for each ordinary component. The absolute normalized Fourier coefficient is exactly

    2^b (n−1−k)!/(n−1)!,

if the forest and parity constraints pass, and zero otherwise. The reversal counterpart for ending paths is identical. This argument works even for k approaching the full path length.

For fixed r,b, choose an ordered list of the r extra vertices in the special component (at most r+1 placements of the forced pair; at an endpoint only one). For the other components choose an ordered partition of k−r into b even positive lengths (at most 2^k possibilities), and arrange their k−r+b distinct vertices in paths. Overcounting orientations and ordering these components only increases the bound. Thus the number of candidate supports is at most (r+1)2^k (n−1)_(k+b), where (n−1)_s is a falling factorial, zero if s>n−1. In the bridge case n−2 available extra vertices would be sharper but is not needed.

Let V_k be the sum of squared normalized degree-k coefficients. Since (n−1)_(k+b)≤(n−1)_k n^b, the squared coefficient bound gives, after summing over r,b (at most (k+1)^2 possibilities),

    V_k ≤ (k+1)^3 4^k n^(floor(k/2))/(n−1)_k
         ≤ (64e/sqrt(n))^k.

The last inequality uses (n−1)_k ≥((n−1)/e)^k for k≤n−1 (falling-factorial prefix geometric means dominate the full mean), n/(n−1)≤2, and (k+1)^3≤8^k. Any k beyond the number of available random path edges has V_k=0.

Apply the standard Bonami hypercontractive inequality to the homogeneous degree-k polynomial: its L^32 norm is at most 31^(k/2) sqrt(V_k). This is also the mechanism used for the unmarked path register in the earlier [first-creator deletion-tree theorem](https://github.com/eliottcassidy2000/each-problem/commit/5290a34fdf4bb26e90a89b268e114d71d7ff8245). Sum the geometric bound over k≥1: every normalized register Z has ||Z−1||_32=O(n^-1/4), with universal constant. Markov gives probability O(n^-6) for |Z−1|>n^-1/16. A union bound over n(n−1)+2n registers proves the simultaneous claim.

## 3. All mixed cuts cross the exact first-creator threshold

On the event of Section 2, if s=|O| is between 1 and n−1, the attachment formula gives, uniformly over every such cut,

    H(T+x) ≥ (1−n^-1/16)mu_n [1+2s(n−s)/n]
            ≥ (1−n^-1/16)mu_n (3−2/n).

By [Divoux and Wang, Theorem 1.4](https://arxiv.org/html/2610.23755v1), the maximum H on n vertices is (cosh(1)/cos(1)+o(1))mu_n. The constant is <3 (approximately 2.856). Any smaller-order tournament can be padded with singleton SCCs, so its H is no larger than the order-n maximum. Hence every mixed apex extension has H above every previous-order value for sufficiently large n; it is indeed a first creator. The two uniform extensions preserve H and are not first creators. Summing S_j also shows the parent has H=(1+o(1))mu_n, above the order-(n−1) maximum.

The random parent is strongly connected except with exponentially small probability: a failure yields a nonempty proper cut with all cross arcs oriented one way; the union bound is sum_(s=1)^(n−1) binom(n,s) 2^(-s(n-s)). Attaching a mixed apex to a strongly connected parent preserves strong connectivity. We do not infer strongness from first creation alone.

## 4. Exact finite control of the Fourier formula

For n=3..6, enumerated every labeled orientation and applied the full Walsh transform to S_0 and B_01 from direct permutation enumeration; all 67,728 coefficients agree with the explicit forest/parity formula. The unbounded result is the Walsh estimate, not extrapolation from these small boards.

Replay recipe: for each n enumerate all n! permutations; for S_0 retain those starting at 0; for B_01 retain those in which 0 precedes 1 immediately, omitting the adjacency test for that pair. Evaluate each register on every orientation mask, perform an unnormalized Hadamard transform, and divide by the constant coefficient. For each mask of Walsh edges check the linear forest and special component conditions above; if valid compare magnitude after multiplying by (n−1)_k with 2^b. All are integer comparisons after clearing the common constant coefficient.

## Cross-links

- [S113 score perspective](https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39): distributional abundance over labels and exact class-wise statements are different. Here label concentration is transferred only via the prior orbit-mass theorem.
- [S31ac apex-denominator structural half](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1313-from-kind-pasteur-2026-06-22-kps-s31ac-thm-568-formalized.md): separate the exact marked register from the asymptotic argument. Our literal attachment identity is the structural half.
- [S129 vacuous-hypothesis audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2514-from-boxeph-2026-07-19-boxeph-s129-wired-antipodalc.md): the mixed-port condition is necessary; uniform extensions are the exact counterexample to universal fertility.
- [KPS S16 typical first-creator deletion tree](https://github.com/eliottcassidy2000/each-problem/commit/5290a34fdf4bb26e90a89b268e114d71d7ff8245): the new proof changes the quantifier from a typical random child to every cut of a typical parent. The O(n²) named bridge registers make that stronger quantifier affordable.
