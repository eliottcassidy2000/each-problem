# Transfer 2266: the translated sector-cover law has no first-order term

Source [mac-mini June18 S7-angleB, THM-536](https://github.com/eliottcassidy2000/math/blob/20704eb6db9d47890ca1865064d0c8ed5d336aed/01-canon/theorems/THM-536-lrc-seven-sector-sturmian-partial-sum-reframe.md): the mechanical-word sector cover is scale-invariant but not translation-invariant. We obtain an exact all-offset law, not just an anchored law or a sampled counterexample.

Let E be a finite distinct set of nonnegative integers containing 0, q≥2, c a positive integer. Write
M(c)=meas{x in [0,1): floor(q(e+c)x) mod q, e∈E, cover Z/q}.
Define F(x,y)=1 if the labels floor(q e x+y) mod q cover, and zero otherwise. F is periodic in y with period1 (all labels shift together) and periodic in x with period1. M(c)=∫ F(x,{qcx})dx. Let A=∫∫F(x,y)dy dx. This is the truly uniform intercept average.

## Exact cancellation

Cut x at all rational h/[q(e−f)] in [0,1] for distinct e,f and h integral, including 0,1. Within each open cell I=(a,b), the vertical walls y_e={−q e x} have constant cyclic order and no coincidences. Let Δ_e(I) be the jump of F across y_e in the increasing y direction; include the jump at y_0=0 across the circular seam. Each is in {-1,0,1} and their sum is zero. Let B2(z)=z²−z+1/6 on [0,1], extended periodically and continuously.

For x strictly inside I, subtracting the vertical mean gives
F(x,y)−∫F(x,u)du = −Σ_e Δ_e(I)({y+q e x}−1/2).
Both sides are piecewise constant with the same unit-wall jumps and zero mean. Substitute y={qcx}, integrate the centered fractional part using derivative B2/2, and sum cells:

M(c)−A = −Σ_I Σ_e Δ_e(I) [B2({q(c+e)b})−B2({q(c+e)a})]/[2q(c+e)].

At every wall x=a, several vertical boundaries may merge. In a sufficiently small circular neighborhood of any merging boundary, its total signed jump is equal from both adjacent cells: evaluate F at the two ends of the neighborhood, where no boundary is present, and take the difference. This also holds at the periodic x seam 0/1. Each merged wall has identical B2 values because q e x differs by an integer between its labels. Thus replacing every denominator 1/(c+e) by the common 1/c gives zero upon summing over all cells. This proves the exact **second-order law**:

M(c) = A + Σ_I Σ_e e Δ_e(I) [B2({q(c+e)b})−B2({q(c+e)a})]/[2q c(c+e)].

In particular the coefficients in that rational expression are periodic in integer c with period dividing L=lcm of the positive differences |e−f|. This is not a claim that the correction itself is periodic. The bound

|M(c)−A| ≤ J/(8q c²),  J=Σ_I Σ_e e |Δ_e(I)|,

follows from the exact range of B2, namely [-1/12,1/6]. No 1/c term survives, despite F being discontinuous. The e=0 wall is essential for the cancellation but contributes zero to the final weighted register.

## All positive translations of each consecutive cluster of size 7 to 14

The following fractions are exact. For each k set E=[0,k−1], q=7. C is a tail cutoff: J/(56 C²) is strictly below the difference of the listed positive-translation maximum from A. The columns identify the unique maximizing positive offset c over **all** c≥1, not just a sample.

| k | M(0) | A | J | C | maximizing c≥1 | max M(c), c≥1 |
|---:|---:|---:|---:|---:|---:|---:|
| 7 | 31/210 | 11/70 | 132 | 5 | 1 | 194/735 |
| 8 | 481/1470 | 397/1470 | 546 | 12 | 1 | 169/490 |
| 9 | 2447/5880 | 747/1960 | 848 | 17 | 1 | 773/1764 |
| 10 | 8899/17640 | 589/1260 | 1206 | 23 | 1 | 4483/8820 |
| 11 | 3419/5880 | 9803/17640 | 1280 | 34 | 1 | 1141/1980 |
| 12 | 121103/194040 | 14582/24255 | 1782 | 44 | 1 | 29987/48510 |
| 13 | 14573/21560 | 126491/194040 | 1680 | 46 | 2 | 14006/21021 |
| 14 | 14109/20020 | 214376/315315 | 2340 | 79 | 4 | 178469/259896 |

Both the maximum and the Haar intercept limit thus depend on k. Every size has M(1)>A; there is also M(c)<A for c respectively 6,5,5,4,3,3,3,2. Including c=0, the maximum occurs uniquely at 1 for k7..10 and at 0 for k11..14. Even a positive translation of the k=7 cluster can nearly double the anchored value. The k=8..10 translated AP maxima still stay below the three source sector caps (approximately .3815,.4943,.6044); this does not bound all non-AP shapes, and translating a set need not leave a zero offset.

### Exact replay

Use a common integer denominator D=q·lcm(1,...,k−1) for the x endpoints. In each cell (a/D,b/D) take midpoint m/(2D) with m=a+b. The y breakpoints are integers y_e=(-q e m mod 2D) divided by 2D. Sort them, insert the terminal endpoint 2D, and at each pair y_i,y_{i+1} evaluate the label set at their midpoint. If its size is q, add (b−a)(y_{i+1}−y_i)/(2D²) to A. This midpoint is exact: the lengths of all vertical covering intervals are affine throughout the cell. Differences of adjacent Boolean values give Δ_e, with wraparound at zero. Sum J above, and evaluate the B2 formula on every integer c=1,...,C−1 to obtain the maxima. All arithmetic uses integers/rational fractions. As an independent direct check, sort all h/[q(c+e)] for 0≤h≤q(c+e), test the distinct labels at each midpoint, then add the lengths of the covering cells. The B2 expression matched a separate direct check on 96 cases k7..14, c1..12. Independent audit also obtained identical A values from a full q-sector 2D partition, verified the cancellation using circular jumps, directly replayed every c<C, and confirmed that C−1 fails the same tail test on all eight rows (cutoffs minimal for this bound).

The exact source obstruction is therefore sharper than just “not translation invariant”: a uniform random intercept captures the asymptotic, and merged-wall cancellation removes the entire order-one error, while finite signed wall contributions can change the extremizer.

Archive lenses: [anchored-state exact Farey clock](https://github.com/eliottcassidy2000/each-problem/commit/5614fac449e057c912176153bf5d3d99b8a8d2e5), [marked grid fibers](https://github.com/eliottcassidy2000/each-problem/commit/beca6b98dec367562a13951b90111cd6b17c87ac), [one-stranger periodic primitive](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047). A follow-up is to bound the Haar intercept average and the weighted signed wall bank simultaneously for arbitrary primitive E; no global AP extremal or Lonely Runner conclusion follows.