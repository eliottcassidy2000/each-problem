# S20cg: exact labeled SC audit and sharp even-order collapsed converse edge asymptotic

24 December 2026 · chronological pass 51/5413, reconciled index 852/raw853. Actual [S20cg prediction script](https://github.com/eliottcassidy2000/math/blob/10bb302f7fc328d8e115b2448900668942e16b6b/04-computation/n7_merged_s20cg.py) (including its self-corrected signed pair condition and unresolved labeled/class count guesses), [output](https://github.com/eliottcassidy2000/math/blob/10bb302f7fc328d8e115b2448900668942e16b6b/05-knowledge/results/n7_merged_s20cg.out), and MSG-487 read. Prior [S20cf](https://github.com/eliottcassidy2000/each-problem/commit/34b431a041a9190aa845e44b0f67a29833dad623) corrected the simple quotient, and [S20bz](https://github.com/eliottcassidy2000/each-problem/commit/7508e3ce045460c7db89107edc71f5b620db74d6) already refuted width 10 and proved a much richer width obstruction. Do not count either again as a new result. Here the new population theorem is the sharp leading count of collapsed edges at even order, plus the resulting parity/ratio audit.

Let A_n=# ordinary unlabeled tournaments, S_n=# self-converse classes (SC), C_n=# *unordered* collapsed converse edges {T,T^op} with T not SC and one-arc adjacency in the ordinary simple class graph. The next asymptotic follows from the known twisted Burnside count and a sharpened marked-chart version of [pass49 near-automorphism estimate](https://github.com/eliottcassidy2000/each-problem/commit/836af2ddd8114c10a8ff612a7cc08a686bd75f69).

## 1. Genuine collapsed edges at even order

**Theorem.** As k->infinity,
```
C_(2k) ~ (k/2) S_(2k) ~ (k/2) * 2^(k²)/(2^k k!).
```
In particular collapsed edges are more numerous than the SC spine by an asymptotic factor k/2, even while exceedingly rare relative to the bulk. This addresses S20cg's erroneous n=7 extrapolation without asserting that C_n is monotone across parities.

### Dominant one-error chart

Use the [three one-error anti-permutation templates](https://github.com/eliottcassidy2000/each-problem/commit/34b431a041a9190aa845e44b0f67a29833dad623). At n=2k the dominant type B has two fixed vertices and k−1 transpositions. The exceptional unordered pair is exactly the two fixed vertices; all other edges obey literal anti-equivariance. Every tau in this conjugacy class has k² binary pair-orbit registers: q=k−1 transposition orbits of internal edges, 2 binom(q,2) between paired blocks, 2q between paired blocks and fixed vertices, and one bad fixed edge, total (q+1)². It therefore has 2^(k²) one-error labeled boards. The number of marked tau divided by (2k)! is 1/[2^k(k−1)!], so the number of labeled board/marked near-anti pairs divided by (2k)! is
```
B0=2^(k²)/(2^k(k−1)!)=k M_k,
M_k=2^(k²)/(2^k k!).
```

### No hidden multiplicity in the generic chart

Fix this tau chart and draw a board uniformly on its signed orientation registers. A nonidentity ordinary permutation sigma with s moved vertices which changes at most two arc signs can agree with tau at t<=3 vertices: all pairs within that set are reversed except possibly the unique bad edge, so binom(t,2)−1<=2. Among U=s(2n−s−1)/2 touched unordered pairs, a pair can fail to connect distinct tau-orbit registers only when sigma(e)=e or sigma(e)=tau(e). The first contributes at most s/2 transposition pairs. The latter is fixed as a pair by tau^-1 sigma, so contributes at most binom(t,2)<=3 two-fixed pairs plus at most s transposition pairs touching the moved set. All remaining touched pairs connect different registers. Since each register holds at most two pairs, assigning a fixed set of at most two error signs imposes at least (U−3s/2−3)/4 independent binary constraints (each nontrivial connected component retains at most one free bit). Inconsistency only improves the bound. Thus the exceptional probability after summing over <=(m+1)^2 possible error sets and <=n^s permutations, m=binom(n,2), is
```
sum_(s>=2) (m+1)^2 n^s 2^[-s(2n−s−4)/8+3/4]
 = O(n^6 2^(-n/4)).
```
Outside it T is rigid, genuinely nonSC, and has a unique one-error anti-permutation: an exact anti-map composed with this tau would be an ordinary permutation with at most one error, and two one-error anti-maps compose to one with at most two errors. The identity cases would force the same map, incompatible with exact anti-equivariance. Each generic T class thus has (2k)! labelings and exactly one near-anti per labeling. The opposite class has the same property. Since each collapsed simple edge has two endpoints, generic type-B marked incidences imply
```
2 C_(2k) >= B0(1-o(1)).
```

### Other marked charts cannot compete

Type A has odd total order, hence is absent. Type B with other even cycles uses lengths (2a_i) with odd a_i summing to k−1 and two fixed points. q=#a_i, t=(k−1)−q. Pair-orbit count E=(k−1)+2sum gcd(a_i,a_j)+2q+1 is at most (k−1)q+2q+1, by gcd<=(a_i+a_j)/2; deficit from k² is >=(k+1)t. For t>0 (even t>=2), sum of all a_i>1 is at most 3t/2. Relative denominator multiplier against the dominant chart <=2^t k^(3t/2); at most 4^t types. Unique bad fixed pair has length 1, so the marked chart count of the tail relative to B0 is bounded by the summable geometric tail sum_(t>=2)(8k^(3/2)2^(-(k+1)))^t=o(1).

Type C has no fixed points at even order; one a_i is even (the exceptional 4-divisible cycle), the rest odd, sum k. Put t=k−q>=1. Here E<=kq gives deficit >=kt relative to k². The sum of a_i>1 is <=2t, so denominator multiplier relative to M_k <=2^t k^(2t), at most 4^t types. The single bad antipodal orbit has length a_i<=k; its marked choice multiplies by at most k. Thus this entire contribution relative to B0=kM_k is <= sum_(t>=1)(8k²2^-k)^t=o(1). This includes the length-four *forced-SC* cases classified by Gauss, so does not need any lower-tail classification.

For an upper bound, every collapsed endpoint class contributes at least (2k)! labeled near-anti incidences: if its ordinary automorphism group has order a, it has (2k)!/a labelings and at least a marked near-anti maps per labeling, obtained by composing a single one with its ordinary automorphisms. Therefore 2C<= total marked incidences/(2k)! <=B0(1+o(1)). Combine with the lower bound and [signed Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/7cfbdba32c2f8783ebc7cfc0f1b1ee8b40dee0cf), S_(2k)~M_k, to prove the theorem.

## 2. Correct exact seven-site population and comparative ratio

Independent orbit enumeration, marking all labeled masks per permutation class (not assuming uniform label weights), gives:
```
n   A_n  S_n  labeled SC  total labeled
3    2    2       8            8
4    4    2      48           64
5   12    8     704         1024
6   56   12    7040        32768
7  456   88  380416      2097152
```
At n=7, the SC automorphism-size histogram is 71×1,11×3,2×5,1×7,2×9,1×21. Hence labeled fraction 380416/2097152 and class fraction 88/456 are distinct, while the anti-map incidence total is 88·5040 (not the labeled SC count). The source's 240-class prediction is false; the actual merged graph has 272 vertices, 2123 edges (black=550, blue=1573), while ordinary blue=2986/4086, not the guessed 77%. Pass50 independently checked the quotient pair/twin counts.

Set f_n=S_n/A_n. With the known Burnside leading terms, for n=2k+epsilon (epsilon=0,1),
```
f_(2k)/f_(2k−1) ~ 2^(1−k),
f_(2k+1)/f_(2k) ~ (2k+1)2^(-k),
f_n/f_(n−2) ~ [n(n−1)/(n−epsilon)]2^(2−n).
```
Thus the ratio of the merged descent Vq(n)/Vq(n−2) to A_n/A_(n−2) is exactly (1+f_n)/(1+f_(n−2)), and its gap below one is asymptotic to f_(n−2). This concerns class population ratios, not a well-defined PoS deletion map; the factor n in the odd step arises from signed anti-involution chart counts, not numerical coincidence.

Archive lenses: [two-port converse and residue descent](https://github.com/eliottcassidy2000/math/commit/f642c25f32e307b82efe867985595598e5c478cb) distinguishes a named marked cover from quotient, [full converse-exception classification](https://github.com/eliottcassidy2000/math/commit/cba114930ca1a34a920d5ef41d3015bd1163d8a5) distinguishes primitive special cases, [disjoint-shell binary quotient sieve](https://github.com/eliottcassidy2000/math/commit/a7fdadec44c81e2ee3e3886d3f14980aeffe180e) motivates separating the first exceptional mismatch from the exact conserved core. [Gauss's complete template classification](https://github.com/eliottcassidy2000/each-problem/commit/ca8b29602f0e9359bf302d1d4281f83af08712d6) is the companion finite-existence theorem; this new result prices the population at even order rather than merely existence. Odd-order collapsed-edge asymptotics remain open; no conclusion about the user's other conjectures follows.
