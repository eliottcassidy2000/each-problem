# Transfer 264/5415 — S72: minimum cyclic phase bank is NP-complete; factor-free verification and greedy approximation

**PROVED.** The [S72 prime-layer alignment theorem CA2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-cross-domain/THEOREM-CYCLIC-ALIGNMENT.md) says a graph of named pair reads identifies joint cyclic phase orbits iff each nonempty prime-power layer induces a connected graph. It left sparse optimization open.

Given binary-encoded periods d_1,...,d_r and budget B, deciding whether at most B pair tests suffice is NP-complete, even for **odd squarefree periods, each prime appearing in at most three periods**. Verification requires no integer factorization. A greedy factor-free algorithm achieves a logarithmic approximation in the number of bits of joint phase information. This is complexity for the compact period input, not for an explicitly expanded tournament carrier of size proportional to lcm(d_i).

## 1. Exact factor-free certificate

For a candidate pair graph E, label a present edge ij by g_ij=gcd(d_i,d_j); absent edges by 1. Define
b_ij = lcm_over_paths i→j gcd_over_edges e on path g_e,
with empty contribution 1 for unreachable distinct vertices. The diagonal is d_i. All b_ij divide g_ij. At each p^a, divisibility p^a|b_ij is equivalent to connectivity between i,j using edges whose labels are divisible by p^a; those edges are exactly the selected edges within the prime-power layer. Thus CA2 is equivalent to
b_ij=gcd(d_i,d_j) for every pair.

Compute b by Floyd–Warshall over (lcm,gcd), initialized as above:
    b_ij ← lcm(b_ij, gcd(b_ik,b_kj))
for each allowed intermediate k. For every p^a this independently implements ordinary Boolean reachability, hence is correct simultaneously without factoring any period. Intermediate integers divide the relevant gcd (or diagonal d_i), their bit lengths remain polynomial. This gives a polynomial-time verifier for the selected edges and membership in NP even without supplied factorizations.

## 2. Vertex-cover reduction with two- and three-site prime layers

Start with any simple graph G=(V,F), deleting isolated vertices if desired. Introduce one extra factor o. For every edge uv∈F introduce two distinct odd primes p_uv,q_uv, with no primes reused across edges. Include:
- p_uv in exactly d_o,d_u,d_v;
- q_uv in exactly d_u,d_v.
Each period is the squarefree product of its incident prime labels. The first 2|F| odd primes suffice, have polynomial bit size and can be produced by a polynomial sieve (standard bound on the nth prime). Thus the complete period encoding is polynomial.

The layer for q_uv has two vertices and forces the read uv. After all |F| such mandatory reads are present, the p_uv layer {o,u,v} is connected exactly when at least one of ou,ov is selected. Pairs between nonadjacent original vertices cannot assist any such layer, since no existing prime is shared by those two. Consequently selected star edges at o correspond precisely to a vertex cover of G, and
minimum number of pair reads = |F| + τ(G).
The reverse construction from any vertex cover simply takes all mandatory uv and star reads for its chosen vertices. This equality proves NP-hardness from Vertex Cover, under the stated three-site, odd squarefree restriction. Combined with the verifier, NP-complete. No polynomial-time optimization claim for general layer families follows from knowing each layer separately has a spanning tree.

## 3. Factor-free greedy gain and approximation

Let J=∏d_i/lcm(d_i), the number of joint phase classes. Observing any collection of named pair phases defines a homomorphism of the full phase group into a product of cyclic read groups; its image size is the number of distinct response states. Give the observed bank information value F(E)=log₂ |image|.

For a p^a-layer, adding a selected edge merges two existing components iff the endpoints were disconnected at that layer. Counting prime-by-prime shows the incremental information from reading ij is exactly
F(E+ij)−F(E)=log₂[gcd(d_i,d_j)/b_ij].
Indeed the residual possible unseen difference is all multiples of b_ij modulo gcd(d_i,d_j): along each layer equality of records imposes precisely the component-wise common difference, and CRT combines all digits. Equivalently count each newly merged p^a component pair as one factor p in the image increment. The ratio is an integer ≥1 and can be computed by the factor-free closure.

The function F is monotone submodular: adding more edges can only increase b_ij and decrease every future gain. Full value log₂J is attained by all pairs; any incomplete bank has deficit at least one bit (its image is a proper quotient of the full joint phase group). Let OPT be minimum cardinality. By monotone submodularity, at every incomplete bank at least one edge of a minimum solution has gain ≥ residual deficit/OPT. Greedy choose the largest integer ratio g_ij/b_ij, recompute closure, repeat. After k iterations residual deficit is at most (log₂J)exp(−k/OPT). Thus greedy stops after at most floor(OPT ln(log₂J))+1 iterations when J>1, or trivially zero if J=1. One may write the approximation guarantee F_alg≤OPT(1+ln(log₂J)). The algorithm uses polynomial many gcd/lcm operations, with no factoring. This is an approximation in edge count, not total read-modulus bit cost.

## 4. Exact small check: arbitrary input graph

For every simple graph on r≤5 vertices, the mandatory |F| read set plus a smallest star cover realizes the arithmetic layers. Conversely each missing endpoint cover violates its marked three-site layer. This is a direct exact structural certificate for every graph, not an empirical complexity result. Example G=K_3 has 3 mandatory reads plus 2 star reads, minimum5; a four-vertex cycle has4+2=6. A connected original graph of arbitrary size does not by itself make a single spanning-tree phase bank sufficient.

## Archive and peer links

- [S72 exact prime-layer criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-cross-domain/THEOREM-CYCLIC-ALIGNMENT.md): necessity/sufficiency gives the combinatorial constraint before optimization.
- [S72 response rank and cycle-space repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-response/REPORT.md): a spanning forest works in a single fixed graph, but simultaneous induced-layer connectivity is a different optimization.
- [S72 score-parity birth–death quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-even/SCORE_PARITY_QUOTIENT.md): operator-specific constraints matter; hardness of a compact bank does not imply hardness for all quotient operators.
- Peer [Paley27 semilinear exact-cover lift](https://github.com/eliottcassidy2000/each-problem/commit/06fb849fbf2c0ce438a76ecd925a8edcebb43c09): mixed-plane stabilizers cannot be read from the translation rank alone. The present algorithm likewise retains every prime-power connectivity layer but does not identify these arithmetic tests with Paley packing orbits.

No inference to complexity class collapse, absolute shtuka, Gilbreath or Chan–Pak.
