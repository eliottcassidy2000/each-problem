# Transfer 2448 — QR/NQR sign balance does not certify cross-spectrum cancellation

Source: https://github.com/eliottcassidy2000/math/commit/4c2fc59fcd5e25129f4b6de154466261a699b272 (S94 resonance-channel discussion). At p≡3 mod4 any even mass on nonzero residue classes has equal QR and NQR mass by n↦−n; this is exact. What can that statistic force about a real even cross-spectrum?

Fix any odd prime p≡3 mod4. For 0<a<1/4 define F=indicator of the centered circular interval of radius a. Define G=F and G'=F shifted by 1/2. Both real even; Fourier coefficients of G' are (−1)^n times those of F. Thus the two cross-spectra have identical absolute coefficient at each n and the same absolute mass on both QR/NQR classes mod p; they are even under sign pairing. Nevertheless
```
∫F G − (∫F)(∫G) = 2a(1−2a),
∫F G'− (∫F)(∫G') = −4a².
```
The first overlap is exactly 2a; the second is zero because the intervals are disjoint. For example a=1/8 gives resonant correlations 3/16 and −1/16 while all magnitude and QR/NQR balance data agree.

## Exact signed refinement
If f,g are real even circle functions in L², the signed correlation as a function of shift t is h(t)=∫f(x)g(x+t)dx. It has Fourier coefficients \hat f(n)\hat g(n) (real), absolute summability by Cauchy-Schwarz. The average over shifts j/p (j=0,...,p−1) retains *only* p-divisible frequencies; the difference between the unshifted correlation and that average is the signed sum over nonzero residue classes. QR=NQR for this signed sum too, but that doubles one side rather than cancels it. Precise cancellation needs anti-alignment of signs or an energy/tail inequality, not the sign-pair symmetry alone.

Scope: abstract even event counterexample, not an admissible runner-pair counterexample; the archive's observed R' interval is not a theorem from this grading. A true physical route can use Weil's finite root-of-unity integration to retain the literal signed coefficients: https://github.com/eliottcassidy2000/each-problem/commit/489a6376d0ed196dfd88fe11b81151167b1bfbe8 .

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bbe38795621fa11cbc6d25a275fbcbde3abb72b9 — klein-2026-07-02-S99: HYP-4006 -- numbering cleanup executed (THM-604/605 renames, THM-600 retired, Lean docstrings patched) + LyWindowEnum.lean (10th sorr
- https://github.com/eliottcassidy2000/math/commit/1d55434315151e3409c2cb5db98257d1efb8b3af — mac-mini-2026-06-27-S69: far elements push the miss-PGF zeros outward (HYP-3131 + reflection); adding far to a good base monotonically increases the neares
- https://github.com/eliottcassidy2000/math/commit/48540a9bcc6420c0fe29856e70e2a3fe09988b13 — kind-pasteur-2026-07-05-S9: checkpoint - LRCTripleWalk.lean GREEN kernel-pure registered (triple_walk via pair-walk recursion + gap_triple_rung: balanced t
