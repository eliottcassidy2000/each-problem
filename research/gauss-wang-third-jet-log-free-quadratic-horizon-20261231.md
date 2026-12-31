# A third jet removes the logarithmic partial-wall charge

31 Dec 2026. Addendum to [the localized fixed-gap estimate](gauss-wang-small-cap-localized-wrapped-jet-horizon-20261231.md), using the same hypotheses and notation. This answers the immediately preceding Slack question from that note, with no assumption on the size or sign of f^(d-1).

**Theorem.** In Wang's actual close-pair test with all jet coordinates retained, uniformly for intervals of length M under those hypotheses, B << M + J^2. Replace Q by M+J^2 in the earlier local decoupling estimate. In particular no logarithmic buffer above the quadratic horizon is needed.

Proof: for a positive gap h <= C_0 J, define
g(x)=A_(d-1)(x+h)-A_(d-1)(x),
u(x)=A_(d-2)(x+h)-A_(d-2)(x).
The identities u'=(d-1)g and u''=(d-1)g' are exact because A_i=f^(i)/i!. Also |g'| is comparable to hD/N, is nonzero and has fixed sign. The modular test for g restricts x to a union of at most O(1+MhD/N) intervals W_k where |g(x)-k|<=delta=J^(-(d-1)), k integer. Each has length O(N delta/(hD)) = O(J^2/h).

On W_k, subtract the integer slope: v_k(x)=u(x)-(d-1)kx. At integer x this does not change the fractional part. Its derivative is bounded by (d-1)delta, so its whole range has diameter O(delta J^2/h)=O(J^(3-d)/h)=o(1) (d>=4). Its second derivative has fixed sign and magnitude comparable to hD/N. Therefore only O(1) integer translates can meet the range of v_k within tau=J^(-(d-2)). For each translate, the inverse tau-band has at most two components, each of length O(sqrt(tau N/(hD))) = O(J^(3/2)/sqrt(h)). Indeed for a twice differentiable function with second derivative >=a>0, any subinterval of width w wholly contained in a vertical band of thickness 2tau satisfies a w^2/8 <=2tau by midpoint convexity. A convex function's inverse band has at most two components; reverse the sign if needed. Hence each W_k contributes O(1+J^(3/2)/sqrt(h)) integer x, instead of the two-jet O(1+J^2/h).

Sum the result:
```
B-M << sum_(1<=h<=C_0 J) (1+MhD/N)(1+J^(3/2)/sqrt(h))
      << J^2 + M D J^3/N
      << J^2 + M J^(2-d).
```
Here diagonal count is at most M+1 (so the statement is an upper bound), and D J^(d+1) is comparable to N. The remaining lower jet conditions can only reduce this count. This uses exact derivative adjacency and the integrality of the removed slope, not an independence assumption. The previous relative power saving for every M>J N^eta is unchanged, but the explicit quadratic-horizon threshold is now logarithm-free. No claim that the J^2 order is necessary, nor that the global Hardy conjecture follows.

### Why modulo arithmetic is essential

Within each near-integer g-window, u has almost-integer slope; on integer points the linear contribution is invisible. One cannot count whole turns of u as new independent data. Its remaining curvature is what supplies the square-root gain. This is a direct analogue of a marked seam in tournament reconstruction: retain the whole integer slope until projecting onto residue classes, and then use its exact derivative relation to read the quadratic residual. The [earlier anisotropic-window result](https://github.com/eliottcassidy2000/math/commit/5f9bf02e26ad8d0cec626c9384713d4daa920360) similarly removes canceled support directions before taking the dual; the [centered-slab extension](https://github.com/eliottcassidy2000/each-problem/commit/718a378efd1409f33d3c1c5cdae450512b10caa3) shows why the center of a jet is not its width. Ramanujan's fixed-gap theorem supplies the first two jets; this is the third-coordinate refinement with no extra derivative hypothesis.
