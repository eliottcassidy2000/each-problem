# Finite prime-column entropy upgrade for Collatz δ₁, with the 2000 mark

Owner direction Dec 30: merge Cassidy's constant/2000 with the linked attack-on-stokes δ₁ target and the two-valued universality screenshot. Actual source read:
- [PrimeFrame.lean](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/PrimeFrame.lean), pairwise-coprime complete grids.
- [BasinColumns.lean and FinitePrecision.lean](https://github.com/randogelist/attack-on-stokes/commit/f732d8929db2f245122cce0cdc456c01bbfc5b92), actual witness clusters, Bessel bound, finite gap share <3/k or >1−3/k.
- [FiniteTest.lean](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/FiniteTest.lean), exact certification of k≤X, heavy prime mass>k, complete divisible grid, each column ≥1−1/k coalesced; anchor need not terminate.
- [RootCriterion.lean](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/RootCriterion.lean), existence of all k certificates equivalent to density one using positive density theorem.
- [Improved.lean](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Improved.lean) explicitly uses allowance 1/(2000*5^9), 91 pairs, 1554 low factors and start 100*2^716; its source lower bound is not independently built here.
- [Weighted window and persistence](https://github.com/randogelist/attack-on-stokes/commit/3ede53179712c421a48618bef9822be95126dfa4), two explicit analytic input packets, no unconditional new verification here.

The screenshot's claimed −2000/0 column universality is treated as supplied statement, actual declaration not located in the read source; no assertion of independent verification. The δ₁ bound pictured is likewise reported evidence, not a new native Lean work pass.

## 1. New finite inequality using the complete CRT grid

Take X>0 divisible by the product of distinct primes Q (the source requires q≥3). Let n be uniform on integers 1..X, Y the ordinary Collatz hit-one bit, s=Pr(Y=1), Z_q=[q|n], and r_q=Pr(Y=1|Z_q=1). CRT makes the entire family of binary Z_q independent (not only orthogonal as in Bessel). Write h(s)=−s ln s−(1−s)ln(1−s), D(r||s)=r ln(r/s)+(1−r)ln((1−r)/(1−s)), with endpoints by continuity. Then

    Σ_q (1/q) D(r_q || s) ≤ h(s).             (E)

Proof: I(Y;Z_Q)=H(Z_Q)−H(Z_Q|Y) ≥ Σ I(Y;Z_q), by independence before conditioning and subadditivity after conditioning. Also I(Y;Z_Q)≤H(Y). Each I(Y;Z_q) is an average of two nonnegative KL divergences, of which the Z_q=1 term is (1/q)D(r_q||s). No stochastic model of Collatz is used: randomness is only a finite uniform index on the certified CRT interval.

If a cluster for q captures ≥1−ε of its multiples into one component, r_q≤ε or r_q≥1−ε; this follows from exact finite orbit mergers regardless of termination status of the anchor. Put t=min(s,1−s). For ε<t≤1/2, exchanging the labels leaves the divergence invariant, and convexity in r plus D(1−ε||t)−D(ε||t)=(1−2ε)ln((1−t)/t)≥0 shows

    λ D(ε || t) ≤ h(t),  λ=Σ_q 1/q.       (F)

Under the actual source criterion mass(Q)=Σ 1/(q−1)>k and ε=1/k, λ>k−1/2, because Σ_{q≥3}1/[q(q−1)]≤1/2. Thus for any τ∈(1/k,1/2) with

    (k−1/2) D(1/k || τ) > h(τ),            (T)

one has min(s,1−s)<τ. To justify testing only at τ, D(ε||v) is positive, strictly convex for v>ε and zero at v=ε, so D'/D≥1/(v−ε)>1/v; positive concave h with h(0)=0 has h'/h≤1/v. Hence D/h strictly increases on (ε,1/2]. This is a real strength upgrade of the finite certificate, not a proof that any of these large certificates exists.

A simpler rational variant follows from D(ε||t)=∫_ε^t (u−ε)/(u(1−u))du ≥(t−ε)^2/(2t) and h(t)≤t(1+ln(1/t)):

    (k−1/2)(1−1/(kτ))² > 2(1+ln(1/τ))
    implies min(s,1−s)<τ.

## 2. Cassidy threshold and the literal 2000 scale

The actual [Cassidy angular definition](https://github.com/eliottcassidy2000/math/commit/ee839a2a817683ad6ff382431e0d88483628bc4b) has projection loss δ_C=1−ρ≈0.0030608604499853 and the calibrated turn 80C. [The preceding 2000 crossing proof](https://github.com/eliottcassidy2000/math/commit/499ef11ed936479fed04145a62678d6ef8b6a67c) identifies 2000=80·25 as the final *consecutive* threshold-accepted multiple, not a global recurrence cutoff. Choose rational τ=30608/10^7=0.0030608<δ_C. Exact log interval arithmetic verifies (T) at **k=398**; at k=397 this particular bound does not pass. The source 3/k guarantee requires k≥981 to get below the same rational tolerance. With the literal mark **k=2000**, (T) passes at τ=1/1818, whereas 1/1819 fails this test. Thus a certified grid at k=2000 gives

    s<1/1818 OR s>1817/1818 (99.94499…%).

The source's 3/2000 gap only gives s<0.0015 or s>0.9985. This is the precise link to a 2000 register, independent of the numerical coincidence of the angular turn and the Fourier attenuation allowance. The integer replay evaluates logarithms by dyadic range reduction and the positive atanh series with rigorous remainder, not floating point. A simpler entirely rational proof uses k410, τ=3/1000, ln(1000/3)<6, or k2000, τ=1/1800, ln1800<8.

## 3. Actual high-side orientation and δ₁

A single verified meeting-point label can orient the dichotomy: if some cluster q is known to terminate, then s≥(1−1/k)/q. If this is at least τ, (T) forces s>1−τ. Thus a single certified q≤325 at k398 or q≤1817 at k2000 with a terminating anchor suffices *in addition to the full heavy-bank certificate*. Equivalently the source's finite witnessed hit count can orient whenever at least τX points have been proved to hit one. A finite certificate alone is not a lower bound on the limiting δ₁: cofinal cutoffs or a proved limit error bound are needed. If one supplies the actual tested heavy grids for unbounded k, then for any fixed τ>0, (T) eventually holds. The source's positive δ₁ and limit existence remove the small branch along X≥k, proving δ₁=1. The missing construction is exactly those physical grids, not an entropy inequality.

For the supplied two-valued universality screenshot a further logical warning is exact: for any machine M let P_M(n)=0 iff M first halts at step n, and 1 otherwise. This is a computable predicate by finite simulation. Its density is 1 with uniform finite discrepancy ≤1/X even if M halts, while ∀n P_M(n)=1 iff M never halts. Therefore density one, even with effective 1/X convergence, cannot decide that universal predicate. If the screenshot's provider reduction is uniform and its equivalence holds, the same obstruction transfers to that provider family supported on column m=2 and values −2000,0. This does not establish that physical Collatz is undecidable, nor verify the screenshot theorem's source. It explains why a density-one endpoint and all-integer convergence should remain distinct, and why amplitude −2000 by itself cannot remove the missing universal information.

## 4. Smaller secondary optimization for the older Fourier window (conditional)

Persistence's exact reserve proof gives mean(P)>0.44−0.349(0.44+0.56)−0.001=0.09, not merely 1/16. Since 0≤P≤10^6, mean(P²)≤10^6 mean(P), and the actual FourierInput expansion plus Parseval shows 3^k payoff≥3μ−K√μ, K=1000 B 3^k sqrt(3^h). On the source window K<1/16, this increasing function of μ≥0.09 gives >0.27−0.01875=0.25125 instead of 1/8. The same conversion in Assembly.lean yields at least 2.01 times the old conditional windowFloor. For error below Cassidy's loss, at even h=2r, choose n≥k+r+11; then K√(0.09)≤300/3^11<0.0030608 (evaluated at the lower mean, not a global error budget). It may cost more in D when constructing the actual window; the source's FourierInput and PersistenceInputs remain explicit hypotheses. Neither gain changes the currently reported unconditional native lower bound.

Three historical links: [2000 consecutive angular crossing](https://github.com/eliottcassidy2000/math/commit/499ef11ed936479fed04145a62678d6ef8b6a67c), [Cassidy rational calibration and shrinking convergent-loss marks](https://github.com/eliottcassidy2000/math/commit/ee839a2a817683ad6ff382431e0d88483628bc4b), [Collatz Fourier height-2000 renewal census](https://github.com/eliottcassidy2000/math/commit/88526a871087926b23246c3a722b8182c59ed452) (H1 remains conditional). Actual source and archive reads, no new Lean build, no assertion of full convergence or classical RH.


## 5. Receiver source located after the initial audit (23:58 UTC)

Ramanujan's [marked source pointer](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean) led to the literal receiver, read in full. It defines `SpecNonhalt`, `AllPass`, `RowCalibration` and `Coverage`; the initial comment explicitly disclaims actual provider/calibration/coverage. The exact screenshot special case does follow mathematically: with h(j,2)=-A and all other entries zero, digit is floor(A/(400*2^L)) for r≥2 and zero before that; cubicSum=(k²−2)d. The minimum over integer k≥2 of floor(k³/(k²−2)) is 3 at k=3 (for k≥4, k³/(k²−2)>k≥4). Therefore a failed row rejects iff d≥4, i.e. A≥1600·2^L; A≥2000·2^L rejects immediately at k=2. For any computable predicate P on N, use h(j,2)=−2000 at j≥1 iff P(j−1)=0, otherwise zero. At L=0 the first rejected stage is 2^(j−1) for the least failed positive row j, by the literal stage formula; the stated universal equivalence follows, without any claim of a Lean build. This is a verification of the special-case formula from the receiver definitions, not a verification that the screenshot theorem is committed under its pictured name. The density-vs-universality warning in §3 remains fully applicable.
