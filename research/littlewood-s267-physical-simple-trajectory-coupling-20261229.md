# S267: polynomial-time dynamic equivalence of physical and simple merged tournament walks

Transfer 1314, chronological index 1050. [Pinned S267](https://github.com/eliottcassidy2000/math/commit/6eb57b044b848e95532e5a8c74503f94a8301122) extrapolates the simple converse-merged metagraph Markov gap 2/n from n=5,6. The physical cube quotient instead has exact gap 4/binom(n,2), as established separately. Here is a new trajectory-level comparison, which does NOT transfer spectral gaps without controlling rare traps.

Let M=binom(n,2), G=S_n×C2 act on labeled tournament orientations by relabeling and optional global converse. Write P for the quotient walk obtained by flipping a uniformly chosen physical edge, counting loops and multiplicities; Q for the simple merged graph random walk (remove loops and identify parallel neighbors). Then for every integer t≥0 the total variation distance of the entire length-t path laws, started from their respective stationary distributions, is
```
O((t+1)n^6 2^(-n)).
```
In particular the error tends exponentially to zero at every polynomial time scale. This is a stationary path-law result, not a uniform worst-start bound.

## Proof: an exceptional-neighborhood count

Call a labeled board bad if some nonidentity g∈G has Hamming displacement ≤2, so the definition is G-invariant. On a good orbit there are exactly M distinct neighboring orbits and no loops. Indeed if two different flips meet after g transport, triangle inequality gives displacement≤2; the identity cannot map two distinct labeled flips to each other. A loop would give displacement≤1. Thus P=Q on good states and the extended stabilizer there is trivial.

For a permutation σ moving s>0 vertex labels the number of unordered pairs touching its support is s(2n−s−1)/2. Among these there are at most s/2 fixed pairs (transposed endpoints); every other pair orbit has length≥2. Thus the orbit deficit is at least s(2n−s−2)/4. A signed pair-orbit displacement pattern consists of the named mismatch positions relative to the action; specifying those positions leaves at most two initial orientations per orbit, with consistency possibly forbidding the pattern. The sign is allowed to include global converse. So for either sign
```
Pr[d(T,σT or σ converse(T))≤2]
 ≤ (1+M+binom(M,2)) 2^[-s(2n−s−2)/4].
```
Identity with converse has displacement M, excluded for n≥3. Number of σ moving s is ≤n^s, s≥2. For s≤n/2 the successive ratios of n^s2^[-s(2n−s−2)/4] are at most n2^[-(n−3)/4] for sufficiently large n. First term n²2^{-(n−2)}; high half is bounded by n^(n+1)2^{-n(n−2)/8}. Union bound yields ε=Pr_bad=O(n^6 2^-n). This also covers all exact stabilizers and the bound on their expected nonidentity sizes, since the argument bounded the sum of probabilities, not merely the union.

The physical stationary distribution π is the pushforward of uniform labeled boards, because the cube walk is stationary under that measure. Let u be uniform on all quotient classes. By orbit-stabilizer and Burnside, its weighting over labeled boards is proportional to |Stab_G(T)|. Since E(|Stab|−1)≤O(ε) in the same absolute bound and good states have stabilizer 1, both TV(π,u) and u(bad) are O(n^6 2^-n). The stationary distribution ν for Q is proportional to simple degree. Good degree is M; every degree≤M. Accordingly TV(u,ν)≤O(u(bad)), by normalization and the fact all good weights coincide. The graph is connected because cube edges project to quotient edges; for sufficiently large n the degree and stationary laws are well-defined.

Maximally couple π and ν initially (mismatch O(ε)). On agreement and a good current state use identical transition randomness, since P=Q there. A stationary P trajectory visits the bad set at any one time with probability ε, so the probability of a bad visit at one of the t transition starting times is≤tε. This bounds the probability of any disagreement of the entire two trajectories; TV is no larger. QED.

## Meaning and limits

For any bounded statistic of a polynomial-length history (in particular named Hamilton-count threshold or class-change event) the physical and simple experiments have the same asymptotic probabilities. For the physical walk the invariant degree-two score-square mode establishes the true cube-quotient gap. The present theorem doesn't show that an eigenfunction localized on exponentially rare exceptional orbits has negligible Rayleigh quotient, so it does not establish the unweighted simple-graph gap asymptotic. Nor does it prove 2/n, or the archived unweighted adjacency-eigenvector correlation at higher orders.

Three archive lenses: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [signed spectral moments](https://github.com/eliottcassidy2000/math/commit/34f52b19c823a784420e3fb0afc058fdce4de650), [physical disjoint-pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The peer's [bulk spectral centroid](https://github.com/eliottcassidy2000/each-problem/commit/23de445f443d49b68821818a055190d0917e814e) controls a single spectral law rather than a path coupling. The [cycle-index support bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/e14f4b6bf550a19c99cbac20146eaf294ad0936d) explains why low-support permutations control the error, but even permutations must now be retained because a small signed displacement need not vanish.
