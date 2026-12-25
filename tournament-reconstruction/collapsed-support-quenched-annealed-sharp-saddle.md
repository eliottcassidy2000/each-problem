# Collapsed odd-cycle supports: no typical/annealed separation at n/log n

This answers the next-scale question for the [collapsed-support partition count W](https://github.com/eliottcassidy2000/each-problem/commit/6bf3a7ecd7826e58aa42e3a19c12ee7554fb826e), with weight 2 per chosen odd strong support. The log of a typical W, the log of E W, and log max W all have the same expansion
```
 n log n − n log log n − n
 + n(log log n+1)/log n
 + O(n(log log n)^2/(log n)^2).
```
In fact, relative to the ideal full-support count U defined below, all three lie within O(sqrt(n)(log n)^(5/2)) in the logarithm (for the random quantity, with high probability). The annealed penalty is more precise: log U−log E W ~ 2 sqrt(n log n). This does not prove that the typical penalty has this same much smaller leading constant.

## All-size ensemble and a small normalization price

Use singletons for unused sites and two colors for each nonsingleton odd block. The count with all odd blocks allowed is U_n=n![z^n] exp F(z), F(z)=2 sinh z−z. Let r solve r F'(r)=n. A uniform ideal colored partition has the independent-Poisson block counts, of means r for size 1 and 2r^l/l! for odd l≥3, **conditional on** their total size S being n. Given the sizes, assign labels uniformly and choose each color fairly.

We only need the elementary conditioning bound Pr(S=n)≥exp(−O(r² log r)). For sizes l≥3 through ⌈10r⌉ take their Poisson counts at the integer parts of their means; take zero above that cutoff. The removed upper tail has total expected size O(1), by the factorial bound l!≥(l/e)^l and the ratio test. Set the singleton count to absorb the leftover size, between r and O(r²), since rounding one count at each size loses ≤sum_(l≤10r)l. The singleton probability costs exp(−O(r² log r)); the other O(r) prescribed Poisson modes, each of mean ≤n, jointly cost at worst exp(−O(r log n)). The same bound holds if the nonsingleton means are additionally thinned by their strong probabilities and the saddle is chosen for those means. No local CLT is needed.

Consequently
```
 log U_n = log n! + F(r) − n log r + O(r² log r).
```
From rF'(r)=n, writing L=log n and u=log log n, one gets r=L−u+O(u/L), log r=u−u/L+O(u²/L²), and F(r)=n/L+O(nu/L²), which gives the displayed expansion.

## Typical board: delete bad blocks, not partition sizes

For an l-tournament write q_l for the probability of not being strong. Dominating cuts of size 1 give sources or sinks. Their union has probability 4l·2^(−l)+O(l² 4^(−l)): each single source/sink event has probability 2^(−(l−1)), and any compatible pair intersection specifies at least 2l−3 arcs. The union bound over cuts with smaller shore k≥2 contributes only O(l²4^(−l)): factor the k=2 exponent using k(l−k)=2(l−2)+(k−2)(l−k−2), then sum the geometric upper bound for k≤l/2. Thus q_l=4l·2^(−l)+O(l²4^(−l)); in particular q_l≤C l·2^(−l).

For any fixed labeled ideal partition, the tests of its nonsingleton blocks use disjoint arc sets. In the unconditioned Poisson model, therefore, the bad-block counts can be taken independent Poissons with means λ_l q_l, where λ_l=2r^l/l!. Given S=n this represents the joint choice of ideal partition and uniform tournament. If B is the number of vertices in bad blocks,
```
 log E exp(B/r)=sum_l λ_l q_l (exp(l/r)−1)=O(r exp(r/2)).
```
Indeed bound the sum by a constant times sum l(r exp(1/r)/2)^l/l!. For K=ceil(C₀r² exp(r/2)) with C₀ large, the exponential tail is exp(−Ω(r exp(r/2))). Conditioning on S=n costs only exp(O(r² log r)); the tail remains exponentially small on its own scale. By Markov over T, with high probability at least half the ideal colored partitions have B≤K, and the failure probability is still exp(−Ω(r exp(r/2))).

Repair such a partition by making every bad block into its constituent singletons, keeping all other colors. Each resulting eligible colored partition has at most sum_(k≤K) binom(n,k) k^k 2^k preimages: choose the altered singleton set and recover its old partition and colors. Its logarithm is O(K log n). Thus log U_n−O(K log n) ≤ log W(T) ≤ log U_n with high probability. This is O(sqrt(n)(log n)^(5/2)). The same bound holds for log E W and log max W by sandwiching. The small failure probability and 0≤log W≤log U also give the same bound for E log W.

## Finer correction for the expectation

The expected EGF is exp G(z), G(z)=F(z)−D(z), where D(z)=2 sum_(odd l≥3) q_l z^l/l!. The cut estimate gives
```
 D(r)=4r cosh(r/2)−4r+O(r² exp(r/4)) ~ 2r exp(r/2).
```
Let r_g solve r_g G'(r_g)=n. It lies in [r,r+1] for large n, and r_g−r=O(r^(3/2)/sqrt(n)): at r the size deficit is rD'(r)=O(r² exp(r/2)), whereas the slope of sG'(s) on this interval is Θ(n). The movement changes G(s)−n log s by O(r²), from its derivative at r, −D'(r)=O(r exp(r/2)), and the second derivative O(n/r) on the interval. Apply the same elementary Poisson conditioning bound at r_g. Hence
```
 log U_n − log E W = D(r)+O(r² log r) ~ 2 sqrt(n log n).
```
This is a penalty from nonstrong blocks, not the much larger multiplicity loss from identifying different Hamilton cycles on the same support. The gap between log E W and typical log W at the square-root scale is still open here.

Archive joins: [S71h's cycle-support audit](https://github.com/eliottcassidy2000/math/commit/f5a136589f467138572a1a136052f8d95a5a897d) identifies which multiplicity was dropped; [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) suggests counting source/sink events before overlapping errors; [the sparse-gap four-comb audit](https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f) motivates charging actual exceptional blocks rather than their worst surrounding scale.
