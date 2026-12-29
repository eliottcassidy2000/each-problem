# Corpus passage 45: factorial-weight decoding of the full infinite tournament residual tape

Read user-supplied convo.md lines 21697–22320 in full, completing the final unvisited passage of the 93-part cycle. It expresses the signed mod4 background of odd tournament counts as sin(z), and uses π-weights to cancel that background while retaining the third-bit residual tape. We prove an exact decoder for the INFINITE residual sequence; this needs a different argument from polynomial transcendence.

For any binary tape r_n indexed by odd n≥5, define
```
Y(r)=4 Σ_(n odd≥5) r_n π^(n−2)/(n−2)!.
```
The archived A000568 normalized third-bit observer has this form at z=π because its signed ±1 background equals sinπ=0, with r3=0. The argument below works for every binary tape, not just the arithmetic one.

**Theorem.** The map Y is injective on all one-sided infinite binary tapes. Moreover there is an explicit sequential decoder, and the first L bits can be recovered uniformly from absolute error O(π^(2L+1)/(2L+1)!) with a specified constant. Its image is a compact set of Hausdorff dimension zero. Thus it is lossless at exact infinite precision, but the required precision increases super-exponentially. This does not establish any finite computation of the entire infinite residue tape.

## Proof

Write k=n−2=3,5,7,... and w_k=π^k/k!. For k≥3,
```
w_(k+2)/w_k = π²/[(k+1)(k+2)] ≤ ρ=π²/20 < 1/2.
```
(π²<10 suffices.) Therefore T_k=Σ_(j>k odd) w_j ≤ w_k ρ/(1−ρ) < w_k. If two tapes first differ at k their contributions differ by at least 4(w_k−T_k)>0, regardless of all later bits. This proves injectivity for infinite series without attempting to extend the transcendence/polynomial argument to arbitrary power series.

For decoding subtract the already decoded prefix from Y. The remaining value is in [0,4T_k] if the kth bit is0 and in [4w_k,4(w_k+T_k)] if it is1. These disjoint intervals are separated by 4(w_k−T_k); use threshold 2(w_k+T_k). The gap is at least 4c w_k where c=(1−2ρ)/(1−ρ)>0. As w_k decreases over these odd k, a single approximation to Y with absolute error strictly less than 2c w_(2L+1) guarantees all first L decisions are correct (subtract the exact known-prefix weights, retain same absolute error; practical evaluation should reserve additional precision for arithmetic roundoff). In binary digits the corresponding sufficient precision is Θ(L log L), by Stirling's formula. This quantifies the cost of the exact-real observer.

For compactness use uniform convergence of the factorial series on the compact binary-product domain (or the nested closed intervals directly). After fixing the first L bits there are at most 2^L intervals of diameter 4T_(2L+1) ≤ constant·π^(2L+3)/(2L+3)!. For every δ>0, 2^L [constant·π^(2L+3)/(2L+3)!]^δ→0 by the factorial growth. These arbitrarily fine covers prove Hausdorff dimension zero.

## Application and limits

The finite integer-polynomial exponential transform of an odd-cycle packing polynomial is indeed injective at transcendental π. For the infinite tournament low-bit series, transcendence alone is not enough; the factorial separation estimate above proves the stronger literal decoding statement. The raw tournament counts are not smoothed by this theorem: their growth is incompatible with these factorial weights. Nor does exact-real embedding make the odd-count spectrum surjective. The previous two-child Chan–Pak compiler proposal still requires exact common-height control. This proof only identifies the precision cost of one specific analytic observer.

A different finite arithmetic conclusion from this passage is that ternary h→3h−2,3h,3h+2 would supply all large odd heights from the seed interval (23,...,65). The middle child comes from ordinal C3 multiplication; the two side children remain an open constructive requirement. No unconditional Chan–Pak proof is claimed.

Three archive lenses: [Coxeter third-bit normalized series](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md), [Chan–Pak exponential transform](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-five-adic-square-ladder.md), [bounded-flip common-height interaction](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-bounded-flips-for-integer-differences.md). The [even tape finite-observer law](https://github.com/eliottcassidy2000/proven-conjectures/commit/0eb7dbc61a113d30aff2d36e7c6f5523ffd42ccc) used named finite addresses and showed a different lower-information regime; this analytic observer retains the entire odd residual tape only with exact real precision.
