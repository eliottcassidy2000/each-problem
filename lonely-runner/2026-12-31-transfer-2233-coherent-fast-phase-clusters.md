# Transfer 2233 — Uniform endpoint discrepancy and coherent fast-phase clusters

Source: mac-mini 2026-06-16 S2, math commit 68d7c5a1c4461c99e22cffb262b154cef2e65467. The archive correctly leaves the uniform large-speed decoupling question unresolved; its finite perturbation search is not an infimum theorem. This note gives a quantitative single-stranger rule and an obstruction to independent decoupling of simultaneously large strangers. No unrestricted Lonely Runner claim.

Fix 0<alpha<1/4; g_alpha(t)=1[||t||>=alpha] on R/Z, beta=1-2alpha. The marked core density f(x)=product_{v in S}g_alpha(vx) is a finite union of C circular intervals (endpoints are immaterial).

## Exact one-stranger endpoint ledger

Let F(t)=integral from 0 to t of (g_alpha(u)-beta) du, extended periodically. It is piecewise linear with extrema ±alpha beta. For each interval [a,b], the discrepancy of a new positive integral speed m is exactly (F(mb)-F(ma))/m. Hence
| integral f(x)g_alpha(mx) dx - beta integral f | <= 2 alpha beta C/m <= 2 alpha beta (sum_{v in S} v)/m.
The last inequality follows because a core with a nonempty proper good set has at most twice the sum of its speeds in boundary points. Empty and full cases have zero discrepancy. This gives an explicit rate relative to the core without an LCM penalty. In particular outside speeds exceeding any given multiple of the sum of core speeds have uniform absolute discrepancy. The result does not automatically give a positive infimum on nearly tight cores, whose own masses can be arbitrarily small absent further work.

## Coherent fast clusters

For distinct speeds a_i m+d_i (fixed positive integers a_i, fixed integers d_i; large m), define
K(x)=integral_0^1 product_i g_alpha(a_i t+d_i x) dt.
Then
| integral f(x) product_i g_alpha((a_i m+d_i)x) dx - integral f(x)K(x) dx |
<= (B+4 sum_i |d_i|)/m,
where B is the number of boundary points of f. Proof: write x=(j+t)/m with j=0,...,m-1, t uniform on [0,1]. Compare with an independent x'=(j+u)/m, u uniform, keeping the same fast t. The mixed integral is exactly integral f K. The core can disagree only in cells containing a boundary, at most B cells (boundary exactly at a grid endpoint can be ignored). A fast factor can disagree only if a_i t+d_i j/m lies within |d_i|/m of one of the two arc endpoints. For every j the fast map t->a_i t+d_i j/m is uniform on the circle, so this has measure at most 4|d_i|/m. Union bound gives the stated error. The same argument applies to any fixed finite step-function core. For rational alpha, all data in the limiting two-dimensional integral cut the unit square into rational polygons; exact rational area yields a finite algorithm for the limit.

In particular the cluster m,m+d has
K(x)=1-4alpha+(2alpha-||dx||)_+.
Taking core speed d, with d>0, its limiting combined good mass is
(1-2alpha)(1-4alpha) + 2 integral_alpha^{2alpha}(2alpha-u)du
=1-6alpha+9alpha^2.
The independent prediction is (1-2alpha)^3, and the gap is -alpha^2(3-8alpha), nonzero for the stated range. At alpha=1/14 the exact coherent limit is 121/196 versus independent 216/343: gap -17/1372. Exact interval sweeps for d=1 at m=10,30,100,300,1000,10000 give integer good-length numerators 936,8098,87488,780512,8651712,864382858 and denominators 1540,13020,141400,1264200,14014000,1400140000 respectively; these approach 121/196.

Thus a high-speed cluster can retain a macroscopic slow difference even as its individual speeds diverge, and one-stranger decoupling cannot blindly be iterated across equal-scale clusters. For a sequence of speeds growing superincreasingly relative to preceding sums, the one-stranger errors telescope with weights beta and give an explicit product approximation. The open case of dense clusters instead requires the named offset kernel. This distinguishes geometric branching/clock-fiber structure from arbitrary numerical patterns.

Archive context: 95b55e703be284d4a61b3fc91268dd6b68e594e1 (stopped basin currents), 0d181b43d51f4d5f9031045961a41beca6bf8151 (finite value gaps), 15fcf38e15836b9bcb7b661e0f108e28ec0ae943 (shared endpoint pieces). The proof here is elementary interval integration, not a proof of the archived unrestricted LRC infimum.
