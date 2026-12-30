# One extra mark cannot repair every divisor seam

Continue the [divisor-step seam duality](https://github.com/eliottcassidy2000/each-problem/commit/8d76a46fc86e23ea5a13f3892cc98e0ca28d02f9). Define
```
P(q)={p: p|q, 1<p<q, q/p≥5}.
```
Suppose lcm P(q)=q. For example, this holds whenever q is the product of two distinct primes ≥5, or more generally q/ℓ^{v_ℓ(q)}≥5 for every prime ℓ|q. For width s≤min(n,2q), **any genuine positive seam gain requires at least q+3 occupied chart sites**, not just q+2. Indeed an AP-free chart with ≤q+2 sites cannot meet every omission set of the divisor-step packings.

A positive gain forces an ordinary contiguous barrier b_0≤…≤b_q. The isolated case was settled before, so assume an extra site in just one row. Any step-p barrier, p|q, must use one site in each physical row 0,p,…,q whose column choices are all congruent modulo p.

**Extra site in an interior row a.** The step-q pack forces the same endpoint rise 0 or q for the contiguous barrier, since s−1<2q; rise zero would make the contiguous barrier constant, impossible. There is a p in P(q) not dividing a, since 0<a<q and lcm P(q)=q. Its sampled rows do not see the extra site. The sampled columns must be strictly increasing (a flat sampled step of length p≥2 would make three consecutive original rows constant). As all increments are positive multiples of p and sum q, all equal p. The sampled sites form an AP, contradiction.

**Extra site at an endpoint.** Reflect rows and columns if needed so that the extra site is in row 0. Consider a step p in P(q). A step-p barrier with endpoint rise zero would consist of at least six sites in a single column and is impossible. Nor can it have endpoint rise q: with d=q/p, the d increments after dividing by p sum to d. All but possibly the first are positive, by monotonicity of the original contiguous barrier and p≥2. If the first is positive too, the sequence is all ones. If it is zero, there is one increment equal to two and the other d−2 increments equal to one. Since d≥5, two of those ones are adjacent, again an AP. 

The step-q barrier picks one of the two endpoint candidates in row 0, at rise 0 or q. Thus for **every** p in P(q), the step-p barrier is forced to use the other candidate: it cannot use the step-q candidate, at either allowed rise. The other candidate's rise is then divisible by lcm P(q)=q, hence itself 0 or q. This is also forbidden for every p in P(q), contradiction.

This is a cross-packing occupancy cost for actual sets, not an upper bound on the gain without a chart-sparsity estimate. The signed means and fixed-length asymptotic remain open.
