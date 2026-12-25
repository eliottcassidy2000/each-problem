# Transfer 776 — Exact Chebyshev aliasing and critical-disc collisions

Source e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6 (S116m8) treats the Cassini ±1, forbidden Hamilton counts and Chebyshev x²−2 correction as analogues of discretization. Here is a literal quantization law for the last one. Euler's full 3-adic basin law complements this result: single-orbit period is distinct from cross-seed aliasing.

Let f=x²−2, p odd, R≥r≥1, and choose independent uniform x,y from D=a+p^r Z/p^R. Observe f^j(x), f^j(y) modulo p^R. The exact probability of equality is:

1. If the common residue orbit mod p avoids 0 at stages i=0,...,j−1, it is p^(−(R−r)).
2. Otherwise let i be the first zero stage and s=min(r,v_p(f^i(a))). If s<r, it is p^(−max(0,R−r−s)).
3. If s=r, put k=max(0,R−2r). It is p^(−k)(1+k(1−1/p)).

Proof: the common orbit can meet zero only once before it moves to −2 then 2 and remains there. On every nonzero residue disk f is an isometry, since f(u)−f(v)=(u−v)(u+v) and u+v is a unit. It maps onto the appropriate residue disk by Hensel (or elementary digit-by-digit inversion). Thus before stage i, uniformity on the radius-p^(−r) disk is exact; all later stages after the critical step preserve equality at the observation precision. If s<r, both values before the critical step have valuation s, their sum has valuation s (p odd and same disk), and the squared difference gains s digits. Two independent inputs coincide at depth R−s with probability stated in 2. If s=r the critical disk is p^r Z_p; its image equality reduces to uniform independent U,V mod p^k satisfying U²=V². The linear change to U−V,U+V is invertible. Count zero products modulo p^k: the zero first factor has p^k choices of second factor; for each exact first-factor valuation h<k there are (p−1)p^(k−h−1) choices, each with p^h allowable second factors. Thus p^k+k(p−1)p^(k−1) pairs; divide by p^(2k). If k=0 the result is automatic.

The logarithmic multiplier 1+k(1−1/p) is an exact critical aliasing enhancement, not merely a generic squaring factor. No critical visit gives no extra ambiguity; only a disc containing the critical point at its stated precision gives the full zero-product collision law. The critical disk can be identified at finite precision even without solving a global orbit problem.

Replay: p=3,5,7, 1≤r≤R≤4, up to five iterates; restricted to at most 101 disk representatives and 350 inputs per disk. 5,250 disk/iteration panels, 45,950 output evaluations; counted collision pairs by histogram and checked exact formula. All agreed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b19230bb50617a6fd0c948505e100546ead9a846 — opus-2026-03-14-S71u: beyond ouroboros — 4th Galois duality, PG(3,F_2) ≅ A_8, cube closes
- https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2 — kind-pasteur-2026-07-18-S128c64: THM-1102 r=6 max T + enumeration wall + r>=7 cap correction + HYP-7530 + session log
- https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a — kind-pasteur-2026-06-18-S4: LRC(14) residual — PIGEONHOLE cluster-size split (margin>=7/m-1; |L|<=6 global-witness-automatic, |L|>=7 hard) + THM-527 (fixed-small-part single-tight-cluster closure PROVED, explicit V0*, converged with mac-mini) + AP-family (S1) + ALL-MULT7-LARGE window-collapse (conditional). 7-adic REFUTED as floor mechanism. Open core = coordinated-growth (asymptotically tight). THM-527, THM-526 S4, HYP-2581e/f, reflection
