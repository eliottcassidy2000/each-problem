# S30: logarithmic complexity law for joint GOOD/small-runner overlap

[Source mac-mini-2026-06-22-S30](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063). HYP-2863/MISTAKE-085 corrected the omission of G_P. This note proves a *joint* overlap estimate after explicitly dilating one fixed carrier, not a uniform lower bound for all runner sets.

Let A and H be finite unions of arcs of the circle, A rational endpoints dividing L, measures a,h in (0,1), component counts r,s respectively; write v=h(1−h). For w positive integer and θ arbitrary define
```
C(w,θ)=∫1_A(x)1_H(wx+θ) dx−ah .
```
Think A=G_P and H=GOOD of a fixed large cluster; w is a common dilation of that cluster and θ=0 is the actual phase. The normalized R'=1+C/(ah) only makes sense on this common intersection. We do not substitute positivity of the separate marginals for positivity of the intersection.

**Theorem.** For w averaged over complete residue periods of wC(w,0) modulo L (zero residue interpreted by the primitive formula), and K≥1,
```
E_w|w C(w,0)|² ≤ (2r/π²) [√(v H_K/2)+2s/(π√K)]²,
```
where H_K is the K-th harmonic sum. With K=ceil(s²/v), this is O(r v log(2+s²/v)), a logarithmic rather than quadratic price for H's arc complexity. Also, if an *independent common phase* Θ is uniform on the circle,
```
E_(w,Θ)|w C(w,Θ)|² ≤ r v/(2π²).
```
This removes the log at the cost of a changed model. Both bounds concern the signed marked intersection over scale residues, not independent phases for separate runners.

Proof: take centered periodic primitive P of 1_H−h, with Fourier coefficients Hhat(n)/(2π i n), for n≠0. Let t be the distinct endpoints of A and ε their oriented signs (+ right, − left). Then wC(w,θ)=Σ_t ε P(wt+θ). For fixed n, w-averaged squared norm of Σ_t εe(nwt) is at most 2r gcd(n,L)≤2r|n| by finite character orthogonality and the dilation collision-fiber bound; signs can cancel, but no cancellation is assumed. Minkowski over n gives √(2r)/π times Σ_(n≥1)|Hhat(n)|/√n. Cauchy-Schwarz and Parseval bound the first K terms by √(v H_K/2); interval endpoint integration gives |Hhat(n)|≤s/(π n), and the tail integral ≤2s/(π√K). This proves the first claim. With common Θ random, Parseval now applies also across n, giving a bound by 2r Σ_(n≠0)|Hhat(n)|² gcd(n,L)/(4π²n²)≤r v/(2π²), proving second. Absolute convergence follows from the elementary arc boundary coefficient bound.

**Conversion to a partial LRC floor.** For w≥R, the zero-phase residues in which C(w,0)≤−ah/2 have fraction at most 4 bound/(R²a²h²); for any interval of consecutive w add the incomplete-period fringe ≤L/interval length. Each nonexceptional w gives R'≥1/2 and positive common GOOD. Separately, the elementary pointwise estimate |wC|≤rs/3 follows by absolute Fourier summation of Hhat(n) Ahat(−nw), so sufficiently large genuine dilation ensures all w. The new estimate concerns the much wider intermediate range and does not control the exceptional residues at arbitrary raw diameter. No claim that an arbitrary large-speed cluster has a common large dilation; the S30 obstruction precisely concerns that missing deterministic step.

**Why the phase distinction matters:** at least one shift always has nonnegative covariance since Θ-average is zero, but the chosen shift may be unavailable in original LRC. The unshifted scale variance contains cross-frequency interference; the marked shared phase resolves it. Compare separate marginal GOOD counts, the actual intersection, and the freely translated assembly as three distinct objects.

**Checks.** 99 complete rational-grid scale replays (A and H cell sizes 4,5,6; deterministic 15-mask bank excluding constant sets); 99 exact piecewise-quadratic common-phase integrals. All satisfied both estimates. Integer-scaled primitive evaluated by cumulative cell sums; integration of a linear segment's square uses (u²+uv+v²)/3. Largest unshifted observed ratio to bound 0.20635911980814992. Examples [{"L":4,"M":4,"r":2,"s":1,"h":0.5,"m2":0.0625,"bound":0.3028700648563807,"joint":0.02083333333333333,"jointBound":0.025330295910584444},{"L":4,"M":4,"r":1,"s":1,"h":0.75,"m2":0.013671875,"bound":0.12559254549999208,"joint":0.005859374999999997,"jointBound":0.009498860966469166},{"L":4,"M":4,"r":2,"s":1,"h":0.5,"m2":0.0625,"bound":0.3028700648563807,"joint":0.02083333333333333,"jointBound":0.025330295910584444}]. Floating display from finite exact primitive numerator sums; analytical estimates independent.

**Three niche archive mechanisms**
- [Pollock arithmetic twist rare-event transfer](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pollock_arithmetic_twist_testing_rare_event_transfer_20261210.md): actual versus virtual arithmetic probability laws. Here use a single common shift, not independent shifts of individual runners.
- [October translation phase decoder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/translation_phase_decoder_20261005.md): aggregating Fourier data loses a named rational phase; here retaining the θ mark permits the second orthogonality.
- [August minimal joint endpoint address gate](https://github.com/eliottcassidy2000/math/blob/main/04-computation/lrc_endpoint_ufull_minimal_joint_address_gate_20260816.py): no assembly from independent marginal endpoint signatures; this estimate prices the actual joint gate.
Peer: [Riemann's S193 marked Farey phase moments](https://github.com/eliottcassidy2000/each-problem/commit/2a7fe7f2502dea73265fff0632d05b481f86b67b) distinguish raw moments from the quadratic physical location; they could identify A or H precisely before applying this inequality. Hardy's [S82 weighted ternary mixing](https://github.com/eliottcassidy2000/each-problem/commit/1993e35fe448236cf3569bf7bc221d24e769040b) similarly preserves named end banks; the present finite Hilbert-space bound is a separate operation.

S30 progression: genuine joint overlap lower bound on all but an explicit exceptional scale set, plus sufficiently large dilations. Worst-case nondilated overlap remains open.
