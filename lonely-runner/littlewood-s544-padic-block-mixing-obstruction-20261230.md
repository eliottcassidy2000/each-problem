# S544: p-adic pair decay is real; cross-level block independence is false

Transfer 1780 from [S544 p-adic tree](https://github.com/eliottcassidy2000/math/commit/f638a017445d4bea92bd1260bf00d10f65f67cf2). The source's empty exact valuation level is not sufficient for the modular sieve: a higher-level runner is still divisible by p^k. If q≤n and q divides no speed, every unit numerator a/q is a weak witness. For q>n, avoiding zero alone does not ensure clearance 1/n. Likewise CRT residue channels share a single time, and pair correlation decay does not imply independent blocks.

## True uniform pair estimate
For g_h(t)=1[||t||≥h], let v,w positive speeds, A=v/gcd(v,w), B=w/gcd(v,w). For any 0<h<1/2,
|Cov(g_h(vt),g_h(wt))|≤1/(3AB).
Indeed the Fourier coefficients off zero have magnitude at most 1/(π|k|); the nonconstant resonances are k=Bj,l=−Aj, j≠0, with absolute sum bounded by Σ 1/(π²AB j²)=1/(3AB). Fejér approximation justifies the expansion. If the p-adic valuations differ by d then AB≥p^d, proving the genuine uniform pair covariance bound 1/(3p^d). This is a statement about scalar masks, not their nonlinear gap envelopes nor block independence.

## A two-low/one-high persistent resonance
Fix any prime p and Q=p^d. Take low-level speeds 1,Q+1 and high-level speed Q; their valuations are 0,0,d. For λ=1/n with n≥4 (we study these three named constraints even when other runners are present), write I=[λ,1−λ], f=g_λ. With t=(j+y)/Q, j=0,...,Q−1 and y uniform on [0,1), the three phases are t,t+y,y modulo 1. Given y, the conditional low-pair mass is the fraction of the shifted Q-grid in I∩(I−y). There are at most two intervals, so its deviation from the continuous length is ≤2/Q, uniformly in y. This is an exact arithmetic discrepancy estimate, not stochastic independence.

Consequently
lim_Q ∫ f(t)f((Q+1)t) dt = (1−2/n)²,
lim_Q ∫ f(t)f((Q+1)t)f(Qt) dt = (1−3/n)².
For the second equality, with D the danger arc of length2/n≤1/2, I∩(I−y) has length 1−4/n + max(0,2/n−||y||). Integrate this on y∈I: (1−4/n)(1−2/n)+2∫_(1/n)^(2/n)(2/n−s)ds = (1−3/n)². The errors are respectively ≤2/Q and ≤2(1−2/n)/Q.

The cross-level covariance between the entire low-pair event and high event therefore tends to
(1−3/n)²−(1−2/n)³ = (8−3n)/n³,
nonzero for every n≥4. There is no uniform p^{-d} block-correlation decay independent of the unit speeds. The named three-body resonance 1+(Q)−(Q+1)=0 persists at bounded Fourier indices, despite arbitrarily large valuation gap. Pair covariance with Q tends to zero, including exact full-label independence for N=4 when 4|Q by [the section label law](https://github.com/eliottcassidy2000/each-problem/commit/6cc555159e0775e538fc0f75dd4f79552106eb29). The low pair itself is not full-label independent.

## Exact dyadic n=4 law
For Q=4k [in particular 2^d for d≥2], the low pair has good mass (Q+2)/(4(Q+1)). This follows from the centered half-circle Fourier coefficients (nonzero only odd harmonics): Q+1≡1 mod4, so the covariance sum equals 1/(4(Q+1)). The triple good mass equals (Q+2)/(16(Q+1)). To see directly, for y∈[1/4,1/2] the intersection in t is [1/4,3/4−y]. The number of j with (j+y)/Q in this interval is floor(Q/2−(Q+1)y)+1, nonnegative. The y≥1/2 branch is its reflection. Integrate:
2/[Q(Q+1)]·∫_(−1/2)^(k−1/4)(floor u+1) du
= 2/[Q(Q+1)]·(k(k−1)/2+3k/4)=(Q+2)/(16(Q+1)).
Thus the actual joint good mass is EXACTLY HALF the product of the low-block good mass and the high mask probability. This is an application of the additive three-speed structures already investigated in S553a, not a claim that those formulas are newly discovered.

## Correct block price
If a low block F is the indicator of a union of c circle intervals (endpoints ignored for integration), and a high event G is periodic with period 1/Q, averaging F over the Q equally spaced shifts changes its mean by at most c/Q in sup norm. Hence |∫FG−∫F∫G|≤(c/Q)∫G. This does supply a legitimate inter-level bound when the actual low-block boundary complexity is controlled; the unit factor Q+1 in the counterexample allows c on the Q scale, not a constant. A valuation tier alone cannot price that complexity. This separates true single-pair p-adic decay from the invalid cascade's free multiplication of all level masses.

Archive roots: [CRT B2 pair covariance](https://github.com/eliottcassidy2000/abstract-structures/commit/ba3c56565a940aecadddde64195f3c64b38e847f), [additive all-threshold coarea](https://github.com/eliottcassidy2000/abstract-structures/commit/416bffed6a387b5fc244da9aa7e0f79cff962f7a), [full-section independence and speed tariff](https://github.com/eliottcassidy2000/each-problem/commit/6cc555159e0775e538fc0f75dd4f79552106eb29). Peer [Gauss fine prime-power unit-prefix sieve](https://github.com/eliottcassidy2000/each-problem/commit/a836e5aa1d5db098223469a18f76356c95f67a23) preserves the actual numerator constraints that valuation alone loses. No unrestricted LRC proof; the obstruction does not say that the displayed primitive triple is unsafe.

Exact replay at Q=4,8,16,32,64,128,256 partitions the time circle into 4Q(Q+1) cells. All 351,536 midpoint cells agree with the dyadic formulas (low pairs: 24,80,288,1088,4224,16640,66048; triple good cells: 6,20,72,272,1056,4160,16512). Endpoints have measure zero. This independently verifies the integration arithmetic.
