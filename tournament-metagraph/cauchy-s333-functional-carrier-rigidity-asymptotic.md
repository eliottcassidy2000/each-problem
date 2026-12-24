# S333 extension: sharp rare automorphism law for functional marked completions

Source [S333 functional trijections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/FUNCTIONAL_TRIJECTION_AND_ROOT_RETURNS.md) gives an equivariant bijection between tournament completions of rooted functional n−1-edge carriers and all tournaments on the nonroot set, and an exact Burnside enumerator. Here extract its asymptotic with a sharp first correction and the typical marked symmetry type.

Put N=n−1, fix the root, and choose a labelled functional carrier uniformly among maps of the N nonroot vertices to the n vertices with no self-loop or two-cycle; independently choose a uniform tournament on the N nonroot vertices. This is exactly the uniform labelled carrier-completion space by the archived equivariant chart. Let F_N be the number of these maps.

## Labelled count and first correction
Inclusion-exclusion over disjoint forbidden two-cycles gives
```
F_N=N^N Σ_{j=0}^{floor(N/2)} (−1)^j (N)_(2j)/(2^j j! N^(2j))
    ~ e^(−1/2) N^N.
```
Each nonroot has N possible targets initially. A specified matching of j mutual pairs fixes 2j choices; overlapping forbidden pairs cannot coexist. The limit follows by dominated convergence against 1/(2^j j!). Hence the total number of labelled pairs is F_N·2^binom(N,2).

Write U for the automorphism group fixing the root. Then
```
E(|U|−1) ~ (e^(−3)/3) N · 2^(−2N+4),
Pr(U nontrivial) ~ (e^(−3)/6) N · 2^(−2N+4).
```
Conditional on nontriviality, U is C3 with probability tending to one. This is a marked-pair law, not the ordinary unlabeled tournament law.

Proof: a specified 3-cycle g on the nonroot set fixes a carrier iff its N−3 singleton source cycles form an arbitrary allowed map into the fixed vertices (F_(N−3) choices), while its length-3 source orbit has N target choices (choose target of a representative; exclude same representative and allow root). The other two targets are forced by equivariance; since the orbit length is odd no internal mutual pair occurs. Thus fixed-carrier probability N F_(N−3)/F_N ~ e^(−3)/N². In the independently uniform nonroot tournament a 3-cycle costs exactly 2(N−3)+2=2N−4 binary degrees: within its triangle there is one edge orbit and each external vertex sees a uniform orientation to it. The 2 binom(N,3) such permutations therefore give expected contribution asymptotic (e^(−3)/3) N 2^(−2N+4).

Any even-order element cannot preserve an oriented tournament (its cyclic subgroup contains a nonidentity involution reversing a swapped pair). Any nonidentity odd-order permutation not a single 3-cycle has moved support size s≥5. Its moved cycles have length at least three, so the fixed-versus-moved pair orbit count loses at least (2/3)s(N−s) degrees. Among moved-moved pairs every pair orbit has length at least three, losing at least (2/3)binom(s,2) degrees (a fixed unordered pair for an odd-order element would have two fixed endpoints). Hence its fixed tournament probability is at most 2^[−s(2N−s−1)/3], even before imposing carrier constraints.

There are at most N^s permutations on moved support s. For 5≤s≤N/2 each exponent deficit is at least s(N/2−1/3); the sum is at most a geometric tail O((N·2^(−N/2+1/3))^5). For s>N/2 the deficit is at least N²/4−O(N), dominating N^N possible permutations. Both contributions are exponentially smaller than N·2^(−2N), proving the expectation formula.

To pass from expectation to nontriviality, a group containing just one 3-cycle subgroup and no other nonidentity type has order3. Two distinct such subgroups, if on disjoint supports, have a product moving six vertices; if overlapping in one point, an oriented product is a 5-cycle; if overlapping in two points, suitable choices of inverse generators give a double transposition (impossible for tournament automorphisms). Same support gives the same subgroup. Thus a nontrivial group other than C3 necessarily contains one of the rare other types. Its probability is at most the exponentially smaller expected number of these types. Even after multiplying that probability by the O(N³) possible 3-cycle elements, its contribution to the expected 3-cycle count is negligible; the expected contribution of all other elements was already bounded. Therefore asymptotically E(|U|−1)=2 Pr(U nontrivial)(1+o(1)) and the second assertion follows.

## Ordinary marked-isomorphism enumeration
Burnside, equivalently the orbit-size identity, gives the exact relation
```
A_n = (F_N 2^binom(N,2)/N!) E|U|.
```
Hence
```
A_n = (F_N 2^binom(N,2)/N!)
      [1+(e^(−3)/3+o(1)) N·2^(−2N+4)].
```
This keeps F_N exact in the leading term; replacing it by its limiting asymptotic would obscure the exponentially small symmetry correction. In particular A_n~e^(−1/2) N^N 2^binom(N,2)/N!. The dominant nonrigid marked object simultaneously requires a cyclic triangle module in the smaller tournament and an equivariant 3-orbit of the functional map. This explains its additional N^−2 price compared to the ordinary tournament stabilizer census.

Archive connections: S273 rare rigidity tilt (ordinary tournament), S323 chain width for guard fibers, S333 Euler fixed-subgraph chart. Fermat's Paley central-fiber rare stabilizer law and Nemenyi's rare skew-matching ambiguity similarly isolate a named symmetry event rather than infer it from average counts. No implication to Chan–Pak or ordinary Collatz.
