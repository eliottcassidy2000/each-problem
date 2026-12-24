# S6053 — sharp fixed-height gap in paired signed selectors

Source: [six signed height pairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_six_signed_height_pairs_20261118/README.md). For arbitrary nonempty incoming tournament A, the fixed paired contexts produce p=αB+εh and 7p, where h=H(A), B=P₂(A) counts two labeled slots with empty allowed, (α,ε) among (128,+1),(6,+1),(20,+1),(112,+1),(208,+1),(1024,−1). The archive bounds n by log₂(p/(α−1/2)) using B≥2h. We sharpen both height and congruence and identify a large actual gap in each fixed-height spectrum.

## Slot polynomial and SCC tariff
For a packing Π of k disjoint directed odd cycles (length≥3), let l be its total vertex usage. [Grinberg–Stanley's odd-cycle formula](https://arxiv.org/abs/2307.05569) applied independently to each slot and summed over all vertex colorings gives, for q labeled possibly empty slots,
  P_q(A)=∑_Π 2^k q^(n−l+k).
Indeed each cycle is monochromatic and chooses one of q slots, each leftover vertex chooses freely. At q=1 this is h. The exponents n−l+k all have parity n, since l≡k mod2.

Let s=number of odd-order SCCs + twice number of even-order SCCs, including singleton SCCs. Every packing remains within SCCs, and within each component the exponent is positive and has the parity of that component. Thus each global exponent is at least s, with parity n. In particular,
  B divisible by 2^s;   B−2^n ≥ 2^s(h−1).
The latter follows by removing the empty packing with its known coefficient. Similarly P_q−q^n≥q^s(h−1). This sharpens the earlier B≡0 mod4 condition by actual SCC inventory, not merely n.

For odd A of order≥5, B≡4 C_n mod16, where C_n counts directed spanning cycles: exponent one comes only from one spanning odd cycle; all remaining nonempty packings have exponent at least three and coefficient divisible by two. The empty term also vanishes at these orders. At n=3 the empty term contributes eight, so B≡8+4C₃ mod16. For even n≥4, B≡8 C_(n−1) mod16, where the cycle may omit one vertex. Exponent2 terms also include two spanning cycles, whose weight 4·4=16 vanishes. These low-order formulas are optional cycle-conditioned refinements, not required for the height bound.

## Exact first gap and sharper target filter
Set n=|A|, C=number of cyclic triangles. With α≥1, ε∈{±1}, every nonempty packing contributes 2^k(α2^(n−l+k)+ε)>0. The empty packing contributes α2^n+ε, attained exactly by the transitive A. A single triangular cycle contributes α2^(n−1)+2ε. Therefore
  p ≥ α2^n+ε + C(α2^(n−1)+2ε),
  p ≥ α2^n+ε + (α2^s+ε)(h−1).
The first inequality is attained by an ordinal sum of one directed triangle and n−3 singleton components. For every n≥3 the *exact first positive gap* from the minimum of the fixed-n profile is α2^(n−1)+2ε. On the 7p side multiply every interval endpoint by seven. For n≤2 there are no nontransitive alternatives.

Equality in the triangle bound occurs exactly when all nonempty packings are single triangles. In particular to be at the first positive gap one must have exactly one triangle and no longer odd cycle or disjoint pair. The empty and first-positive points are sharp; this does not claim later gaps simple.

For a target p, a necessary architectural test is now
  n≤floor(log₂((p−ε)/α)),
  h≡εp (mod α2^s),
  h−1 ≤ [p−(α2^n+ε)]/(α2^s+ε).
Moreover any p strictly between α2^n+ε and α(2^n+2^(n−1))+3ε is impossible at that incoming order. This improves the source height bound for negative contexts and gives explicit near-floor forbidden intervals for both signs. Other incoming orders and other contexts are not excluded.

## Exact replay
Exhausted all 33,866 labeled boards of n=2..6 using integer Hamilton subset DP, B=∑_S H(S)H(V−S), computing triangle count and reachability SCCs. Checked SCC divisibility, its affine inequality, and the triangle gap for α6,ε+1 and α1024,ε−1. Zero mismatches. At n=3,4,5,6, least positive gaps for α6 are 26,50,98,194; negative α1024 gives 4094,8190,16382,32766. At n=6 exactly 3,840 labeled boards attain the triangle bound (including transitive), for each context. The algebra applies to all six coefficients and all n.

## Archive and peer bridges
- [S6048 pure ternary gate exclusion](https://github.com/eliottcassidy2000/each-problem/commit/6aad8d8790148b64f9109031270aabb4cf14d77e): a positive first correction is not a guarantee of an exact higher mode.
- [S6049 even-path Walsh shells](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96): an arc-side expansion with signed cancellation, contrasting with the current nonnegative cycle packing budget.
- [S6052 blue-degree seam](https://github.com/eliottcassidy2000/each-problem/commit/0a38b09185cce5754951c83774ba068cd1d7b1a3): a one-triangle change gives an explicitly priced count gap, on a distinct fixed-order family.
- Cauchy's [S276 additive apex hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/611fa7c03119808eabe011ce04b5e6ca3919e3d8) uses triangle-component merges to bound a fixed additive gap. Here the contribution of each triangle itself fixes an exponential threshold for the paired contexts.

No claim of a universal target-to-profile decoder or proof of Chan–Pak. Next: combine exact SCC/triangle price with the finite inverse equation and see which prime or 7p intervals are truly eliminated from a fixed collection of contexts across all permitted input orders.
