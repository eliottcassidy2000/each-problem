# The archived arc-flip truncation: exact omitted port kernel and sharp first two maxima

Transfer 307/5413, [opus S2 March 5](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb). This source verified a formula with 3-cycle complement H weights but unweighted longer cycles through n=7. The omitted weights do matter from n=8; the following gives their full conditional response, worst case, and sharp first two order maxima. Uses the already established odd-cycle formula H=I(Omega,2), not a new proof of it.

## Exact port diagnostic

Fix base B on m=n−2 vertices, ports i,j with i→j, and let p_x=1[x→i], q_x=1[x→j]. Let E=actual H(T)−H(T flipped at ij) minus the archived expression (which includes correctly weighted triangles and unweighted longer odd cycles).

Every affected packing contains exactly one odd cycle using ij, since cycles are vertex-disjoint. For each odd S⊆B of size>=3 and each directed Hamilton path on S from a to b, the difference of cycle occurrences is (1−q_a)p_b − (1−p_a)q_b. In the exact formula its multiplicative weight is H(B−S), whereas the archived longer-cycle term has weight 1. Hence define the nonnegative W by

    W_ab = Σ_{odd S, |S|>=3} [H(B−S)−1] · #Hamilton paths a→…→b on S,
    E/2 = (1−q)^T W p − (1−p)^T W q.                (1)

All weights nonnegative by Redei (H>=1 including the empty convention). The omitted term has exact maximum absolute value over all ports
    M_B = 2 Σ_ab W_ab = 2 Σ_{odd S, |S|>=3} H(S)[H(B−S)−1].     (2)
Triangle count and path counts alone on the full B do not in general give this joint split. The simple source/sink probes p=1,q=0 and its swap attain ±M_B by every term attaining ±1. For m<=5, W=0. For m>=6, W=0 iff B is transitive: if a directed triangle exists choose any disjoint triple S, then H(B−S)>=3 by the odd-cycle formula and H(S)>=1; conversely a transitive base has all complement H=1. Thus for every cyclic base with >=6 vertices there are port choices witnessing a failure, not merely an exceptional random board.

A complete criterion for maximizing ports: for every W_ab>0 require p_b=1,q_a=0 and (p_a=1 or q_b=0). These are necessary and sufficient term by term (negative maximizers obtained by swapping p,q). No assertion of uniqueness for arbitrary B.

## Marked response information

Write alpha=p−q, tau=p+q−1, w=(W+W^T)1, K=W−W^T. Then (1) is exactly
    E = alpha^T(w+K tau).
For independent fair port bits the vector (alpha_x,tau_x) is uniform over (+/-1,0),(0,+/-1), independently across x. Orthogonality gives E[E]=0 and
    Var(E) = ||w||²/2 + ||K||_F²/4.
Indeed each linear term is orthogonal to each bilinear term, and two distinct ordered products alpha_x tau_y are orthogonal, even if their ordered pairs reverse (alpha_x tau_x=0). Conditional on tau, the active alpha_x are independent fair signs and this is an exact Rademacher law. The omitted correction cannot read the full symmetric W, only symmetric degree sums plus skew W; no extra matrix entries are needed for the response. Explicit reconstruction from m+binom(m,2) port probes: (p=e_b,q=0) gives twice column sum b; (p=e_a,q=e_b) gives twice column sum a minus b plus twice K_ab. These recover w since row-minus-column vector is K1. This is sufficient, not a lower bound for physically realizable B.

## Sharp global maxima at n=8 and n=9

For m=6,7 the only eligible S with nontrivial H(B−S) has |S|=3. On complement size 3 or 4, H−1=2c3, since directed odd cycles are only triangles and no two are disjoint. H(S)=1+2c3(S). Let c3 count directed triangle supports in B and d2 count unordered disjoint pairs. Double counting (2) gives
    M_B = 4 [binom(m−3,3)c3 + 4d2].

m=6: c3<=8 by minimizing sum binom(outdegree,2), and d2<=c3/2<=4 since each triangle has just one complementary triple. Thus M_B<=96. Attained by the cyclic triangle with each vertex replaced by a transitive pair: its 8 triangles choose one vertex per fiber and each has cyclic complement. Exact absolute maximum is 96 at n=8.

m=7: c3<=14 by the same score argument, and d2<=c3<=14 since each four-vertex complement has at most two triangles. Thus M_B<=448. Attained by the regular carousel on Z7 (forward differences 1,2,3). Its cyclic triples have gap multiset (1,3,3) or (2,2,3), one rotation orbit each. Representative {0,1,4} has exactly two cyclic triples in its complement, {2,3,6},{2,5,6}; representative {0,2,4} likewise {1,3,5},{1,3,6}. Thus d2=14. Exact absolute maximum is 448 at n=9.

Full finite base census: all 32768 labeled m=6 boards have maximum at exactly 240 boards, all score (2,2,2,3,3,3), c3=8,d2=4. All 2097152 labeled m=7 boards have maximum at exactly 720 boards, all regular, c3=14,d2=14. These counts agree with the exhibited classes (240 for cyclic three pairs, 720 for carousel), hence those are unique base types by counting. For latter, automorphisms are rotations: the out-neighbors of each vertex form a transitive chain, so its successor and all vertices are determined. For former the displayed partition into pairs yields 240 distinct boards: two vertices of a pair have identical outside relations; across pairs they do not. Thus 15 pair partitions, two cyclic orders, 8 orientations within pairs. No uniqueness claim outside these two orders.

## Exact controls

Enumerated all base boards at m6,m7; compute each triple's cyclicity from the three orientation bits, then count disjoint pairs. 420 seeded random literal flip checks n5..11 reproduced (1) using subset Hamilton DP, including first n8 mismatch actual 50, old 46, correction 4. All 4096 port choices on the six-site extremizer and 16384 on the seven-site extremizer checked exact mean zero, variance 864 and 14672 respectively, and maxima as above. Reproduction needs only the path DP with named start run for each a; W_ab is the sum of its endpoint entries weighted by complement H−1. All counts exact integers.

## Cross-archive lenses

- [Anti-automorphism Burnside census](https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a): converse swaps sign of the port correction, and the same absolute residual can live in distinct labeled boards. Our extremal base census keeps physical labels and establishes types by counting, not only a quotient total.
- [Reciprocal-lift guardrail](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430): finite packet equality did not control an analytic tail; here unweighted long-cycle equality misses positive complement weights, with a genuine sharp first failure.
- [Extended sieve at q=15](https://github.com/eliottcassidy2000/math/commit/c2785528fcb887919f38b14decede54691d30218): a widened forbidden window invalidated the small-window test; our m=6 threshold likewise marks the first possible disjoint long-cycle/triangle correction.
- [Euclid's Paley edit radius](https://github.com/eliottcassidy2000/each-problem/commit/9efffd32c2e774c69f373fa1c5a79f5261262628): uniform editing estimates require the higher terms even when the first term is exact. Here all residual packing terms collapse to a concrete endpoint kernel, not a Pfaffian distance bound.

Next: exact M_B extremizers for m>=8, now with multiple complement weights. Can the first two maxima be joined by a general carousel extremality theorem for this specific residual (not Hamilton count)? No major conjecture claim.
