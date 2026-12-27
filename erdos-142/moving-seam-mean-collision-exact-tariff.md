# Erdős #142: exact mean collision-deletion tariff for moving seams

The [moving-seam injection bound](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d) worked at every scale by charging each lower endpoint and separation to an AP-free set of seam indices. On the good shells one can instead evaluate the actual mean: its leading constant is (q−1)/2 in units of R²/N. Through two or three shores this does not need any triple-count estimate.

Let A⊂[0,N) be 3-AP-free, |A|=R, d=R/N, and let E=E(A) be its ordinary ordered additive energy; put η=E/R³. Scan H moduli of stride ℓ=1 or 2, ending at the largest admissible modulus in that progression, so 0≤N−q M_max<ℓq. Take q≥2 and all moduli positive; put h=H/N. Let εR bound the absolute discrepancy ||A∩P|−d|P|| for every finite arithmetic progression P⊂[0,N) of step at most ℓ(q−1), including intervals. For each M let P_M count unordered collisions in A∩[0,qM) mod M, and D_M count deletions needed for injectivity. If qh and ε/h tend to zero, then
```
mean P_M = (q−1)R²/(2N) · (1 + O(qh + ε/h)),
0 ≤ mean(P_M−D_M) ≤ binom(q−1,2) R² sqrt(η) / H.
```
In particular mean D_M has the same equivalent for q≤3 (no triple fiber is possible), and for general q whenever q sqrt(η)=o(h) as well.

## Pair calculation: preserve the literal lift separation

Fix t in [1,q−1]. Its pairs have form (x,x+tM) with x<(q−t)M and both points in A. The full-prefix region x<(q−t)M_min is eligible for every seam. For each eligible x, the H possibilities for the second endpoint are one arithmetic progression of step ℓt, so exactly dH+O(εR) belong to A. The intermediate lower endpoints up to (q−t)M_max contribute at most dH+O(εR) each: intersect their second-endpoint progression with the eligible seam suffix. Beyond that region no pair can contribute.

Both prefix sizes are (1−t/q)R+O((qh+ε)R), by interval discrepancy and the terminal modulus bound. Uniformly in t, the total count divided by H is (1−t/q)R²/N+O((qh+ε/h)R²/N) under the stated small-error regime. Summing over t gives (q−1)/2 rather than q−1. In particular there is no extra factor 1/2 when taking only odd seams: H is the number of scanned moduli, and step 2t progression discrepancy handles the parity exactly.

## Why triple fibers do not change the leading term

A residue fiber of size b contributes binom(b,2) pairs and (b−1)_+ deletions; their difference is at most binom(b,3). AP-freeness rules out triple fibers at q≤3, since three sites in one three-shore fiber have equal consecutive gaps. At general q, for a triple x<y<z put y−x=tM, z−y=sM with t,s≥1 and t+s≤q−1. For each fixed (t,s), a physical triple determines at most one M. Thus the whole seam scan contributes at most the number of solutions to sx+tz=(s+t)y in A³. By Cauchy–Schwarz this is at most sqrt(R E): if r(u) counts sx+tz=u, then Σ_u r(u)²≤E(A) by Cauchy–Schwarz on the two scaled difference distributions (each has squared norm E). There are binom(q−1,2) named (t,s). This bounds the deletion correction without claiming that separate seams are independent.

## Actual near-extremizers and the scope

For every actual maximum, and near-maxima of vanishing relative loss, the [uniform progression partition theorem](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2) gives ε=o(1) on its good shells for steps in its allowed bank: a single clipped residue class and its complement use at most ℓ(q−1)+2 progression cells. On the widened good shells the [reflection-fiber energy bound](https://github.com/eliottcassidy2000/each-problem/commit/45e1e9309e97848b67a90f92b9def7099472dcf5), applied to the full parent as one bin, gives η≤d^(1/4−o(1))→0. One may therefore let q grow sufficiently slowly with q²(ε+sqrt(η))=o(1) and choose H so that q(ε+sqrt(η))≪H/N≪1/q. The exact mean then holds for the actual minimum collision-deletion cost. In particular q=2 costs on average (1/2+o(1))dR and q=3 costs (1+o(1))dR. This is a mean over nearby moduli of the same parent, not a bound at one named seam. It controls doubles, not the single-lift integer carry constraints or either signed power mean in [the dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

A small exact replay checked the fiber inequality and the fixed-(t,s) energy bound across 66,330 fold cards (all nonempty subsets in intervals of size at most 11, all available q,M). Archive analogues: [Sierpiński triple sheets](https://github.com/eliottcassidy2000/math/commit/4ec25fdd5ff32b69cbad35b7b6b464a6479d9362) show why the pair count cannot simply be identified with the nonlinear fiber read; [flat Householder pair coupling](https://github.com/eliottcassidy2000/math/commit/dbabe7f0a7893a498439be237865add245648206) separates exact individual marginals from a joint read; [off-diagonal arc-sign failure](https://github.com/eliottcassidy2000/math/commit/212ee83e69f2c10e451fd9070108f7d9f8891b81) warns against inferring negligible overlap from the main marginal alone.
