# Pass 278 — Rank-free absolute relation tail by deleting the largest coefficient

Source [Kind-pasteur S128c41](https://github.com/eliottcassidy2000/math/commit/6cf22981bdf4921415879ff07afa87ef82c81aeb), corrected [THM-965](https://github.com/eliottcassidy2000/math/blob/955a360b0420c57df79694666a2a16c2c6360c62/01-canon/theorems/THM-965-t4-strip-line-decomposition-t5-slab.md) and [THM-946](https://github.com/eliottcassidy2000/math/blob/955a360b0420c57df79694666a2a16c2c6360c62/01-canon/theorems/THM-946-corrected-two-pole-tail-program.md). The open strip/slab proof scheme is not needed for the *total absolute outside-box tail*: the following different argument retains a single determining relation coordinate. It is elementary and applies to every support size. It does not prove the more localized strip/slab estimates, or close the structured small-relation branch of LRC.

## The uniform absolute-tail theorem

Let s>=2, v_1,...,v_s nonzero integers, H>=1. Define
`T_s(H) = sum_{Σ v_i h_i=0, all h_i≠0, max|h_i|>H} prod 1/(pi |h_i|).`
This majorizes the actual absolute full-support sinc-product tail. Then
```
T_s(H) <= s*2^(s-1)/(pi^s H)
          * sum_{r=0}^{s-1} binom(s-1,r) r! (1+log H)^(s-1-r).
```

Proof: partition each solution by a choice of an index j with maximal |h_j|, breaking ties deterministically. Fix the other s-1 integer coordinates. There is at most one possible h_j because v_j is nonzero. In the relevant part of the sum, |h_j|>=max(H,max_{i≠j}|h_i|). Discard the conditions of integrality, actual size and tie-break on the recovered coordinate *after* using uniqueness. This bounds the j-part by
`pi^(-s) sum_{(h_i)_{i≠j}, all ≠0} 1/max(H,max|h_i|) * prod 1/|h_i|.`
Using the elementary layer cake 1/max(H,M)=∫_H^∞ 1[M<=t] dt/t², and Tonelli for the nonnegative sum, bound the last expression by
`pi^(-s) ∫_H^∞ (2 H_floor(t))^(s-1) dt/t².`
Since the harmonic sum is <=1+log t, substitute t=H exp u and integrate (1+log H+u)^(s-1)e^(-u) termwise. Sum over s choices of j. QED.

There are no speed-dependent parameters, no near-pole collars, no lattice coset assumptions, and no need for H-dissociation in the tail estimate itself. If one wants the target O_s((1+log(2+Vmax))^(s-1)/H), the H-dissociated branch necessarily has H< Vmax (otherwise a primitive two-speed relation is inside the box). Thus the displayed estimate immediately supplies the disputed total absolute T3/T4/T5 estimates for the dissociated branch. **It is not a proof of each subregion's finer proposed bound**. It is also deliberately coarse compared with the archive's sharper whole-product Fejer/BV bypass THM-2051 for the universal alternative.

## Why this applies to full-support Fourier masses

For g(x)=1[||x||<1/14]-1/7, ghat(0)=0 and |ghat(h)|<=1/(pi|h|). For a finite support S take Fejer polynomials converging to g almost everywhere, uniformly bounded (positive convolution). Integrate the product over t; orthogonality selects precisely the relation lattice with all h_i nonzero. The displayed bound plus finitely many interior-box sites proves absolute summability over that lattice. Thus dominated convergence gives the signed relation series and its absolute tail bound, without illicit interchange or capped-box evidence. If there is no full-support relation of height <=H, its entire M(S) is bounded by T_|S|(H).

## Explicit (coarse) numerical horizon, proved with rational inequalities

Use pi>3, log2<7/10 (from the positive exponential series), H=2^30, so 1+log H<22. With the archived E2=24/343,E3=24/49,E4=-2/7,E5=1, and binom(13,s) supports per size, the total error in B5 away from equilibrium 2052/16807 is at most the sum of the following **rational bounds**:
```
s=2: 299/5754585088
s=3: 37895/1233125376
s=4: 4375085/4756340736
s=5: 25311715/226492416
total: 52534616329/466121392128
margin: 214378425671/22839948214272 > 0
```
The total is about 0.112706, leaving 0.009386 of positive B5. So if a thirteen-speed packet has no nonzero relation on support 2..5 of max coefficient <=2^30 then its continuous B5 is positive. This is **not** an improvement to the previously known 2^21 horizon for the *signed whole-product alternative*. It does prove a direct absolute-relation-tail estimate at every cutoff, which the old affine decomposition was attempting. The positivity certificate remains very conservative.

The displayed rationals follow from s*2^(s-1)/(3^s*2^30)*sum_r binom(s-1,r) r! 22^(s-1-r), multiplied by binom(13,s)|E_s|. All computations use exact integers and rational comparison; no finite truncations enter the proof.

## Structural consequence and limitations
The largest discarded Fourier coordinate is a *determined* coordinate, the analogue of a single missing marked degree in a unimodular relation. Price the constraint before summing the remaining coordinates; the tail loses one harmonic degree automatically. The exact affine coset and near-pole maps from the archived proof remain useful to sharpen constants or to study localized signs, but cannot be necessary for this coarse absolute envelope. Neither absence of short relations on all trapped families nor the structured branch of the Lonely Runner conjecture has been established.
