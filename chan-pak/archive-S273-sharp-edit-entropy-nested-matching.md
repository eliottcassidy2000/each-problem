# S273: sharp Hamiltonian entropy per microscopic arc edit, and eventual nested maximizer

Archive pass204. [S273 microscopic entropy theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/microscopic/PROOF.md) realizes arbitrary entropy with vanishing normalized distance to the transitive tournament. We sharpen its O(n)-edit constructions to the **exact minimum CONSTANT arc-edit budget** for every finite entropy, and identify the eventual unique optimal reversal arrangement at each fixed budget.

Let H_max(n,d) be the largest Hamilton-path count among tournaments with an ordering of their n vertices having at most d backward arcs (equivalently distance≤d from the transitive type). A backward arc is an actual reversal relative to that order, not a modular arrow.

## 1. Each descent opens one path slot; exact asymptotic

A Hamiltonian path using r backward arcs has an ordered list of distinct such descents. There are at most (d)_r possible lists. Its intervening r+1 increasing runs are determined by assigning the remaining vertices to run slots, hence ≤(r+1)^n possibilities per list. In particular
```
 H_max(n,d) ≤ (d+1)d! (d+1)^n.
```
For a matching of d backward arcs between the first d (low endpoints) and the last d (high endpoints), put L=n−2d middle vertices. Every ordering of the d matched descents and every assignment of the L middles to the d+1 increasing runs gives a legal Hamiltonian path. The low and high endpoints alternate through the chosen returns; distinct returns have the forward seam required even when a middle run is empty. Thus at least d!(d+1)^L paths.

**Sharp fixed-budget asymptotic (d fixed):**
```
 H_max(n,d) ~ d! (d+1)^(n−2d).
```
Paths using fewer than d backward arcs contribute O_d(d^n). If the d arcs form a matching, their endpoints are distinct, so at most d!(d+1)^(n−2d) paths use all of them. If they are not a matching, either no path uses them all (two arcs share source or target), or a shared head-tail forces consecutive descents with no free vertices in that intervening slot. At most d free slots remain; their contribution is ≤d! d^n. Combine with the matching construction. d=0 is transitive H=1.

More generally for 1≤d≤n/2:
```
 log H_max(n,d)=n log(d+1)+O(d log(d+1))
```
with absolute constant. This follows from the two uniform bounds, not from assuming a fixed d in a growing-d asymptotic.

**Exact edit price of ANY prescribed finite entropy λ≥0.** The least constant d for which some sequence of n-vertex tournaments at distance≤d from the transitive type satisfies log H/n→λ is
```
 d_min(λ)=ceil(exp(λ))−1.
```
Lower bound from the run-slot upper bound. For λ>0 choose that d and a separated matching of d returns on a contiguous active interval of size floor(λ n/log(d+1)) (≥2d for all sufficiently large n); pad outside ordinally. The active interval's count has log H = active_size·log(d+1)+O_d(1), and padding preserves H. λ=0 uses transitive. Thus the entire finite entropy continuum occurs within a BOUNDED number of arc edits, with sharp integer cost. For d_n→∞, d_n=o(n), separated matchings give log H/n~log(d_n+1) while the normalized edit distance is O(d_n/n²). This explicitly quantifies divergent entropy.

## 2. Eventual uniqueness of separated endpoint shores

For a matching of d descents, if a non-endpoint vertex v lies outside the common interval between all low and all high endpoints, then it cannot be assigned to at least one required increasing run in ANY ordering of all descents: it is smaller than some run's prescribed starting endpoint or larger than some run's prescribed ending endpoint. Its slot choices≤d instead of d+1. Hence all-d contribution ≤d! d(d+1)^(L−1). If NO free vertex lies outside the common interval, and L≥1, the low endpoints are exactly the first d vertices, and the high endpoints exactly the last d. This is the separated matching arrangement above.

All other cases lose a constant fraction of the leading term or have base≤d. In particular an explicit sufficient threshold for every maximizer to be separated matching is
```
 (d+1)^2 d^(2d) (d/(d+1))^L < 1
```
(for d≥2). Proof: all lower-descents contributions≤d d! d^n, or ≤(d+1)d!d^n including the nonmatching all-descents case. The displayed condition puts that below the missing share d!(d+1)^L/(d+1). This establishes eventual classification by actual edit geometry, not a sampled guess.

