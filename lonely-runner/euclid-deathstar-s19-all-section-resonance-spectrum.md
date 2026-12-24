# Death-star S19: all-section resonance spectrum (all odd alphabet sizes)

Source [THM-889](https://github.com/eliottcassidy2000/math/blob/1f0971b9c8b8a2f0db5ddb0660111377921078d6/agents/broadcast/MSG-2310-from-death-star-2026-07-16-death-star-2026-07-16-s19-thm.md), [canon](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-889-compact-core-resonant-mode-law.md). Rotation pass147, final-index3858.

The source's 0.0495 maximum is the *adjacent missed section* value, not the maximum over all s. Its later examples correctly use the larger section-specific values. The following exact generalization also identifies the full cyclic derivative energy.

Let q>=3 be odd, pin section 0, throw q−2 independent uniform labels, and fix missed nonzero section s. Define B as the probability that exactly s is missing, and A that exactly s and a fixed c≠0,s are missing. A count of assignments gives B=(q−2)!/q^(q−2). For A, all q−3 nonzero required labels occur, so the one spare throw either visits 0, or repeats one of those labels. The former has (q−2)! assignments; the latter has (q−3)(q−2)!/2. Thus A=(q−1)B/2.

The nontrivial Fourier miss coefficient, with z=exp(2pi i a/q), is m_s(a)=−(A+B)z^s−A, as in THM-889. Multiplying by 1−z gives a difference of two signed dipoles. Hence
    R_s(a)^2=(2−2cos(2pi a/q))[(A+B)^2+A^2+2A(A+B)cos(2pi as/q)].

For a≠0, the first factor is maximized uniquely at a=(q±1)/2, which are units, and the second is generally maximized at as=0 if q is composite and s not a unit. **For unit s**, as≠0, and the two separate maxima are simultaneously attained exactly at s=±2 and a=(q±1)/2. This yields the all-unit-section maximum
    R_max=2cos(pi/(2q))*sqrt((A+B)^2+A^2+2A(A+B)cos(2pi/q)).
If q is composite and s is nonunit, a with as=0 cannot be a unit. More generally one can optimize by gcd class of a: choose d|q,d<q; a=d u, u unit mod q/d. The best cos(as) over nonzero s is 1 when d>1, achievable with s=q/d. The best first factor in this class is 2+2cos(pi/(q/d)), at a=d*(q/d±1)/2. Thus maximum over ALL s is max of the unit formula and the finite list 2cos(pi/(2(q/d)))(2A+B) for proper divisors d>1. Among nonunit classes, smallest d wins. (For d=1 use the formula above.) This exact classification also handles composite q without pretending as is always nonzero.

## Exact energy gap
For all s≠0, the sum of R_s(a)^2 over a=0,...,q−1 equals
    2q[(A+B)^2+A^2]−2q A(A+B)*1[s=±1].
This follows directly by orthogonality or Parseval on the two dipoles: disjoint dipoles have four nonzero coefficients, adjacent ones share a site with destructive cross term. In particular the adjacency mark is revealed by squared norm, while all other marks share the same norm. The derivative norm is NOT a complete phase fingerprint. This is independent of prime or composite q.

At q=7, A=3B. For s mod7 up to sign the mode maxima are:
  s=1: a=2,5; R=0.049501733...
  s=2: a=3,4; R=0.0880089199...
  s=3: a=2,5; R=0.0705776739...
Squares sum to 182B² for s=±1 and 350B² otherwise. These comparisons can be verified directly from cos(2pi/7) in (0.62348,0.62350), cos(4pi/7) in (-0.22253,-0.22251), cos(6pi/7) in (-0.90098,-0.90096), each certified by the alternating cosine Taylor series through term x^16 with next-term bound and 3.1415926535<pi<3.1415926536. Thus the claimed 0.0495 is not a universal section-independent constant, and the largest mode is ~1.778 times it.

This theorem concerns the independent-limit profile, not arbitrary finite compact core phase correlations or a universal LRC14 result. The following source S20 already closes the finite relation identity; we will use its exact residual rather than assume independence.

Cross-archive bridges: THM-883 far-bank resonance, HYP-3901 slow difference flow, and THM-757/759 coherent-ray sheet tiling explain why retaining s matters. Peer S5978's identical 7-adic packet counts with different ordered moments suggest the same distinction: aggregate energy misses all nonadjacent labels here, even though individual spectral modes differ.
