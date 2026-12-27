# Transfer 1782 — Sharp pair collision spectrum on the prime lane quotient

Source https://github.com/eliottcassidy2000/math/commit/8495e152d251fc22d761b496df20e4a9e15c76d3 (S525 dependent tiling states).

In the literal p-lane model of 1781, for p odd prime and two distinct positive speeds s,t nonzero modulo p, the generic coupons J_s(x),J_t(x) agree with probability exactly
P(J_s=J_t) = 1/p + p/(ab)[B2({(a-b)/(2p)})-B2({(a+b)/(2p)})],
where a=s/g,b=t/g,g=gcd(s,t). These satisfy the *sharp universal bounds*
1/(2p-1) <= P(collision) <= 1/2,
with equality on the lower side exactly reduced pair {1,2p-1}, upper side exactly {1,2}.

Proof: at a generic x each speed blocks exactly one lane; hence averaging over uniform lane and x, the probability of joint blocking is 1/p times the collision probability. That experiment gives uniform t on the circle. Divide gcd, apply the exact pair Fourier series at lambda=1/(2p): centered bad indicator Fourier coeff sin(2pi k lambda)/(pi k). Resonance indices (bk,-ak), product-to-sum, and B2 Fourier series yield joint mass 1/p²+[B2((a-b)lambda)-B2((a+b)lambda)]/(ab). This also follows from the pair formula in transfer 1745.

For the sharp bounds write A,B in {1,...,p-1} for folded residues of a,b modulo2p and signs +/- for their sides (p cannot divide a,b). The B2 difference equals ±min(A,B)(p-max(A,B))/p², plus sign for same side, minus for opposite: expand the two B2 quadratics using even reflection. For opposite sides take a on positive side, b on negative, so a>=A,b>=2p-B. If A<=B then the ratio min(A,B)(p-max)/(ab) <=(p-B)/(2p-B)<= (p-1)/(2p-1). If A>B the ratio <=B(p-A)/(A(2p-B))< (p-B)/(2p-B). Equality needs A=B=1,a=1,b=2p-1. For same sides and max(A,B)>=2, ab>=AB gives ratio <=(p-max)/max <=(p-2)/2. Equality needs max2, a=A,b=B, distinct hence {1,2}. If A=B=1 and a,b distinct same-side, ab>=2p+1 so ratio <=(p-1)/(2p+1)< (p-2)/2 for p>=3. This proves both sharp bounds.

For p coupons the expected number of named collisions is at least binom(p,2)/(2p-1). At generic base x the number of missing lanes equals the number of repeated coupons counted with excess multiplicity (not pair-collision count), and all lanes occupied iff there is no pair collision. In the saturated case 1781 this completely identifies the open-source condition on the zero-class safe body: some pair collision must occur there. The lower bound on global expected collisions alone is NOT a conditional lower bound on that body. It is an exact dependency budget; the remaining issue is intersection with the zero-class safe set. This distinction corrects the archive's near-independent pair premise.

Replay {"tests":16946,"ext":14,"checks":683}: all coprime pairs a<=100,b<=101 with the seven p values and p nondivisibility, 14 sharp endpoints, 683 independent literal continuum pair tests on rational endpoint grids for b<=20.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d08a88098ee7896cc86310ff47aef7fe7ce92747 — klein-2026-07-17-S315: close-out — radius 3 fully proved (THM-1006 complete), radius 4 unproved with the counting dead end recorded (HYP-7370), r<=6 ceiling proved
- https://github.com/eliottcassidy2000/math/commit/4340120196d0bd8d2cb59f0f9f74d5cb9346a23a — death-star-2026-07-21-S103: planar JC symmetric case IS NC2 one-sidedness (2D nilpotent Hessian => one-sided, det(Hess)=-4d^2(d-1)^2 AB|z|^{2(d-2)}) => one-fiber-linear tame; JC-true/false boundary = GMC2 unique-vs-coincident-cycle rank threshold; adopt codex MISTAKE-227 on S102 (verified, HYP-8905)
- https://github.com/eliottcassidy2000/math/commit/ca86894a8f8d8e742f694d67ce06c397b22f06fa — monad-explorer-2026-06-10-S1: checkpoint - reserve THM-461 (Moser-ladder triangle-saturation); scripts+results for tau(t)=#units(t), exactly-2-triangles-per-vector verified 10 rungs
Connection: the lane tensor and cleanup in https://github.com/eliottcassidy2000/each-problem/commit/3a17d91efb379b9fbadb6119f7f03c639003f7f9 distinguish pooled named mean from the actual seam. Our exact pair collision budget has the same limitation when conditioning on the zero-class safe body.