## 3. Which matching? Reverse permutation wins the second exponential layer

Index low vertices i=0,...,d−1 in increasing order and high vertices similarly; matching π reverses high π(i)→low i. For separated endpoints the full-d leading term is exactly d!(d+1)^L for EVERY π. Now count paths using exactly d−1 returns, missing pair i. For a fixed ordering of the used descents, the unused low vertex can occupy i+1 slots (initial slot or after a smaller used low); the unused high vertex can occupy d−π(i) slots (final slot or before a larger used high). Every middle vertex has d choices. The only invalid increasing-run adjacency is the forward arc of the unused reversed pair: if the unused endpoints belong to one slot and there is no middle vertex there, subtract. There are at most d(d−1)^L such assignments per ordered history.

Hence uniformly over permutations π with d fixed,
```
 H_pi = d!(d+1)^L + (d−1)! S(pi) d^L + O_d((d−1)^L),
 S(pi)=Σ_(i=0)^(d−1) (i+1)(d−pi(i)).
```
The first error is the excluded adjacency just described. Paths with ≤d−2 returns have at most d−1 slots and at most 2d finite endpoint choices, so contribute the same error order. One may bound absolute error by C_d(d−1)^L with C_d=d d!+(d−1)d!(d−1)^(2d).

Rearrangement inequality gives unique maximum S=d(d+1)(2d+1)/6 at the reverse permutation pi(i)=d−1−i, and the integer gap to every other permutation is ≥1. For L so large that 2 C_d((d−1)/d)^L < (d−1)!, that second exponential layer dominates all error. Combining with §2:

**For every fixed d, at all sufficiently large n, the unique maximizing backward-arc pattern in the chosen order is the perfectly nested set**
```
 n−1→0, n−2→1, ..., n−d→d−1.
```
In particular H_max has the two-term expansion
```
 d!(d+1)^(n−2d) + (d−1)! [d(d+1)(2d+1)/6] d^(n−2d) + O_d((d−1)^(n−2d)).
```
Here uniqueness refers to the maximizing ordered reversal pattern; hence also the corresponding unmarked tournament. No claim that the sufficient cutoffs are sharp. At n=2d the nested matching need not maximize: the exact hostile n6,d3 has maximum41 versus nested37 (three overlapping returns). For d2 nested and L≥1 the explicit count is 2·3^L+5·2^L−1, consistent with the two layers.

## Controls and archive dictionary

13,700 exact Hamilton subset-DP boards across n=4..9 and 1≤d≤min(3,floor(n/2)). Perfect nesting uniquely maximizes d1 throughout, d2 from n5, d3 from n7 in that window. n4,d2 has six ties and n6,d3 is the overlapping exception just named. No extrapolation of empirical onset is used. Additional separated-matching permutation controls d≤4 with L=4 show each maximum at reverse permutation; ranges 17, 225–241,3233–4001,53729–80929 for d=1..4.

* [March opus S301](https://github.com/eliottcassidy2000/math/commit/528c5fb6b463021d25d95c1a9eddcd061b918d8c): metric quotient by Hamming arc flips. Here the meaningful metric ball about transitive has an exact maximum exponential entropy and a named eventual nested reversal shape.
* [June mac-mini S18](https://github.com/eliottcassidy2000/math/commit/d9239399e06d6455919f802291ffbb79b034abca): 7/89 binding-pair and new 14/183 near-AP patch (historical numerical comparison, not global minimality). Here separating all low/high endpoints maximizes the first layer and a binding matching order resolves the second layer; finite exceptions explain why a single small configuration cannot determine general geometry.
* [July death-star S17](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): shape-completion and fragmentation thresholds replace a monotonicity assumption. Here shared backward vertices fragment a possible path history and remove one full increasing run, a rigorous exponential penalty.
* [Euler S67i](https://github.com/eliottcassidy2000/each-problem/commit/feb2dc603d527ce448f0f11369e9ff8f9492a28c): first cheap deletion support is not the cycle multiplicity. In the present sharp two-layer maximum, the first entropy layer reads only a matching of return arcs; the second reads their actual nested ordering.

This does not prove that all odd Hamilton counts are attained. It gives an exact entropy/edit budget and eventual extremal graph shape for the transitive-limit sector, with no major open theorem invoked.
