# S544o: exact radix decorrelation with arbitrary unit multipliers, and a composite digit-budget extension

[Actual source S544o](https://github.com/eliottcassidy2000/math/commit/c0f86f9f0fe156701d172f1440ccd4d06e68c55c) asks for a rigorous replacement for independent danger-arc heuristics. Integer speeds are never rationally independent when there is more than one mover, but a useful exact independence class is much larger than literal radix powers.

## Theorem (arbitrary unit multipliers)
Fix n>=3, threshold 1/n and write each speed v_i=n^(k_i) u_i, k_i>=0, gcd(u_i,n)=1. If all k_i are distinct, the safe indicators 1_{||v_i t||>=1/n} for Lebesgue-uniform t mod1 are mutually independent, each with probability (n-2)/n. Consequently the exact common safe mass is ((n-2)/n)^r, even for arbitrarily large unit multipliers u_i. No height ratio or smallness assumption on u_i is used.

Proof. Use the almost-everywhere unique base-n digit expansion of t. At level k write frac(n^k t)=(D+Y)/n, where D is the next uniform digit 0..n-1, independent of the tail Y in [0,1). The sector containing frac(u_i n^k t) is

floor(n frac(u_i n^k t)) = u_i D + floor(u_i Y) mod n.

Condition on the entire tail Y. Since u_i is a unit modulo n, this sector digit is uniform. The bad sectors are 0 and n-1 (closed endpoints have measure zero). Every event with larger k is measurable in the tail Y, so the safe event at the smallest remaining level is independent of all later events; induction proves the product, indeed mutual independence including bad statuses. This is a direct physical digit filtration, not rational independence of the real flow.

## Exact local tariff for nonunits and grouped levels
For a general positive speed let k_i be the largest exponent with n^k_i dividing v_i, so n does not divide u_i, and put g_i=gcd(u_i,n)<n. For fixed tail Y, as D runs through the n digits, attainable sectors are one congruence class modulo g_i, each occurring g_i times. If g_i=1, exactly two bad digit values occur. If g_i>1, the consecutive boundary sector labels 0,n-1 are distinct modulo g_i, hence at most one is attainable; the bad digit count is either 0 or g_i. Define the per-speed worst charge b_i=2 if g_i=1 and b_i=g_i otherwise. For a group I_k of speeds sharing level k, conditional on all future digits their union of bad digit choices has size <=min(n,sum_{i in I_k} b_i). Therefore the exact uniform lower bound

mu(common safe) >= product_k max(0,1 - sum_{i in I_k} b_i/n).

The proof integrates the digit at the smallest populated level first using the pointwise bound and the later-event measurability, then iterates. This does not assert equality when blocked digit sets overlap. The more precise sharp local factor is the minimum, over tails Y, of the complement size of the literal union
{D: (u_i D+floor(u_iY)) mod n in {0,n-1} for some i in I_k}.
It is a finite arithmetic compiler: the floors change only at Y=j/u_i. Replacing the union tariff by this exact minimum may strictly improve the estimate. No cross-level independence assumption for multi-speed groups is required.

In particular any bank with distinct n-adic levels has positive safe mass, even with nonunit multipliers: each g_i is a proper divisor, <=n/2, and each b_i<n. For equal base n, the archive's positive independence main term is thus EXACT on a large structured integer family, and a rigorous conditional budget on grouped levels. Conversely, the n-adic expansion uses divisibility by the complete base n, not arbitrary separate p-adic trees; the floor(u_i Y) is the literal higher-tail carry.

## What this does not prove
General banks may have many speeds at one level (in particular the AP). The sufficient product can vanish and does not prove they lack a witness. Nor does it imply that hole positions on a rational one-dimensional orbit are equidistributed in a full torus. The user asked for frequency spread; this theorem gives a precise alternative by conditional digit randomness.

Archive lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [physical seven-power clocks](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). Shannon and Riemann's actual mixed-clock/dyadic decoder work similarly keeps the carry before conditioning; Ramanujan's conditional physical progression overflow theorem in Slack 1798709708.125019 retains the same crucial fact that future digits are uniform only within specified cylinders. This result is a deterministic structural averaging theorem for runner banks, not an inference for a single Collatz orbit or a general LRC proof.
