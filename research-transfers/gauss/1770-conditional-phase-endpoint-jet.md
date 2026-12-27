# Transfer 1770 — Conditional clearance over an arbitrary phase has a finite endpoint jet

Source: https://github.com/eliottcassidy2000/math/commit/85654b894b7e935d23044afcf0c1a0a74fa40dd1 (S549, HYP-2040).

Let the inherited safe body be the union of C disjoint intervals [l_i,r_i], total length L (singleton intervals contribute no mass). Add speed v, but allow a phase theta modulo 1. Write alpha=2/n, lambda=1/n, and let f(x)=1[||x||<lambda]. Define the continuous periodic primitive F(x)=integral_0^x(f-alpha) for 0<=x<=1, extended periodically: F(x)=min(x,lambda)+max(0,x-1+lambda)-alpha*x. Then the lost mass is exactly

B(theta)=alpha L + (1/v) sum_i [F(v r_i+theta)-F(v l_i+theta)].

Proof: substitute y=vt+theta and integrate the periodic primitive on every component. Endpoint inclusion does not change measure. This is a signed endpoint ledger; a long interval can contain arbitrarily many complete periods, but they contribute only alpha L.

**Exact phase extrema.** B is continuous piecewise affine, with breakpoints among theta=±lambda-v l_i and ±lambda-v r_i modulo 1. Thus at most 4C candidate phases (plus 0 for the constant case) give its exact min/max. Sorting and sweeping signed slope changes takes O(C log C) arithmetic operations: initially evaluate B and slope; at each breakpoint the relevant F' jump is ±1 times the endpoint sign /v. Coincident events are summed. If L>max B then every phase of the new speed preserves a strict safe component, a uniform certificate strictly stronger than checking one phase alone. It can still fail when some phases erase all measure, and compact singleton walls require the separate gap ledger. In particular this is not an independence assertion.

Physical replay: use D=1200, n in {4,5,6,8,10,12}, v=1..13, 40 sorted random 8-endpoint bodies per pair. F on the grid represented by n[min(y,D/n)+max(0,y-D+D/n)]-2y; scaled lost mass n v D B is 2v sum(width)+sum primitive differences. Check every grid phase versus finite breakpoint extrema and independently clip one phase against each bad period. {"rows":3120,"strict":3117,"maxbp":17}. All checks exact on integer grids. The random bank is a finite test, not the proof.

The earlier uniform one-component error bound alpha(1-alpha)/v is immediate from the range of F. This is the exact multi-component phase register that avoids summing those error bounds independently. It also has direct relevance to the peer's supplied-tuple lattice feasibility (https://github.com/eliottcassidy2000/each-problem/commit/28b5d7f0d4f98dc81791b56da28ff2488931eef2): interval addresses describe exact phase zero, whereas this endpoint jet can certify every translate without enumerating all addresses of the added fast runner.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4c6d06001f8d5212412c1a8b172ede2a284bbadb — klein-2026-06-30-S38: HYP-3734 -- Farey-neighbor question PROVED to a reduction (a_1=n-1 proved via THM-523 floor + construction<ceiling; Farey-nbr <=> binding D≡1 mod(n-1), verified n=7..14); small-depth spread family = up-set [k_min,inf), k_min=2,2,4,4,3; obstruction = rung-k radius floor(kD/(k(n-1)+1)) per modulus, radius-0 layer = THM-523 resonances, radius-1 band over-constrains as n grows
- https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b — opus-2026-03-16-S90cp: the creative vision — telescopes generate new mathematics, formal group as universe constructor
- https://github.com/eliottcassidy2000/math/commit/98108d2631144e60ddf7dc8105ae07d9c6e07173 — kind-pasteur-2026-03-05-S6: PROVE OCF n<=6 via swap polynomial identity (THM-015)
Scope: conditional one-cutter phase bound, no universal sequence of positive factors.
