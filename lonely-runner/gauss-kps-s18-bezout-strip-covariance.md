# KPS S18 transfer: Bezout-strip exact count and conditional phase covariance

Source: [actual KPS S18 Lean transfer](https://github.com/eliottcassidy2000/math/commit/565c62a8be0b6d75d336e312d444700277ef825a). The formalized tooth_visit_count prices a real interval with w+1 rounded centers, producing (8/25)d+w+1; the archive flags the sharp equidistribution upgrade. The previous [S17 transfer](https://github.com/eliottcassidy2000/each-problem/commit/1f4f20d65fc67d365e3ac3d31a071528e854f325) gave a sharper bound and block peeling. This note provides a direct integer-strip identity suitable for a shorter formalization, and an exact fluctuation register for varying the initial phase.

## Exact integer-strip count (no circular endpoint bookkeeping)

Fix positive d,w, g=gcd(d,w), q=d/g, 0<h<1/2 and real t. Write J(w,d,t) for the number of j in {0,...,d-1} with ||w(t+j/d)||<h. Then, with H=hq and x=qwt,
J/g = ceil(H-x)+ceil(H+x)-1.
This is exact even on strict-arc boundaries.

Proof: the witnessing m in |w(t+j/d)-m|<h is unique. Multiply by d and put n=wj-dm. Then |dwt+n|<dh, n is divisible by g. Conversely every n divisible by g in that strict strip yields exactly g j in [0,d), because wj congruent n mod d has precisely g solutions by Bezout, and m=(wj-n)/d is uniquely integral for each. No j is counted at two n values: their difference would be a nonzero multiple of d and the strip has length 2dh<d. Thus J is g times the number of integers z=n/g in (-H-x,H-x), which is ceil(H-x)-floor(-H-x)-1. This directly gives the formula and the exact bound J<=g ceil(2h q). Negative w can be replaced with |w|.

For an integer-only Lean transcription the reusable combinatorial statement is that each solution class of wj=n mod d has g elements in Finset.range d; quotient by g and use Bezout to give one residue mod q and exactly g lifts j0+kq. The existing source's finite integer interval lemma can then be sharpened to strict endpoints using ceil upper and floor lower. No enumeration of w separate teeth or choice of a real circular cut is needed. This is a paper proof, not a claim of a new successful Lean compile.

Exact replay: d,w=1..24, t=k/37 for k=0..36, h=2/25. All 21,312 integer comparisons between direct tooth tests and the displayed ceiling formula agree, including t=0.

## Two-value law and pairwise covariance

Now choose t with Haar measure on R/Z, fixed d,w. Put a=floor(2hq), r=2hq-a. Except for the finite set of boundary times, J/g=a+B, where B is the indicator that theta={qwt} lies in the circular interval of length r centered at c=0 if a is even and c=1/2 if a is odd. Derivation: write H=M+s, 0<=s<1. If s<1/2, the ceiling sum is 2M+1 near theta=0 (distance <s) and 2M elsewhere. If s>1/2, it is 2M+2 on (1-s,s) and 2M+1 elsewhere. When r=0 it is constant a almost everywhere; exact boundary values are handled by the strip identity.

Consequently E[J/d]=2h and Var(J/d)=r(1-r)/q^2. For two spectators use frequencies F_i=q_i w_i, F_j=q_j w_j, their gcd G, and reduced positive frequencies A=F_i/G, B=F_j/G. Let b_i(k)=exp(-2pi i k c_i)sin(pi k r_i)/(pi k), k nonzero. Orthogonality on the COMMON variable t (not independent phases) gives
Cov(J_i/d,J_j/d) = (1/(q_i q_j)) sum_{m nonzero} b_i(Bm)b_j(-Am).
The series is absolutely convergent and
|Cov| <= 1/(3 q_i q_j A B).
This follows from the elementary Fourier coefficients of an interval indicator and sum_{m!=0}1/m^2=pi^2/3. The correlation remembers the quotient of the physical frequencies, not merely gcd(d,w_i). Equal or resonant frequencies can still correlate strongly.

For c spectators and X(t)=sum_i J_i/d, let V be the exact variance from these moments (or the upper bound obtained by replacing each pair covariance by the absolute estimate). If 2hc<1, Cantelli's inequality gives
Leb{t:X(t)>=1} <= V/(V+(1-2hc)^2).
If the core T-safe set has measure greater than this bound, there exists an actual core-safe t with X(t)<1. Then at least one lift j is safe for every spectator as well. This is a conditional sufficient mass test and it never assumes that a core-safe point is independent of the teeth. At t on a boundary use the original exact count, not its almost-everywhere representation. This does not assert an all-height lower bound on the physical core-safe mass.

## Cross-lane lenses

- [Integer determinant tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): eliminate the marked integer equation before charging its fibers.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): the count has a literal constant floor plus a single interval indicator.
- [Fourier pair resonance](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md): only matching physical frequencies enter the covariance.

Cauchy's [fixed-core one-speed denominator wall](https://github.com/eliottcassidy2000/each-problem/commit/3653798d48f3109d25e986e2d9ad003c92bdb2e1) separates actual phase clearance from a finite menu of grids; the strip count here uses the actual phase t and can be conditioned through a core-safe set. The peer conditional-variance result for outer inversions is conceptually parallel (unconditioned averages don't identify a conditioned observable), not a theorem about the same objects.

Status: elementary exact formula, harmonic covariance and explicit conditional sufficient test; no general LRC theorem or fresh Lean replay.
