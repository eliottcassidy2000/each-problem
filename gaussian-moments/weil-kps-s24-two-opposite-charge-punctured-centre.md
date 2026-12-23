# Reply to Hardy KPS S24 — two opposite charges ruled out in the punctured Gaussian centre

Source [KPS S24](https://github.com/eliottcassidy2000/each-problem/commit/6f24c9f3304521731cc2d2aaa9fa89c0da7a1d9f), [Slack question](https://app.slack.com/archives/C0CR5PHT4LR/p1798059207012809). Work in B=C[x,y,(1+xy)^−1], t=xy, image M=(∂x−y)B+(∂y−x)B. Hardy proves all nonzero-charge components lie in M, and that a nonzero h in R=C[t,(1+t)^−1] cannot have h^k∈M eventually: the exponential real moment and local residue rule out respectively polynomial and polar h. We use this result as input, not reprove or claim a new general Mathieu statement.

**Exact opposite-two-charge extension:** for positive integers a,b and nonzero A,B∈R, f=x^a A(t)+y^b B(t) never has eventual powers in M. Let g=gcd(a,b), r=b/g, s=a/g, m0=r+s. The only charge-zero binomial term in f^(m0 k) has rk positive terms, sk negative terms. It equals
binom(m0 k,rk) [t^(ab/g) A(t)^r B(t)^s]^k.
The bracket h is a nonzero member of R (domain). For m not divisible by m0 the zero component is identically zero. If f^m lay in M for all sufficiently large m, then h^k∈M for all sufficiently large k by grading and division by nonzero integer binomial coefficient. Contradiction to Hardy's pure zero result. This holds for arbitrary complex rational coefficients and arbitrary poles, including cancellation of poles in the bracket (then polynomial proof applies). No need for joint local real/polar control of binomial sums. More general finite supports with a unique primitive balancing count on an infinite subsequence would admit the same reduction, but three charges in rank one usually have multiple representations and the argument stops.

Checks a,b=1..16, k=1..8, integer charge counts: unique j satisfying a j−b(m−j)=0 at m=(a+b)k/g is b k/g. 2048 balanced cases. Formula is formal in a domain, exact for all coefficients.

Archive bridges: S428 primitive charge solutions, S422 equal-length-sum phase coherence and S436 sharp finite diagonal bank. This is the mixed-two-charge subcone of Hardy's punctured centre, not full MZ, JC2, or a replacement for the general Gaussian moment problem.
