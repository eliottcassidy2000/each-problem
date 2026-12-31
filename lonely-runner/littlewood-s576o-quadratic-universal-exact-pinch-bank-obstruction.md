# Sharp quadratic obstruction to a universal exact pinch-time bank (S576o)

**Scope:** exact continuous max-min computation for a bounded speed alphabet and prescribed cardinality; not a new unrestricted Lonely Runner proof. [Actual S576o commit](https://github.com/eliottcassidy2000/math/commit/6fa6dcf3e7586fc561ac2f56ac60373f9480e134), including its exact pinch script, output, correction of the coprime-numerator filter, reflection and hypothesis. The script's class predicate is literally a placeholder returning True; its n>=8 tests are samples, not a proof of class-level containment or uniform realization. We isolate the actual PINCH register.

Let M(V)=max_{t in R/Z} min_{v in V} ||vt|| with V a finite k-subset of [1,B], 2≤k≤B. A bank U of times is universal for (B,k) if max over U equals M(V) for every such V. U may be real, not necessarily rational.

## Theorem: order B² is necessary for fixed k

For each fixed k≥2, a universal exact bank has at least
\[
\frac{4}{\pi^2 k(k-1)} B^2+O_k(B\log B)
\]
distinct times in the sense that an explicit family of forced, disjoint reflected maximizer pairs has that cardinality. A universal bank of size (6/pi²+o(1))B² exists. We do not assert equality of the lower and upper leading constants. In particular, replacing the physical pinch bank by a subquadratic universal tick list cannot preserve the exact continuous objective, even for two or three speeds.

### 1. Pair-sum pinch completeness and reduced denominators

The continuous tent envelope is piecewise linear. At a maximum M in (0,1/2), every active speed is at a differentiable nonzero point of its tent. If all active slopes had the same sign, a small move in that direction would strictly increase the minimum; the inactive tent gaps remain positive. Hence two distinct active slopes are opposite. Their distances agree, so (a+b)t is an integer. If M=1/2 all active speeds have half-integral phases and again (a+b)t is integral for any distinct pair. This proves that all global maximizers, not just some, have reduced denominator dividing a pair sum. Positivity follows by taking a sufficiently small positive t. The archive correctly warns that restricting numerators to be coprime to their *unreduced* pair sum discards valid maximizers. A safe reduced bank includes all reduced rational times with denominator d dividing at least one pair sum. For fixed [1,B], all d≤2B−1 suffice. Reflect to [0,1/2], using one per antipodal pair. The elementary totient sum gives size (6/pi²+o(1))B²; this is an upper bound, not an assertion that every such tick is essential.

### 2. Each coprime opposite-parity pair forces its own reflected time

Take 1≤a<b with gcd(a,b)=1 and a+b=d odd. M cannot be 1/2 because a,b would both be odd (if both phases half-integral, t has denominator 2 for coprime a,b). By the pinch lemma every maximizer is p/d. At such times the two residues are negatives, and multiplication by a permutes residues modulo d. Therefore M=(d−1)/(2d) attained at exactly p satisfying ap≡±(d−1)/2 mod d. Since (d−1)/2 and a are units, p/d is reduced. A reflected time pair {p/d,1−p/d} uniquely recovers d and the antipodal class {a,b} via the same equation. Different coprime opposite-parity pairs thus impose disjoint required time pairs on any universal bank.

For k=2 the number of these is exactly Σ_{h odd≤B} μ(h) floor(floor(B/h)/2) ceil(floor(B/h)/2). This counts opposite parity ordered by which is even, i.e. each unordered pair once. Its asymptotic is 2B²/pi²+O(B log B). Every universal exact pair bank must hit all these pairs.

### 3. Padding without losing the mark: an exact forced count for any k

Positive speeds in the two residues ±a mod d form the interleaved sorted list a,b,d+a,d+b,2d+a,2d+b,.... At the pair's maximizing times every one of these speeds has the same distance (d−1)/(2d). Select the first k, keeping the original pair. Its maximum remains exactly the pair maximum, and every maximizing time of the padded set is also a pair maximizer because the pair is present. Thus this k-set still forces exactly its original reflected pair.

The capacity condition for this construction is simply that the kth positive member is at most B. For k=2r, it is (r−1)a+r b≤B; for k=2r+1, it is (r+1)a+r b≤B. For each integer a≥1, count b>a satisfying the corresponding linear bound, gcd(a,b)=1 and opposite parity. This is an exact finite count (not necessarily all forced times by other constructions). In the (a,b) plane the triangle region a>0,b>a with kth-member bound has area B²/[k(k−1)]: its a intercept is B/(k−1), and its length in b is (B−(k−1)a)/r. Coprime opposite-parity points have density 4/pi² in this region. Indeed remove common odd divisors h by Möbius inversion; after scaling by h, half of lattice sites have opposite parity and the boundary discrepancy is O_k(B/h+1). Sum μ(h) over odd h: Σ μ(h)/h²=8/pi². The summed boundary error is O_k(B log B) and the convergent tail incurs O_k(B). This proves the stated leading coefficient for the explicit disjoint forced family. The same proof works for B varying and each fixed k; no uniform error in growing k is claimed.

Equivalently, with d fixed, B=md+r0 and 0≤r0<d, the capacity is 2m+1[a≤r0]+1[b≤r0]. A peer audit obtained the same constant by partial summation of odd totients: the eligible fraction f(d/B)=clamp(2B/d−k+1,0,1), with O(tau(d)) interval-count error, and ∫x f(x)dx=2/[k(k−1)]. The triangle argument avoids the divisor interval estimate.

### 4. Checks

For B=8,12,16,24,32 and k=2,3,4,5,7,13 when k≤B, 714 forced padded sets were independently scanned over **all** reduced rational t=j/h in [0,1/2], h≤2 max(V). Each had exactly one maximizing reflected tick, reduced denominator a+b, value (d−1)/(2d), and no two seeds at a fixed (B,k) had the same reflected time. Exact forced counts (not Monte Carlo):
|B|k|forced pairs|count*k(k−1)/B²|
|--:|--:|--:|--:|
|32|2|217|0.423828125|
|32|3|70|0.41015625|
|32|4|36|0.421875|
|32|5|22|0.4296875|
|32|7|9|0.369140625|
|32|13|3|0.45703125|
|1000|2|202861|0.405722|
|1000|3|67621|0.405726|
|1000|4|33805|0.40566|
|1000|5|20283|0.40566|
|1000|7|9663|0.405846|
|1000|13|2597|0.405132|
The last column tends to 4/pi²≈0.405285. Replay: loop a<b≤B with gcd1 and odd sum, retain if (even k) (k/2−1)a+(k/2)b≤B or (odd k) ((k+1)/2)a+((k−1)/2)b≤B; construct first k terms of the sorted two-rail list. Compare rational margins by integer cross multiplication.

### 5. Limits and cross-archive bridge

This is a lower bound for an exact maximum universal time bank, NOT for a threshold-only certificate at 1/n. It cannot make the sampled self-converse realization reduction rigorous. Restricting to a single fixed speed alphabet lets one prune the adaptive pair list, but the forced primitive addresses defeat uniform subquadratic compression. The previous [minimal clock automata](https://github.com/eliottcassidy2000/each-problem/commit/9f11305e0286c83b766cb93afff2d3c8014d7c21) isolate an orthogonal Boolean state complexity; [Euclid adaptive owner-wall bank](https://github.com/eliottcassidy2000/each-problem/commit/1b10306ce92cacbc82a9a27ab4e21226d476cbd3) is an actual input-dependent threshold approach. Three historical lenses: [sharp inverse denominator budget for marked lattice returns](https://github.com/eliottcassidy2000/math/commit/167640089b7013b2fd80002a3d3e3935caec0238), [marked denominator cost for Fermat circle orientations](https://github.com/eliottcassidy2000/math/commit/c85d9240cd76ff3b0481297e0892abed1bf2825b), [Farey endpoint classification of mechanical repunit-square tapes](https://github.com/eliottcassidy2000/math/commit/3398f7dbbb8442768c0a800832cb0848891beb73). Here the marked reduced denominator is recovered from the actual optimum, rather than a chosen grid. 
