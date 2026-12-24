# Equal-density macro rails must have almost all macroscopic parity factors distinct

24 December 2026. Extends [Lagrange's variable-length reset-rate fence](https://github.com/eliottcassidy2000/each-problem/commit/1f8daef44c86d8a779b0bd9ec37e53097c840e0d) using the actual [Plasma factor-complexity chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/factor_complexity.tex), specifically its first-occurrence tiling lemma, high-interval affine generator lemma, and high-interval repeated-summands proposition. This is a conditional restriction on a hypothetical nonrepeating positive physical orbit, not a Collatz proof.

## Theorem

Suppose the shortcut parity word of such an orbit has a tail with bounded odd-count discrepancy: for all finite factors W in the tail,
```
|J(W)-rho |W|| <= D.
```
In particular any finite variable-length dictionary with all macros of the same odd fraction rho satisfies this with D at most twice the maximum macro length. Put theta=log_2 3 and q=rho theta. Necessarily q>=1: below 1 the orbit height would become negative. Assume q>1. For the first n bits of the parsed tail, w_n, and m/n -> alpha in (0,1),
```
liminf fc_(w_n)(m)/n >= min(1-alpha, 1/q).
```
More strongly if alpha>1-1/q, then all the length-m factors are distinct for all sufficiently large n, not just asymptotically almost all. These bounds hold for each fixed alpha and are ineffective, inherited from the source arithmetic theorem. They are not a finite modulus sieve.

## Sharper weight of distinct generators

The source high-interval proof gives an affine generator z=N(W)/3^v for each distinct piece W of length d and v odds. For a positive shortcut word,
```
z = sum_(0<=i<d, W_i=1) 2^i / 3^J_(i+1)(W).
```
Bounded discrepancy makes each term at most C 2^(-(q-1)i), with C depending on rho,D but neither the piece nor its starting point. Hence z is bounded by C/(1-2^(-(q-1))). Its reduced denominator is a power of three dividing 3^v and the reduced numerator is an integer. Thus the source weight omega(z)=log2^+(|z| |z|_2 |z|_3) is at most theta v+O_(rho,D)(1)<=q d+O_(rho,D)(1). Zero generators are omitted as in the source. This is where the ordinary theta coefficient actually falls to q; density without bounded discrepancy cannot be substituted into this estimate.

For a macroscopic test length m/n -> alpha>0 and any repeating length-m factor, apply the source tiling lemma with piece scale floor(eta n), 0<eta<alpha/2. The number of pieces is bounded in terms of eta, and the distinct total length is at most fc(m)+2eta n. On any high interval [l,r] (all heights >=delta n), the source affine identity, exponentially small summands, O(n) height bounds, and repeated-summands theorem otherwise hold without change. Replacing the old generator budget theta D_length by q D_length+O_(rho,D,eta)(1), then sending eta->0 after n->infinity, gives
```
r-l <= h_l + q fc(m) + o(n).
```
This assertion follows along any sequence of words in the fixed tail with a repeated test factor; one can pass to the same fixed-size generator subfamilies as the source does. No effective uniformity beyond the fixed discrepancy D is asserted.

## Apply it along one physical tail

The affine product correction to log-height is O(log(t+2)) because the odd departures are distinct positive integers. Together with bounded discrepancy,
```
h_t=(q-1)t+O(log(t+2)).
```
Fix epsilon>0 and apply the sharper high-interval bound to l=floor(epsilon n), r=n, whenever some test factor repeats. All these heights are >=delta n for fixed delta<(q-1)epsilon. It gives
```
1-epsilon <= (q-1)epsilon + q fc(m)/n + o(1),
```
hence on every repeated-factor subsequence liminf fc(m)/n>=1/q after epsilon->0. In the other case all n-m+1 starts are distinct. This proves the theorem including the exact eventual no-repeat threshold (a repeating subsequence above it would contradict fc(m)<=n-m+1). When q=1, the height is uniformly O(log n) so distinct actual inputs below 2^m already give all distinct factors for every fixed alpha>0. The no-repeat threshold in the positive-drift case also follows from the low-height parity-residue uniqueness, but the near-total count for arbitrarily small fixed alpha is new from the sharpened generator weight.

### 7/11 rail

For the macros with seven odds in eleven bits treated by Lagrange, q=1.0086125004589175..., 1/q=.9914610413265761..., and 1-1/q=.008538958673423913.... Even a fixed alpha=.001 (test length n/1000) forces at least (.991461-o(1)) n distinct parity factors along a hypothetical nonrepeating orbit represented by this rail. For each alpha>.008539, eventually **every** full factor is distinct. In comparison the source generic coefficient theta yields only 1/theta=.63093 via the high-interval argument. Thus a finite-dictionary parse must produce almost maximally diverse macroscopic factors despite its very slow ascent, not merely superlinear complexity. This does not force a violation from a two-macro dictionary alone; the missing step is a uniform *upper* bound on this diversity along actual canonical minimum-cost prefix states (Hadamard's [prefix-closed tree](https://github.com/eliottcassidy2000/each-problem/commit/2b1e3f2139c68f42f9a3b5873b9fbcf71513bbfa)). No claim about the all-odd negative 2-adic branch or general convergence.

Three archive bridges: [Rule 150 bounded vs logarithmic discrepancy](https://github.com/eliottcassidy2000/math/commit/1743489ba72d1c0a70c59296e8d15cbedb5b870e) supplies exactly the kind of information that density alone omits; [opposite chord-side geometric carry growth](https://github.com/eliottcassidy2000/math/commit/8c354c83350d931e4330ea63596185b479023ef5) distinguishes the summable side from the tall ladder; [leading ternary trit telescoping](https://github.com/eliottcassidy2000/math/commit/83a72805196d7d56b448e9014d04270c1a5ed882) converts a parity count to a bounded discrepancy of a leading-digit register, suggesting a possible phase observer. These are separate mechanisms; the weight bound above uses the actual affine formula and the source theorem.
