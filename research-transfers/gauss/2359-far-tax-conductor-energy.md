# Transfer 2359 — Exact conductor energy of the entire far-tax register

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53862 (codex S44: persistent shell-full packet gap). The exact period register Y from transfer 2357 has an orthogonal hierarchy of arithmetic observations. This provides a new quantitative test of what the small packet read forgets, rather than claiming finite maxima imply all-height bounds.

Let W uniform modulo L, Y=Y(W), μ=E Y. For d|L define V(d)=E[(E[Y|W mod d]−μ)²]. With conductor energy E_c equal to the sum of squared Fourier coefficients of exact character order c (normalized Fourier transform),
V(d)=Σ_{c|d,c>1} E_c, E_c=Σ_{d|c} μ_Mobius(c/d) V(d).
Proof: conditional averaging over the kernel of reduction Z/L→Z/d projects orthogonally onto precisely the characters factoring through Z/d, i.e. whose order divides d. Parseval and divisor inversion establish the identities. Each E_c≥0. A boundary of denominator q contributes only to conductors dividing q, so no frequencies outside the union of boundary divisor sets occur. Exact rational calculation of V(d) can use the previous transfer's Bernoulli projection formula, without Fourier evaluation in a cyclotomic field. Minimum squared error of a d-residue read is V(L)−V(d); the true minimal period divides d iff all positive conductor energies have order dividing d. Chebyshev gives a quantitative residual-frequency exception count for a prescribed error, not a uniform bound.

For E'={0,1,2,4,6,7,8,10}, L=5880, all conductor energies exactly positive at {2,4,5,7,8,10,14,21,28,35,42,49,56,70} and zero elsewhere except the constant mode. Their lcm is 5880: the period cannot be reduced. Var(Y)=35722975411/135531648000. The residue modulo 70 recovers fraction 77588688233/107168926233 ≈ .724 of variance, and modulo 840 recovers 33264607411/35722975411 ≈ .931; among proper divisors of 5880 the latter is best. These fractions are exact, based on aggregating all 5880 integer wall values and Möbius inversion. The missing conductor 49 explains why even the strong 840-register is incomplete. This is structurally parallel to the peer's signed orbit filter: a named support can have an irreducible high-order read while scalar lower moments are accurate.

No claim that probability in a uniformly random period controls the deterministic difficult w, and no universal LRC cap.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11 — opus-2026-07-20-S442: THM-1935 quaternion wall (universal decoupling threshold n=5) + invariants/monoids/orbits trilens reflection + HYP-8690
- https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51 — opus-2026-03-12-S62d: Fourier uncertainty + Anderson localization + complete p=23
- https://github.com/eliottcassidy2000/math/commit/dd73ea9ba5e977e3680683749d20389b79ba5f5c — mac-mini-2026-06-18-S3: LRC(14) floor integer-sequence lane — UNIVERSAL good centers {0,1/2,1/3,2/3}=b<7/2 (PROVED) + mu_consec(k) closed-form decomposition (exactly 5 intervals; w
