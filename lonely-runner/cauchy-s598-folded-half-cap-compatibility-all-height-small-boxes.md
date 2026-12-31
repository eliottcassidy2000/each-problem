# Folded half-cap compatibility and exact unbounded-multiplier boxes

Source [S598 origin-bisection](https://github.com/eliottcassidy2000/math/blob/5ad33a9e12be53976149c3b004f35187a5a40e75/07-reflections/lrc-origin-bisection-upper-cap-certificates-s598.md) and [S593 common-clock refinement](https://github.com/eliottcassidy2000/each-problem/commit/4b99193f8826e94c7f6b0b68a384a93adee4f009). Retain both half-cap labels in the common folded cell I=[0,1/n).

If an open safe component of the old bank has left owner u<n at endpoint (kn+1)/(nu), a hypothetical cover by speed nw forces w(kn+1) divisible by u: any nonzero fractional residue has distance >=1/u>1/n, contradicting containment by continuity. Thus that component must be in upper half of a danger cap (it starts at its center). A right small owner forces the lower half identically.

Fold all old safe components modulo 1/n. Let A be the union of all folded safe pieces, U the union of those with a small left owner, L the union of those with a small right owner. A cover requires
measure(U)<=1/n², measure(L)<=1/n², measure(A)<=2/n², U intersect L empty up to null sets.
These conditions are jointly NECESSARY AND SUFFICIENT for the relaxation where the two common disjoint half-cap sets can be arbitrary measurable regions of mass 1/n²: place U and L into their prescribed halves, allocate uncovered A across the residual capacities, then pad both to exact masses in I. Thus the extra overlap obstruction cannot be read from independent side loads. Positive overlap forbids a physical cover even if both side loads individually fit. This is a feasibility test, not a claim that the relaxed halves realize any w.

## All-height completion of three explicitly bounded old-speed boxes

Enumerate old distinct speeds V of size n-2 in [1,H] with no n-multiple. Added speed is nw, any w>=1, including arbitrarily large. Choose (n,H)=(6,12),(8,14),(10,15). Prior total folded support removes 204/210,1710/1716,3002/3003. The new one-sided union/collision screen removes 2,2,1 more, respectively. Only the following eight banks remain, with a finite exact cover multiplier restriction. For each small endpoint impose w divisible by u/gcd(u,kn±1), and take lcm W of all requirements (W=1 if none). The primal component bound gives w<=floor(2/(n² ell)) for each old component of length ell; at a small owner strengthen 2 to 1 because it is half-cap. Let B be the minimum. The only possible cover multipliers are positive multiples of W up through B. This proof is exact for unbounded w.

| n | V | W | B | actual cover w |
|---|---|---:|---:|---|
|6|1,4,5,9|20|1|none|
|6|1,9,10,11|1|3|none (all three have positive safe measure)|
|6|2,4,8,10|1|1|1 (scaled AP)|
|6|2,5,7,9|10|1|none|
|8|1,2,3,5,7,12|35|1|none|
|8|1,3,4,5,7,11|28|1|none|
|8|1,3,4,5,7,13|35|1|none|
|8|2,4,6,10,12,14|1|1|1 (scaled AP)|

Hence in these three boxes EVERY primitive full bank is strictly lonely, for ALL heights of the sole multiple-of-n speed. The two nonprimitive failures are twice AP, which indeed have zero open safe measure by the pigeonhole principle. The arbitrary old-speed bank remains open. For V=(1,9,10,11) the exact positive safe masses at w=1,2,3 are 394/5940,432/11880,482/5940 respectively.

Replay: exact rational grids n*lcm(1,...,H), all threshold endpoints, integer midpoint tests, signed interval sweeps for total/upper/lower union and overlap. 210+1716+3003=4929 old banks; under-cap lists above were computed before congruence and length constraints, then exact rerun for the five remaining candidate multipliers. No sampled randomness and no cutoff on w.

Atlas [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md). Historical lenses [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Related [Gauss composite local pinning](https://github.com/eliottcassidy2000/each-problem/commit/a14983903a3ea0e09abb1f2693532c62b1d446b3), where physical constraints must survive actual CRT lifting. Scope: complete three explicitly bounded old-speed boxes, not unrestricted Cprime/LRC.
