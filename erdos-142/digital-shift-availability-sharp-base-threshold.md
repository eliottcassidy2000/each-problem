# Erdős #142: a sharp base threshold for mixed-shift availability

The [plateau fence](https://github.com/eliottcassidy2000/each-problem/commit/7993cbda07bc675dd9afd75bd8b1d69e7ee33326) excludes the narrow shift bank for actual maximal alphabets. This note solves the same mixed-difference availability problem exactly for a clean family with a controlled digital alphabet. The result is a comparison model, **not** an assertion that these sets are near maximal.

For b≥3 and k≥1, let A be all integers with k base-b digits in {0,1}. Its diameter is D=(b^k−1)/(b−1) and it is 3-AP-free: digit contributions to x+z−2y lie in [−2,2], and a nonzero highest contribution cannot be canceled when b≥3. The full mixed-difference set
```
F=A+A−2A = {Σ e_i b^i : e_i∈{−2,−1,0,1,2}}
```
is exact because the choices at each digit are independent. For s>D, the disjoint union A∪(s+A) is AP-free iff s∉F. Indeed, a triple crossing the join has two points in its midpoint's copy and one in the other copy, so the discrepancy is ±s; each expression for s∈F gives such a triple, with the orientation chosen by its sign. Both copies separately are AP-free, so only a mixed triple matters.

## Saturation at bases 3, 4 and 5

The set F is the entire interval [−2D,2D] at these bases. Inductively the five translated lower-digit intervals overlap or touch: their spacing at level j+1 is b^j, while their inclusive length is 4(b^j−1)/(b−1)+1≥b^j for b≤5. Thus **no disjoint shift below 2D+1 works**, and 2D+1 does. This includes the standard ternary two-digit alphabet: it is AP-free but its mixed seam is completely saturated.

## In base six and above, every growing window has almost all shifts

If b≥6, F has 5^k distinct elements; a highest discrepant digit in two expansions dominates lower digits, since their difference digits are bounded by four. More locally, an interval I of length W meets only O_b(W^(log_b 5)) points of F, uniformly in I and k. Choose j≤k with b^j comparable to W, or use all 5^k if W≥b^k. Split after the first j digits: the high parts are distinct multiples of b^j, and the lower part is contained in a window of width 4(b^j−1)/(b−1)<b^j. Thus a window of length ≤b^j meets at most a bounded number of high-part clusters, each containing at most 5^j points. The same proof with the three digits {−1,0,1} yields O_b(W^(log_b 3)) for A−A.

In particular for any W=W(k) tending to infinity with W=o(D), set m=D+W+1. For all but O_b(W^(log_b 5)) shifts 1≤h≤W, s=m+h is compatible. In the joined board [0,2m), the lower half is A and the normalized upper half is A+h. This board fits because D+h≤m−1. For all but O_b(W^(log_b 3)) of those shifts the two normalized halves are actually disjoint. Thus near-aligned coordinate windows and AP-freeness do not by themselves force label overlap; it is possible to have a dense bank of compatible translations. There is no contradiction with the plateau fence because |A| is only of polynomial exponent log_b 2, much smaller than known interval constructions in this regime.

The two relevant tests are therefore separate: the [named cyclic overlap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f7988d60ac38a5657bff4287a49d60dc92009dab) uses actual common sites; [Weil's availability test](https://github.com/eliottcassidy2000/each-problem/commit/7ad7249f3fc4e160c581160a7b650aea0ef20cd5) uses a signed difference image; and [the signed cyclic half-lift](https://github.com/eliottcassidy2000/each-problem/commit/c17ec3f4bff10afc467d35ba4b77ecbb7509df9f) concerns the mechanics of translating digit relations into marked parity constraints. The immediate open step is an analogous *local density bound for the forbidden image of genuinely near-optimal alphabets past the plateau fence*. Neither signed mean in [dossier #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) is controlled.
