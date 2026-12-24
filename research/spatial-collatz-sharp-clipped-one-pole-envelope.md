# Optimal clipped one-pole majorant for the spatial Collatz perpetuity

Sharpening the the elementary bound min(1,4/(t+2)) from the fair-step operator and complementing the [renewal tail constant](https://github.com/eliottcassidy2000/each-problem/commit/60a278c7661ec1b0bf477591e13c46055c1d9d97): in the spatial iid model,

    Pr(X>t) ≤ min(1,(3/2+sqrt(2))/(t+(3+sqrt(2))/2)),   t≥0.

The numerator 3/2+sqrt(2) is the minimum possible among clipped one-pole supersolutions of the fair-step tail operator, not the sharp tail constant among all bounds. The simple rational choice min(1,3/(t+2)) is also valid. Both are all-t bounds; neither is a genuine Collatz orbit statement.

## Calculation and optimality within the family

Let X be the geometric-clock perpetuity from the preceding notes. Ungrouping the first fair bit gives the fixed-point tail operator T on extended tails:
    Tg(t) = [g(2t)+g((2t−1)/3)]/2 .
Take positive c,d and set g(t)=min(1,c/(t+d)) for t≥0, and g(t)=1 for t<0. If c<d, the supersolution inequality at 0 fails because Tg(0)=(g(0)+1)/2>g(0). We may therefore assume c≥d. Let a=c−d≥0 be the clipping threshold and t1=(3a+1)/2. For t≤a the bound is trivial. For t≥t1 neither argument is clipped. Direct subtraction gives

    g(t)−Tg(t)
    = c [(2d−3)t−d] / [8(t+d)(t+d/2)(t+(3d−1)/2)].

Thus necessarily d>3/2 and t1≥d/(2d−3), i.e. a≥1/(2d−3). This also proves the inequality on the whole upper regime when those conditions hold.

On a≤t≤t1, the 2t argument is unclipped but the other is clipped. After multiplying by positive denominators the inequality is
    c(3t+d)−(t+d)(2t+d) ≥0 .
This quadratic opens downward; at a it is nonnegative because g(a)=1, and at t1 it is the already checked upper-regime comparison. Hence both endpoint conditions suffice. It follows that the entire family of positive clipped one-pole supersolutions is described by d>3/2 and c≥d+1/(2d−3). Minimizing the right side gives d=(3+sqrt(2))/2 and c=3/2+sqrt(2). Taking d=2 instead gives c=3 exactly.

Both affine branches have positive coefficients. The finite fair-step perpetuities built by composing iid affine maps from zero increase almost surely to X in the standard backward coupling (their positive summands are the affine offsets times the preceding products). Their tails are bounded by g by iteration of the monotone operator; pass to the limit for strict tails. Grouping success blocks confirms the same X as the spatial geometric model. The renewal limit is still approximately 1.911139, below this optimal one-pole numerator.

## Archive lenses

- [Literal segment-end heights](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111) motivate checking the endpoints of the clipped interval, separately from the upper-regime sign. No use is made of that archived session's later withdrawn uniform cutoff.
- [Termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) distinguish a finite stopped observable from a limiting debt. Here iteration from zero and the positive affine coupling justify the passage.
- [Fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivates retaining the exact clipped regime instead of paying for a whole enlarged neighborhood. This is an analogy, not a transfer of the Lonely Runner theorem.
