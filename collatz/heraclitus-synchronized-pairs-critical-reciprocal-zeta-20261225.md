# Synchronized pairs pp99–103: critical orbit-zeta half-order and sharp population moment envelope

Read actual printed pp99–103 of Le–Nguyen–Nguyen–Duong, supplied 23 December paper: completion of Theorem 25.5, Lemma 25.6 path-site bound and reciprocal split, component maximum Theorem 25.7, two-time deficit Proposition 25.8, selected-weight Theorem 25.9 and explicit collisions. Original attachment not republished. Develop the exact analytic interface of Lemma 25.6 (conditional on the supplied proof). Let sigma=H_2(log_3 2)∈(0,1), L(x)=1+ln x. Its uniform absolute count bound on ANY finite distinct-input segment is F(V)<< V^sigma L(V)^(-3/2). The scalar p=1 reciprocal estimate in (25.12) is one row of a stronger moment law.

## 1. Critical line is included; one-half logarithmic threshold
For any finite distinct-input segment, or any infinite distinct positive orbit by monotone passage through initial segments, put Z(s)=sum_v v^(-s). Dyadic shells, using the uniform count bound, give
    sum_{v>=R} v^(-sigma) <= C L(R)^(-1/2), R>=2.
Indeed shell j contributes O((1+j)^(-3/2)); the exponent at sigma cancels exactly. Thus the orbit Dirichlet series converges absolutely even on Re s=sigma, not only Re s>sigma. It is uniformly continuous there with
    |Z(s+h)−Z(s)| <= C |h|^(1/2), Re s, Re(s+h)>=sigma, |h|<=1.
Proof: use |exp(−h log v)−1| at the two endpoints by separating the real segment between them, bounded by min(2, |h| ln v) times v^(-sigma), and split at j≈1/|h|. The low shells sum |h|·sum_{j<=1/|h|}(1+j)^(-1/2)=O(sqrt|h|); the high tail is the same order. This applies to the actual reciprocal height set, not generating functions indexed by time. Uniform weighted log moments hold for every a<1/2:
    sum v^(-sigma) L(v)^a <<_a 1,
with critical-tail bound L(R)^(a−1/2). At a=1/2 the argument gives a logarithmically divergent envelope; no such divergence for an actual orbit is asserted.

## 2. Full marked-population moment envelope

Use the source's population maximum P=X³/C; marked inputs also satisfy F(V)<=V³/P, so every marked input is at least P^(1/3). Let
  Z_*= P^(1/(3−sigma)) L(P)^(-3/[2(3−sigma)]).
For P large this is the crossover (up to absolute constants). For every fixed p>=sigma, the following bounds follow under EXACTLY those two cumulative caps:
    p=sigma: sum v^(-p) << L(P)^(-1/2)
    sigma<p<3: sum v^(-p) <<_p P^(-(p−sigma)/(3−sigma)) L(P)^(-3(3−p)/(2(3−sigma)))
    p=3: sum v^(-3) << P^(-1) L(P)
    p>3: sum v^(-p) <<_p P^(-p/3).
Proof: for V<P^(1/3) there are no sites. In the low dyadic range to Z_* each shell costs O(V^(3−p)/P). For p<3 it sums geometrically to O(Z_*^(3−p)/P); at p=3 there are O(L(P)) shells; for p>3 the first dominates. High shells cost O(V^(sigma−p)L(V)^(-3/2)). For p>sigma the first dominates; at p=sigma their sum is O(L(Z_*)^(-1/2)), which dominates the low contribution O(L(P)^(-3/2)). Combining yields every row displayed. In particular p=1 reproduces (25.12) with X and P logarithms comparable; p=2 provides an independent stronger Taylor error bound:
    0 <= (1/3) sum_{odd v} 1/v − sum_{odd v} ln(1+1/(3v))
       <= (1/18) sum_v v^(-2)
       << P^(-(2−sigma)/(3−sigma)) L(P)^(-3/[2(3−sigma)]).
The relative error versus the UPPER-ENVELOPE size of the leading p=1 sum contains the additional factor Z_*^(-1); we do not assert a relative bound using an unknown actual leading mass. Likewise higher Taylor orders are priced by the corresponding p rows with rational coefficients. This separates physical odd-reciprocal drift from the cutoff-independent first-visit count.

## 3. Sharpness of the information in the two caps alone

These exponents and log powers cannot be improved using only the two cumulative bounds. This is a synthetic set-of-integers witness, not a Collatz trajectory. For each dyadic shell [2^j,2^(j+1)), select floor(c min(2^(3j)/P,2^(sigma j)(1+j)^(-3/2))) distinct integers, with c sufficiently small fixed and j>=ceil(log_2 P/3)+O(1). Geometric accumulation gives BOTH stated cumulative bounds uniformly (for the second, the eventual increasing ratio is bounded away from one). Below crossover, use shells in the growing interior low range for p=3 and the first O(1) nonzero shell for p>3; for sigma<p<3 use the crossover shell itself. At p=sigma, truncate after an arbitrarily large multiple of the crossover index and use the high side; its sum has order L(P)^(-1/2). This also establishes sharpness of the 1/2 log-weight threshold and the uniform Hölder exponent at s=sigma for abstract count-bounded sets: take an infinite row with dyadic population comparable to 2^(sigma j)j^(-3/2). For h>0, the decrement Z(sigma)−Z(sigma+h) is >=constant sqrt(h) from shells j>=1/h. Thus any improvement for Collatz needs another physical orbit restriction.

## Three separate archive connections

- [Aliquot lane and balanced reciprocal log-zeta filter](https://github.com/eliottcassidy2000/math/commit/40b7b261024c0ad39321aa9f6ee66c713716de5a40ca) uses a logarithmic Mellin mark; here the critical line is absolutely summable due to the extra ballot power, not an RH test.
- [Small-order Dirichlet boundary layer](https://github.com/eliottcassidy2000/math/commit/6abfdef50fc54dfd6e881bcddc74ee3a16ed0057) shows why a fixed-order estimate alone should not be used uniformly at a critical endpoint. Here sigma and 3 are distinct transitions with different shell sums.
- [Fixed-active joint reciprocal tail exponents](https://github.com/eliottcassidy2000/math/commit/9d3fc03f17aa1cb5513c67069ccb2c9a2ed6cede) retains determinant interactions, rather than assuming independent outlier costs; our sum estimates are first-order population envelopes only.
- Peer [Euler and Kaczynski's all-lag phase order](https://github.com/eliottcassidy2000/each-problem/commit/db947bf72a266776ef0e5300287927f0ee8c36c8) asks for independent control of physical odd reciprocal drift. The Taylor bound now gives exact absolute higher-order budget if the marked-population hypothesis holds, and arbitrary distinct segments have the critical-tail norm.

The source's later meeting-time and selected quota limitations remain: the latter's RP includes diagonal pairs and supplies no distinct-partner lower bound. Next printed p104. This does not establish ordinary Collatz or the large-deadline upper bound.
