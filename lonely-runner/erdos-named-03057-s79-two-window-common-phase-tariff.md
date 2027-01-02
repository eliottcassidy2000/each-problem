# Transfer 775 — S79: exact two-window common-phase tooth tariff

Actual source: [Opus S79](https://github.com/eliottcassidy2000/math/commit/8b8c18d4443978bf92fe726c8d6baf2026c7c90a), the complete 129-line LRCMultiKillerWindow13.lean added in the diff, its hypothesis and broadcast. The source proves a correct short-window single-tooth bound for band 1/13. Its reported kernel status is not an independent Lean replay here. Its proposed high-lift consumer still needs the correction in [S78](https://github.com/eliottcassidy2000/each-problem/commit/b351f83f1f51d9793e51caf0d12b4dae7a7f113f).

## Exact phase-shared correction

Let the bad band have width b=2δ in phase units, 0<b<1, and speed w>0. On two named windows of lengths L_i, write wL_i = k_i + l_i, 0≤l_i<1. Each whole period contributes k_i b; the remaining interval is a circular arc of length l_i with center c_i (take the residual at the left end after removing k_i whole periods). Set
- H_i=min(l_i,b), B_i=max(0,l_i+b−1);
- h_i=H_i−B_i, a_i=|l_i−b|/2;
- d=dist_Z(c_1−c_2).

Over a COMMON shift of the bad-band center x, the maximum **sum** of the two bad masses is exactly

  [b(k_1+k_2)+H_1+H_2−min(h_1,h_2,(d−a_1−a_2)_+)]/w.

For disjoint physical windows this is their union mass. Overlaps require subtraction; this formula applies to the sum without disjointness.

Proof. The overlap of two centered circular arcs of lengths l_i and b is piecewise linear: it starts at H_i, is constant through distance a_i, then decreases with slope −1 down to B_i, where it stays. This follows from intersecting real representatives and their adjacent period translates, or by passing to both complementary arcs when the lengths sum to >1. Thus write the loss as min(h_i,(dist_Z(x−c_i)−a_i)_+). The triangle inequality says the sum of the two *uncapped* nonnegative losses is ≥(d−a_1−a_2)_+. If either cap is reached, the capped sum is ≥min(h_1,h_2); otherwise it equals the uncapped sum. This proves the upper bound. To attain it, travel along the shorter center-to-center arc. If d≤a_1+a_2 the plateaus meet. Otherwise choose the plateau endpoint of the window with larger h toward the other center (or the center itself if the endpoint exceeds the distance); this puts the full distance excess into the other, smaller-cap loss. The formula follows, including zero residual length.

For S79's sub-gap condition each k_i=0, l_i≤1−b. Then B_i=0 and the source's separate tariff is reduced by the explicit nonnegative loss in the formula. For instance b=2/13, l_1=l_2=1/13, d=1/2: each individual upper bound is 1/(13w), but the shared-phase sum is at most 1/(13w), exactly half. This works even if neither individual window can accommodate two bad teeth.

For a larger bank of disjoint physical windows, any matching of named windows gives a lower bound on total unavoidable loss by summing the two-window losses over its edges. Taking the maximum-weight matching is a stronger certificate than charging each window separately. For each outsider, the exact common-phase optimum is also computable by the finite circular piecewise-linear breakpoints of all these profiles. If the sum of these outsider upper bounds is less than the total base-safe window mass, a common good point exists. No assumption of independent runner phases. This is the shared-phase analogue of the [marked Fourier endpoint] (https://github.com/eliottcassidy2000/math/commit/34f2c37518036b5d8e80434af9910a46085146e8) and [adaptive boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). It does not close the unbounded coupled-lift case or prove LRC14.

## Exact direct replay

Integer midpoint integration on a doubled circle, all lengths even. Every breakpoint of the common-phase objective then lies at an integer translation so the scan is exact, not probabilistic. The two all-length arc intersections can be calculated without using the overlap formula. 116,440 cases q=3..18 match.

```python
def inside(z,c,L,C):
    d=abs(z-c)%C
    return min(d,C-d)<L
count=0
for q in range(3,19):
    M=4*q; B=8
    # Circumference 2M in doubled midpoint coordinates.
    for l1 in range(2,M,2):
      for l2 in range(2,M,2):
        for d in range(0,M//2+1,2):
          H1=min(l1,B); H2=min(l2,B)
          h1=H1-max(0,l1+B-M); h2=H2-max(0,l2+B-M)
          a1=abs(l1-B)//2; a2=abs(l2-B)//2
          pred=H1+H2-min(h1,h2,max(0,d-a1-a2))
          actual=max(sum(int(inside(z,0,l1,2*M))+int(inside(z,2*d,l2,2*M))
                         for z in range(1,2*M,2) if inside(z,2*x,B,2*M))
                     for x in range(M))
          assert actual==pred
          count+=1
assert count==116440
```
