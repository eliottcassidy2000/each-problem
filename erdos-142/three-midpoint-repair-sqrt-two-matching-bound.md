# Three midpoint centers: named matching lowers the weighted repair bound to sqrt(2)

2026-12-25. The [27/19 rounding bound](https://github.com/eliottcassidy2000/each-problem/commit/a7deedfad9aa965d40800bec56dba5d60044f1df) for three centers can be improved to sqrt(2) by retaining the fixed center's literal matching. This excludes saturation of the old scalar bound on actual midpoint boards. It does not assert sharpness of sqrt(2).

Keep the previous LP and arbitrary nonnegative weights. Choose a vertex optimum. Unless there are two fractional center variables the earlier 4/3 bound suffices. There are therefore exactly two fractional centers and the third center has z=0, by the scaling argument in the earlier note. Normalize the fractional shore cost to one (zero cost is handled by the earlier argument). The two fractional centers have residuals 0<a<=b<1 and respective deletion costs w1,w2. The zero-deletion center's constraints form a matching K, since the other endpoint of a fixed-center progression is unique. Write s for the sum of the cheaper endpoint weight on each of its edges. Then 0<=s<=1 by fractional feasibility and disjointness.

Three feasible integral repair costs are bounded by
```
(1-max(0,1-2a)*s)/a,      w1+1/b,      w1+w2+s.
```
The middle bound is the previous bipartite rounding, and the final one covers K exactly. For the first, scale each shore variable by 1/a but clip it at one. This is still a fractional bipartite cover of every edge. Clipping saves at least max(0,1-2a)*s in the unscaled shore cost: for a matching edge with values x,y, x+y>=1, so (x-a)_+ + (y-a)_+ >= max(0,1-2a). Charge that inequality with the lesser vertex weight and sum over disjoint edges of K.

Let M be the minimum of these three upper bounds, and let D be the normalized total fractional cost. We show D/M>=1/sqrt(2) when M>1 (else D>=1 is enough). From the last two bounds and D=1+(b-a)w1+(1-b)(w1+w2),
```
D >= 1+(b-a)(M-1/b)_+ + (1-b)(M-s).
```
We may assume b>=1/M for bounding the right side. If b<1/M, replace it by 1/M, which only decreases that expression because a<=b and M-s>0. In the reduced domain the right side is
```
D0 = M(1-a) - s(1-b) + a/b.
```

* If 1<M<=2, then a<=1/M from the first cost bound. Enlarging a to 1/M and s to 1 only decreases D0, since b>=1/M. Thus D0>=M-2+b+1/(Mb)>=M-2+2/sqrt(M). Dividing by M gives a decreasing function on [1,2], with endpoint 1/sqrt(2).
* If M>=2, then a<=1/2 and the first bound now reads M<=2s+(1-s)/a. Keep a,b fixed. The ratio D0/M is linear-fractional on the compact polygon 0<=s<=1, max(2,1/b)<=M<=2s+(1-s)/a. Its minimum occurs at a vertex, since on a line segment its value is an M-weighted average of the endpoint ratios. Every vertex is on M=2, M=1/b, s=0 or s=1. The first case is covered above; s=1 forces M=2. If M=1/b, then D0/M >= [1+(1-1/M)(M-1)]/M = 1-1/M+1/M² >=3/4. If s=0, then M<=1/a and b<=1 give D0/M>=1-a+a²>=3/4.

The improvement uses only the matching property of the integral center, not the distances between consecutive sites. Thus the next test is whether using how the three matchings interlace on both AP-free shores lowers the bound further. This remains a conditional repair bound given prescribed conflict data. No cheap-cover prevalence, [signed mean](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), or fixed-length asymptotic follows.

Archive lenses: [filtered Mondrian contacts](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) suggest keeping the single-color constraints after filtering; the [fat-hole versus thin-tooth barrier](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivates comparing a clipped charge to a crude scale bound; [the score-square triangle identity](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) is another exact count from keeping a local invariant rather than all witnesses separately. Here the invariant is the weight s of the fixed matching, which couples the two extreme cuts.
