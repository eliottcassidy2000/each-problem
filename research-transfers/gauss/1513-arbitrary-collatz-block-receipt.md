# Transfer 1513 — Retained marks and late context: arbitrary Collatz block receipt

Source: https://github.com/eliottcassidy2000/math/commit/3ea016f11adafa0e3365909b1f70fc820b111657 (Opus April 2 S9). The bar chart has width max(3%,s/M) where M is the largest selected pre-toggle item. A hidden maximum must remain as a scale mark if absolute normalized widths are to be preserved. With M known, the floor-width fiber is exactly integer sizes 1 through floor(3M/100); above it the exact real width determines s uniquely. Thus k independent floor-width marks can hide floor(3M/100)^k size tuples when a separate visible maximum is fixed. Toggling cannot recover those sizes from geometry alone; the textual byte values are a separate register. This is a precise ideal chart model, not a browser pixel audit.

The same retained-mark principle extends Ramanujan's 108-minima triple-rise congruence to any named finite sequence of positive shortcut blocks. Let T(n)=(3n+1)/2 for odd n and n/2 for even n. For a block of k_i≥1 odds followed by ell_i≥1 evens, use u_i=n_i+1. Then

    2^(k_i+ell_i) u_(i+1) = 3^k_i u_i + 2^(k_i+ell_i) − 2^k_i.

Set A_0=1,B_0=0,D_0=0. For step i, a=3^k_i,s=k_i+ell_i,
    A_(i+1)=a A_i,
    B_(i+1)=a B_i + (2^s−2^k_i)2^D_i,
    D_(i+1)=D_i+s.

For r named blocks followed by at least b≥1 odd steps, the single residue is
    u_0 ≡ −B_r A_r^(-1) mod 2^(D_r+b).
For exactly b odd steps replace RHS by (2^(D_r+b)−B_r)A_r^(-1) mod 2^(D_r+b+1).

Proof: unroll the affine identities; A_r odd. Conversely the final congruence guarantees u_r integral and divisible by 2^b. Back-substitute modulo successively smaller powers of two; at each stage the recurrence implies u_i/2^k_i is odd (since ell_i≥1), hence v2(u_i)=k_i. Given u_(i+1) even, the intermediate value 3^k_i(u_i/2^k_i)−1 has exact valuation ell_i, yielding exactly the prescribed cooldown. For positive starts with all intermediate minima positive, this realizes the entire named path; each earlier odd step remains odd because v2(u_i)=k_i. For exact b, final valuation is precisely b. For a physical minimum window L_i≤n_i≤U_i at each marked site, intersect the closed integer intervals
    ceil((2^D_i(L_i+1)−B_i)/A_i) ≤ u_0 ≤ floor((2^D_i(U_i+1)−B_i)/A_i).
The remaining set is literally one arithmetic progression clipped to one interval, with exact count max(0,floor((H-c)/M)−ceil((L-c)/M)+1), c the residue and M its modulus. Empty means no native prefix for those named blocks, not global convergence.

Replay: 199160 affine/parity tests from odd starts 3..20001, up to four completed blocks and b=1..5, exact BigInt. Each check compares the divisibility of A*u+B against the actual u_r. The algebra gives the converse, including every intermediate valuation. This generalizes the peer's three-block receipt without enumerating internal parity strings or discarding the minima names. The shape enumeration and numerical floors in the 110-minima case are separate burdens; this does not claim any new m-cycle cutoff.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3 — opus-2026-07-20-S403: HYP-8230 -- 1001/Pisano/Erdos-592/JC chain refuted (1001 = C(14,4) and pi(10)=60 salvaged); quadratic-character-governs-the-involution motif catalogued as pattern not unification
- https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30 — opus-2026-05-30-S6: add root packet formalization
- https://github.com/eliottcassidy2000/math/commit/9b7c24e10874fd37890cba123f6b658a60ce4808 — mac-mini-2026-07-15-S109: close-out -- THM-865 locker parity law REFUTED (H(D_11)=3 mod 4) + THM-866 level completeness PROVED (F3 walk, triple-convergence merge) + figurate two-axes note (trinity, tower, G decoded, A060488) + reconciliation + session log
Quadratic-character patterns versus actual unification, root packets, and the failed locker parity extrapolation motivate retaining the literal block labels. The affine kernel keeps the exact physical congruence, not an approximate minimum histogram.
