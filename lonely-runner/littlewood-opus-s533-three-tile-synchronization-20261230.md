# Transfer 1772 (Opus S533): exact three-tile synchronization and failure of apex sufficiency

Source [S533](https://github.com/eliottcassidy2000/math/commit/d7d26636047dc717ceb51455abd1e1dfcf8da381) defines for n=6, five ordered speeds, two half-turn tiles with differences D=v4−v2 and E=v5−v3, plus observer apex c=1[||v1 t||≥1/6]. Its assertion that the apex bit is sufficient is not implied by its own sampled 72–98% figures. Here is an exact state law and a literal same-system same-state counterexample.

## Exact unconditioned synchronization
Let A(t)=sgn(sin(2πDt)) and B(t)=sgn(sin(2πEt)), away from the finite walls. Write d=D/gcd(D,E), e=E/gcd(D,E). They are fair signs and

    E[AB] = 1/(de) if d,e are both odd, and 0 otherwise.
    P(A=B) = (1+E[AB])/2.

Proof: sine half-turn sign has complex Fourier coefficients 2/(π i k) at odd k and zero at even k and at zero. The common resonances are multiples of (e,−d). Multiplication cancels the imaginary sign and sums to 4/(π²de) times the sum over odd nonzero j of 1/j² = π²/4. If either cofactor is even, every term vanishes. Thus unlike the cosine half-circle safety correlation there is no chi4 sign: opposite parity is the only zero-covariance channel. Exact synchronization A=B a.e. iff D=E (d=e=1); this explains the initial-segment observation merely through equal speed differences, not an additional loneliness property. The four joint sign probabilities are (1+EAB)/4 for each equal-sign pair and (1−EAB)/4 for each unequal pair.

## Conditional apex symmetry and complete special case
Write c=1 when the slowest runner is safe and zero otherwise. Time reversal t↦1−t swaps A,B to −A,−B and preserves c. Thus each conditional 2×2 sign table is symmetric under simultaneous complement, regardless of speed set and threshold.

If D,E have distinct dyadic valuations both strictly below that of v1, then conditional on either apex state the two sign bits are independent and fair. To see this, shift t by 2^(−h−1) where h is the smaller valuation of D,E. The lower-level sign flips, the other sign and apex read stay fixed. Thus that sign is fair conditional on the other sign and c. The same shift at the higher of the two difference valuations flips its sign and fixes c (it need not fix the lower sign), proving its fair marginal given c. Combining yields a uniform conditional four-state table. If the two differences share the lower valuation, this only proves joint complement symmetry, not independent channels. These are exact statements on the named joint register, not an unrestricted LRC criterion.

## Explicit same-system counterexample
For the ordered primitive speeds (1,2,3,4,6), D=2, E=3. At t=1/5, fractions of the five speeds are (1/5,2/5,3/5,4/5,1/5); every runner is safe at 1/6. The tile state in source bits (a,b,c) is (1,0,1), with phase differences 2/5 and 3/5.

At t=7/40, fractions are (7/40,14/40,21/40,28/40,2/40). Speed6 is unsafe, but the tile state is still (1,0,1) since difference phases 14/40 and21/40 are on the same sides of the half-turn as before, and the slowest runner is safe. All stated inequalities against thresholds are strict; both cases persist in open intervals. Thus the SAME actual speed system gives opposite lonely status at exactly the same full three-channel state. In the initial segment (1,2,3,4,5), apex-safe open cells generally are not lonely, since the full safe measure is zero and only isolated regular phases survive.

The apex bit is necessary because of its definition, but not sufficient, even when the two other channel bits are retained. Conditional empirical frequencies aggregate distinct physical configurations and do not provide a proof of source reachability.

Three archive lenses: [S533 joint state](https://github.com/eliottcassidy2000/math/commit/d7d26636047dc717ceb51455abd1e1dfcf8da381), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), and [pair-only closure](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The previous [S532 context menu](https://github.com/eliottcassidy2000/each-problem/commit/a4919b6ccb50a202dc30dacab32cb474a85260e9) gives the analogous finite-tournament distinction: disjoint labels alone do not specify the joint geometry. Here we can compute the exact synchronization law yet still need a further named physical mark.
