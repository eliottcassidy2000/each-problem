# Uniform local physical-height mass on every high marked 36-debt inverse collar

2026-12-31. Extension of [actual-height dimension 3/4](https://github.com/eliottcassidy2000/each-problem/commit/a5229838092dd13b37eebbedb7fd403a41caa189) and [the 53,946-state three-clock bank](https://github.com/eliottcassidy2000/each-problem/commit/20599412dd2735ca7ed3f20fae4ce4d76a972d32). This supplies the uniform local mass parameter in the GLN Agreement.bump analogy. It does not assume the initial integer already belongs to the component of 5.

## Root-uniform carry estimate

Fix ANY positive integer y ≥ 10000 coprime to 3, and ANY initial debt b∈[0,36]. Use the same allowed inverse macros, waiting and the two fertile odds, with the same cap. Write t_i, j_i for accumulated raw length and odd count, L_i=t_i−j_i log₂3. The new segment in reverse chronological order is a forward prefix, so 7j_i−4t_i≤36, hence L_i≥δt_i−C, δ=1−4log₂3/7>9/100, C=(36/7)log₂3<9.

The affine recurrence, divided by its nominal product, is exactly
    x_i/2^{L_i}=y−(1/3) Σ_{odd macro boundaries k≤i} 2^{−L_k}.
This is a normalized correction, not the unnormalized total correction of a landing profile. Each t_k is a distinct positive integer. Since 3^{36/7}<729 and (3^4/2^7)=81/128, we obtain
    0≤y−x_i/2^{L_i} < 243 Σ_{u≥0}(81/128)^floor(u/7)
                        =243·896/47<5000.
In particular (y/2)2^{L_i}≤x_i≤y2^{L_i}, uniformly on every marked legal prefix, without distinctness of physical endpoints and without an existing basin membership assumption. This also gives genuine physical growth uniformly with raw prefix length. If the root is itself in a larger such collar, the running-maximum/endpoint ratio is bounded by 2^{C+1}, by the same segment estimate and the two-sided inequality for the larger root.

## Two-sided relative cylinder mass

Reuse the exact rational lower weight bank at s=3/4, denominator S=10^6, c=(44194,1355403,805927,479207,284938,169425,100740). Replay the 11th normalized min iteration with the graph and guard in the three-clock bank. The minimum W=22557, maximum W≤S, minimum subeigen margin=621456743. In addition, on EACH of all 161838 state-lift alternatives, independently check 25 Σ c_e W_child ≤52 S W_parent. The maximum ratio Σ c_e W_child/(S W_parent) is approximately 2.078536, strictly below 52/25. All integer products in this check are below 2^53. The smallest positive transition probability is approximately .00753777 (not used in the exponent below).

Use transition P_e=c_e W_child/(Σ c_f W_child) on actual allowable children. It is defined for every y and b in the stated domain. Let r_e be 1/64 for wait or 3/2^e for odd e. The rounding yields
    (44194/44195) r_e^s ≤ c_e/S ≤r_e^s.
Thus since (52/25)(44195/44194)<17/8, for any k-macro path
    (22557/S)(17/8)^(-k) 2^(-s L) ≤ P(path) ≤ (S/22557)2^(-s L).
The bounds telescope state weights and apply conditional on every existing marked prefix.

Put relative height H_i=max_{h≤i} x_h/y. For R>1 choose the first crossing H_i≥R along each infinite ray; crossings exist uniformly. At this endpoint Ry≤x_i<64Ry. Hence log₂R≤L_i<log₂(128R). The previous endpoint gives t_{i−1}≤(log₂R+10)/(.09); the final macro adds at most six raw steps, so k≤t_i≤(log₂R+10)/(.09)+6. Since log₂(17/8)<11/10 and 3/4+(11/10)/(.09)<13, the conditional mass of EVERY first crossing cylinder obeys
    c_* R^(-13) ≤ P(cylinder | root) ≤ 45 R^(-3/4),
where c_*=(22557/S)128^(-3/4)(17/8)^(-6−10/.09)>0 is absolute. Exact comparisons for δ,C and the last factor: 3^400<2^637, 3^36<2^63, 17^10<2^41. All constants independent of y,b,chosen ray, and cutoff R. This is a uniform two-sided polynomial local mass law in the relative physical-height clock. It also forces between R^(3/4)/45 and R^13/c_* distinct stopped address cylinders, because their masses sum to one. These are addresses, not necessarily distinct integer starts at varying raw depths for arbitrary roots.

The variable-budget first-marked forest can therefore use a nonzero conditional lower mass at each selected high collar, instead of a mere global Frostman upper bound. The affine correction estimate is normalized at each actual root and cannot simply be substituted for an unnormalized first-landing count. No assertion that one single probability exists with positive mass across all disconnected components, no density-one statement about integers, and no proof that arbitrary y reaches 1.

Archive lenses: [physical first crossing vs descent](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d), [three Cayley costumes](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8), [integral formal group domain](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840). The root-normalized shift is an exact change of chart rather than a claim of equal metric dimensions.
