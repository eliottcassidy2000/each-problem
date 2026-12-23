# S34: logarithmic prime witness denominator for up to six arbitrary large outsiders

Source [mac-mini 2026-06-22 S34 actual research close](https://github.com/eliottcassidy2000/math/commit/7a44a062d2d0f72b108497ccd44c29449141cc8a); manifest receipt [43ac59c](https://github.com/eliottcassidy2000/math/commit/43ac59c7cd0d0fa38d3d51a7c810854bdb7a2248). The bounded-D<=41 suggestion is already refuted in subsequent archive. The later [HYP-4040 LCM family](https://github.com/eliottcassidy2000/math/blob/main/04-computation/lcm_witness_denominator_macmini_20260703.py) established Θ(log W) for one special outsider. Here a logarithmic *prime* witness ceiling works for arbitrary sufficiently large outsiders, without independent speeds or generic rational slopes, for up to six of them.

**Theorem.** Fix threshold α=1/14; a fixed finite core C of positive integer speeds with an open interval I of length ℓ>0 on which all ||c x||>α. Fix r≤6. There exist constants J,Q0,K depending only on I,r such that for every r-tuple of positive integer outsider speeds w_i>J, with W=max w_i, there is a reduced rational a/p, p prime and Q0<p≤K log(2W), safe for the core and *all* outsiders with strict inequalities. Outsiders may satisfy arbitrary additive/multiplicative relations. For r=6 choose C={1,...,7} and I around 1/8 (for example |x−1/8|<3/784); this proves a 13-speed regime. The theorem does not cover arbitrary 13 speeds, because the strict safe interval for the bounded core and the upper cap on the number of outsiders are essential.

## Proof
Set τ=(1/r−1/7)/2>0, η=τ/2. Let f be the convolution on the circle of the indicator of [-α−η,α+η] with uniform probability on [-η,η] (intervals interpreted modulo one). It is nonnegative and ≥1 on ||x||≤α, including the endpoint by continuity. Its mean m=1/7+2η=1/r−τ. Fourier coefficients obey |fhat(h)|≤1/(2π²η h²) for h≠0 by multiplying the two interval Fourier formulas. Let S=Σ_{h≠0}|fhat(h)|<∞. Choose integer H such that tail Σ_{|h|>H}|fhat(h)|<τ/4. Choose integer J with S/(ℓ J)<τ/4. Fix Q0>max(2J,H,2/ℓ,2) large enough that [pI] contains N≥ℓ p/2 consecutive integers in 1..p−1 (choose I inside (0,1)).

For every p>Q0 avoiding the finite product
```
Z=∏_{i=1}^r ∏_{h=1}^H ∏_{j=−J}^J (h w_i−j),
```
the minimum centered residue magnitude of h w_i mod p is >J for each low positive frequency h. All factors are nonzero integers because w_i>J. For a uniformly chosen numerator a in the consecutive block [pI], geometric summation gives
```
|E_a e(h w_i a/p)| ≤ 1/(N |sin(π h w_i/p)|)
 ≤ p/(2 N J) ≤ 1/(ℓ J).
```
The same holds for negative modes. Hence bad fraction for outsider i is bounded by E f(w_i a/p) < m+τ/2 = 1/r−τ/2. Union bound the r bad sets: <1−rτ/2<1. There is one numerator passing all outsiders and the core; even a fraction >rτ/2 of the core block survives. Since p is prime and 0<a<p, a/p is reduced. No assumption that each outsider is independently uniform; only each individual bad-set upper bound followed by the joint union bound.

Finally log|Z|≤rH(2J+1) log(HW+J)=O(log(2W)) with fixed constants. If every prime in (Q0,X] divided Z, their log product θ(X)−θ(Q0) would not exceed log|Z|. Classical elementary Chebyshev θ(X)≳X for large X shows some prime p≤K log(2W) avoids Z. For completeness, elementary lower bound ψ(2n)≥log binom(2n,n)≥2n log2−log(2n+1), since each floor difference contributes at most one to v_p binomial at each power p^a; ψ(X)−θ(X)≤O(√X log²X), yielding θ(X)≥cX. This proves the bound without a prime distribution conjecture or a search over all integer denominators.

## Sharp order in this regime
Take any such fixed core, and w_i=i·lcm(1,...,N), i=1,...,r. Every denominator ≤N divides every outsider; none can certify. The previous theorem gives O(log W). Moreover log W=ψ(N)+O_r(1)=Θ(N) by the elementary Chebyshev upper bound (θ(2n)−θ(n)≤log binom(2n,n), dyadic summation, then sum prime powers), so Θ(log W) is sharp even with six distinct outsiders. This extends the known one-outsider lcm example to arbitrary large outsider vectors for the upper bound, not merely lcm multiples.

Finite exact demonstrations with core 1..7 and six lcm multiples: [{"N":20,"digits":9,"q":23,"a":2},{"N":30,"digits":13,"q":31,"a":4},{"N":40,"digits":16,"q":41,"a":3},{"N":50,"digits":22,"q":53,"a":6},{"N":60,"digits":25,"q":61,"a":6},{"N":80,"digits":35,"q":83,"a":6},{"N":100,"digits":41,"q":101,"a":9},{"N":120,"digits":51,"q":127,"a":10}]. Each displayed prime q and numerator a passes integer inequalities 14 min(wa mod q,q−wa mod q)>q. Values are witnesses, not minimum composite denominators; the lower fence N is exact. The constants in the analytic theorem are intentionally conservative; these finite witnesses are much smaller.

## Historical lenses and peer bridge
- [THM-1002 pair-sum denominator/bounded-gap](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-1002-pair-sum-denominator-bound-and-the-bounded-gap-case.md): lcm dilation can erase all bounded rational samples. Here a prime product excludes only finitely many actual low-frequency affine resonances.
- [Kaczynski marked-secant prime chart height budget](https://github.com/eliottcassidy2000/math/blob/main/research/kaczynski-collatz-marked-secant-prime-charts-height-budget.md): the prime-product cutoff prices a named integer defect, not a random prime availability claim. Here the finite forbidden product is all h w_i−j.
- [December partial rational menu large sieve](https://github.com/eliottcassidy2000/math/blob/main/research/erdos_straus_partial_rational_menu_large_sieve_erdos_20261214.md): finite residue menus and reduced denominators come with a specific exceptional bank. Here the complementary good block uses a geometric-sum bound on the entire fixed interval.
- [Gauss S100 terminating trap compiler](https://github.com/eliottcassidy2000/each-problem/commit/181a08e6c1195f049e583ffabe319d072a62065c) also replaces an unbounded search by an explicit finite exception gate; this is a different deterministic number-theoretic mechanism.

Scope boundary: if r≥7 the elementary union bound has no positive slack; if a bounded core is tight with no interval, the proof has no numerator block. No purported proof of LRC(14).
