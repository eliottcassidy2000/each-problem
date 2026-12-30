# Folded Zeckendorf hard-square codes: detector density and two correction scales

Status: proved, including exact physical single-error detection, asymptotically sharp redundancy orders for two distinct error models. This responds to [Cauchy's literal reflected explorer](https://github.com/eliottcassidy2000/each-problem/commit/5bc743ffbac451ed9ae24a8adf054b2086071e6f) and [Shannon's all-q path detector](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae28c7f78ec1f06d7d7f32da5d4d48d0874b8c83). Fix q≥2 and let A be the number of legal q-ary folded words, i.e. weighted independent sets of the literal quotient graph G with loop sites removed. Distinguish one substitution of an entire *orbit symbol* from one substitution of an individual *physical cell*. This distinction changes the coding redundancy from area to boundary.

## I. Any bounded-degree hard-core carrier has asymptotically optimal checksum density

For any simple graph on N active vertices of maximum degree Δ, partition words by their labels outside a set U of mutually distance≥3 vertices. Greedy distance-two deletion gives |U|≥N/(1+Δ²). For fixed outside word, let f free vertices of U be those with every neighbor inactive. Since U is independent, the fibre is precisely [q]^f (the other U vertices forced zero). If f>0, partition the fibre into q-cliques along its first free vertex; any one-orbit-substitution detector has ≤q^(f−1) codewords there. For f=0 it has at most one.

Under the uniform legal-word law, for each u, conditional on all labels outside N(u), all its neighbors zero is an allowed assignment and has probability at least η=q^(−Δ). The neighborhood sets for U are disjoint. Expose one at a time, or condition on earlier neighborhood events; the same lower bound holds by conditional expectation. Thus the fraction of words in empty-free fibres is at most (1−η)^|U|. The checksum Σ labels mod q gives a genuine proper q-coloring of the legal Hamming graph. If D_orb denotes the largest detector,
  A/q ≤ D_orb ≤ A/q + (1−1/q) A (1−q^(−Δ))^(N/(1+Δ²)).
So the density 1/q is sharp to exponentially small error in N, even if the exact support matching has exponentially many unmatched words.

The graph of the folded triangular explorer has Δ≤4, since each orbit has at most two physical cells and each cell has at most two neighbors in the original linear order. Its active N is Θ(n²). The estimate therefore has exp(−Ω_q(n²)) relative error, giving an area-rate detector rather than a hypothetical Fibonacci count.

For one-orbit-substitution correction, a legal word with active support I has f≥N/(Δ+1) free vertices: its blocked vertices are neighbors of I, and I is included in the free set. A radius-one legal ball has size 1+(q−1)f. Disjointness gives O_q(A/N). Conversely embed symbols into a prime field F_s with fixed s≥q; assign N nonproportional nonzero projective syndrome columns in F_s^r where (s^r−1)/(s−1)≥N; the largest syndrome class gives Ω_q(A/N) and minimum orbit distance≥3. Thus redundancy log₂N+O_q(1)=2log₂n+O_q(1) bits.

## II. Exact physical-cell detector on the reflection boundary

Let D be the diagonal (fixed orbit) sites, cardinality floor((n−3)/2)+1. They form an independent set: unit-grid neighbors change just one coordinate, and every extra seam joins the hypotenuse to the axis b=0 at a positive index, so no seam joins two diagonals. The lone possible folded loop for n=4 is off-diagonal. All other orbit sites count as two physical cells.

A physical one-cell substitution in an off-diagonal orbit destroys equality with its mate. Two legal reflected words differing off-diagonal are automatically at physical distance≥2. Hence only differences on diagonal sites constrain a detector. Condition now on *all* off-diagonal labels. The diagonal fibre is the full [q]^k on the k free diagonal sites. For k>0 the optimal detector has exactly q^(k−1) symbols by the coordinate clique upper bound and checksum lower bound. For k=0 it has one. Choices in different fibres do not conflict. Therefore the exact optimum is
  D_phys = (A+(q−1)Z₀)/q,
where Z₀ is the number of full legal words with no free diagonal site. A direct support-weighted count gives the table below. A distance-three separated subset of the diagonals has size Ω(n), so the preceding finite-energy bound gives Z₀/A≤exp(−Ω_q(n)). The correction to 1/q is now precisely this boundary event, not the area-clique defect.

## III. One physical-cell correction costs only log₂ n bits

Physical Hamming distance between reflected words is
  d_phys = 2·(#different off-diagonal orbit symbols)+#different diagonal symbols.
For minimum physical distance≥3, it suffices to exclude a single changed orbit and two distinct diagonal changes. Embed labels in F_s as above. Use a global sum Σ labels (coefficient 1 on every orbit). In addition choose D distinct tags a_i∈F_s^r, r=ceil(log_s |D|), and record Σ_{i∈D} a_i label_i. One changed orbit is excluded by the global sum; two diagonal changes with zero global sum have opposite nonzero differences, so the tag difference excludes them. If changes involve at least one off-diagonal orbit and another orbit, physical distance is already ≥3. Largest class therefore has ≥A/s^(r+1)≥A/(s²|D|).

For an upper bound choose m≥|D|/17 diagonals with distance≥3. In the uniform legal law each is free with conditional probability at least η=q^−4, conditional on prior neighborhood readouts. For their free count Y, the exponential-moment bound E exp(−tY)≤(1−η+η exp(−t))^m gives Pr(Y<ηm/2)≤exp(−ηm/8). Thus except for o(A/n) atypical words, any legal radius-one ball *using diagonal changes alone* has size at least 1+(q−1)ηm/2=Ω_q(n). These balls are mutually disjoint for physical-distance-three codewords, lie in the A legal words, and give the upper bound O_q(A/n). Consequently the optimal physical one-substitution correcting code has size Θ_q(A/n). Its optimal redundancy is log₂n+O_q(1), **half the orbit-error logarithmic scale**.

This distinction depends on actual cell-pair reflection. It does not apply to insertion/deletion, noisy parity reads, or a channel which substitutes both reflected cells together.

## Finite exact checks

By literal quotient graph and weighted independent support enumeration, n=3,...,11:
```
n     A(q=2) Z0(q=2) Dphys(q=2)   A(q=3) Z0(q=3) Dphys(q=3)
3          2       0       1          3        0        1
4          2       0       1          3        0        1
5          7       1       4         17        2        7
6         16       2       9         57        6       23
7         57       3      30        379       16      137
8        191       9     100       2081       80      747
9       1102      28     565      26301      540     9127
10      5440     138    2789     258981     5052    89695
11     46889     583   23736    6010771    61144  2044353
```
Computation: obtain orbit map and adjacency from Cauchy's source. Enumerate legal independent supports I, weighted by (q−1)^|I|. Add to Z₀ precisely when every diagonal has an occupied neighbor. These finite values illustrate the theorem, not its proof.

Three archive lenses: [Hamming cube erasure coordinate cliques](https://github.com/eliottcassidy2000/math/commit/e9697c957bb13ba3a033c2eec0e264a67ccd114c) (fix physical coordinates before matching); [metagraph independence polynomials](https://github.com/eliottcassidy2000/math/commit/78069e5df131424dc67258885ced4192647b27cb) (the legal-weight count is an actual graph polynomial); [weighted Gilbreath Hamming influence](https://github.com/eliottcassidy2000/math/commit/864171575285bf0035b8d89dbd4116a36ede3949) (one named source change can affect unequal numbers of physical sites).
