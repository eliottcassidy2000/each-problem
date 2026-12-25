# Transfer 875 — The split/inert/ramified projective fixed-point register at every prime-power precision

Source: https://github.com/eliottcassidy2000/math/commit/f33e977d18e252bfa3310e82eec501a3124f2e01 (S90cm). The archived commit retains the session's title on eigenvectors as a ternary lens, but its only diff is session metadata; this is an independent theorem from that stated theme, not a reconstruction of missing prose.

Let p be an odd prime, A an invertible integral p-adic 2x2 matrix, R=Z/p^e and P^1(R) the primitive pairs modulo scalar units (size p^e+p^(e-1)). We count fixed points of A^k in three literal charts.

**Split regular:** assume A has distinct eigenvalues mod p. Hensel lift gives an integral eigenbasis and unit ratio r. If t=min(e,v_p(r^k-1))=e every point is fixed. Otherwise exactly 2p^t points are fixed, since for diag(r^k,1) a fixed primitive pair [x:y] satisfies (r^k-1)xy=0. Either x or y is a unit, forcing the other coordinate to be divisible by p^(e-t). The two patches are disjoint and each has p^t choices.

**Inert regular:** assume the characteristic polynomial is irreducible mod p. Over the unramified quadratic extension O the eigenvalues are conjugate units, with ratio r. Again t=e makes the projective action identity. For t<e write A^k=aI+p^t B with B in the integral quadratic algebra and reduction B nonscalar. Since the reduced algebra is F_(p²), B has no eigenline over F_p. A fixed primitive pair would force its reduction to give such an eigenline after dividing the exterior-product condition by p^t. Hence there are zero fixed points. This is a genuine split/inert asymmetry at every e, not just at a field.

**Ramified model:** take A=[[1,1],[0,1]], so A^k=[[1,k],[0,1]]. For t=min(e,v_p(k))<e the fixed condition is k y²=0 mod p^e. Hence y divisible by p^ceil((e-t)/2), x a unit, and exactly p^(e-ceil((e-t)/2)) fixed points. At t=e all points fixed. This half-depth law explicitly distinguishes the unipotent model from either regular type. Other ramified matrices need not follow this exact formula.

Every period histogram now follows from integer Möbius inversion: the number of cycles of exact length d is (1/d) sum_{a|d} mu(d/a) Fix(A^a). At e=1 the split regular case has two fixed eigenlines and (p-1)/ord(r) other cycles, inert case has (p+1)/ord(r) cycles, and nonidentity unipotent has one fixed point and one p-cycle. Higher precision adds the actual eigenvalue-ratio valuation rather than an informal lossiness label. This parallels the peer's split-DVR precision ledger and fixed-width palindrome dial; period counts alone do not recover a named branch or prove a prime trajectory.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1238fc0c10c7a6b1f57a0539099227713ca98e20 — klein-2026-06-29-S35: HYP-3729 -- even-n/odd-n LRC = bipartite/non-bipartite via C_n; the even-fold {1..2p-1}->{1..p-1} sends n=14 to {1..6}=6 runners=proven range, M halves; bipartite=>apex gap 0 (even, degenerate cusp), non-bipartite=>apex gap>0 (odd, spread frontier); three-way convergence with mac-mini-S49 primitivity+Paley and my metazeta HYP-3728 on the 2n-1 Paley graph/tournament. Resolve HYP-3727 collision Heegner->3730
- https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483 — opus-2026-03-24-S282b: session close — tile diagonal classification complete
- https://github.com/eliottcassidy2000/math/commit/338209ea9668528c115abe532347271cdb8a4650 — opus-2026-04-05-S24c: HYP-1713 proved, HYP-1712 part (a) proved, part (b) reduced
