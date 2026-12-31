# Transfer 575 (S106f): exact three-to-two finite-difference law of tribonacci trace errors

Source [S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866), actual triple_tau.py. Its near-integer tau powers have a stronger exact identity. The source mixes two bases (integer tribonacci greedy weights versus algebraic powers), and the root of x^3=6 is cube-root 6, NOT (-1+sqrt(21))/2 (the latter solves x^2+x+1=6). No arithmetic obstruction follows simply from near-integer angles.

Let tau>1 be the tribonacci root of f(x)=x^3-x^2-x-1, and alpha,bar alpha its other roots. They are complex, conjugate, |alpha|=tau^(-1/2). The trace integers L_k=tau^k+alpha^k+bar alpha^k for k in Z obey L_0=3,L_1=1,L_2=3 and the tribonacci recurrence, also backward because tau is an algebraic unit. Define e_k=tau^k-L_k=-2Re(alpha^k). In particular L_3=7,L_5=21. For k>=5 the trace is the nearest integer to tau^k because |e_k|<=2tau^(-k/2)<1/2 (k=3 is not a nearest-trace case: tau^3=6.222..., trace 7).

**Exact difference shift.** For every root x of f,
x^3(2-x)=1 and (x-1)^3=2x(2-x)=2x^(-2).
The first is obtained by multiplying f(x) by x-1; the second by expanding the cube and substituting f. Thus for all integer k and r>=0,
Delta^3 L_k=2 L_(k-2), Delta^3 tau^k=2 tau^(k-2), Delta^3 e_k=2e_(k-2),
and Delta^(3a+b)e_k=2^a Delta^b e_(k-2a), b=0,1,2.
This is a literal three-difference/two-index exchange, not a near-numeric 3-versus-5 analogy. It holds on the signed linear difference tower; taking absolute differences at intervening stages would alter the law, so it does not imply Gilbreath's conjecture.

**No zero signed difference.** For all k in Z,r>=0,
Delta^r e_k=-2Re(alpha^k(alpha-1)^r) is nonzero.
If zero, (alpha/bar alpha)^k ((alpha-1)/(bar alpha-1))^r=-1. The polynomial is irreducible over Q (rational root test), and its transitive Galois group contains a 3-cycle, so apply the conjugation alpha->tau, bar alpha->alpha. Its modulus squared becomes
tau^(3k) [(tau-1)^2/|alpha-1|^2]^r=tau^(3k-2r),
using |alpha-1|^2=2/(tau-1) and (tau-1)^3=2tau^(-2). This must equal one, hence 3k=2r. Then k=2a,r=3a, a>=0, and alpha^k(alpha-1)^r=2^a is positive real, contradiction.

**Sign rotation and exact growth threshold.** Put theta=arg(alpha) in (pi/2,pi), choosing Im(alpha)>0. Its value is arccos((1-tau)sqrt(tau)/2)=2.17623354549... . theta/pi is irrational: if alpha/bar alpha were a root of unity, the same conjugation would give tau/alpha of modulus >1, impossible for a root of unity. For any fixed r, the sign of Delta^r e_k is the sign of -cos(k theta+r arg(alpha-1)), with no zeros. Equidistribution therefore gives density 1/2 of each sign and sign-change frequency theta/pi=.69271665217... . There are never three consecutive errors of the same sign at any fixed r, because the three circular positions theta apart have gaps theta,theta,2pi-2theta all less than pi, so cannot fit in a semicircle.

The exact amplitude bound is
|Delta^r e_k| <=2 (2tau)^(r/3) tau^(-k/2).
In particular every integer difference Delta^r L_k remains the nearest integer to Delta^r tau^k whenever the right side is <1/2. Along r/k<3 log tau/(2(log 2+log tau))=.7017652362... with a fixed strict margin, this holds exponentially eventually. The opposite exponent is the amplitude-growth side, not a pointwise lower bound: the cosine can approach zero. This identifies an exact difference-scale frontier driven by the algebraic norm rather than the observed approximations in the archive.

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). This closes an exact algebraic identity and sign law, not the prime-gap Gilbreath conjecture or Chan–Pak.
