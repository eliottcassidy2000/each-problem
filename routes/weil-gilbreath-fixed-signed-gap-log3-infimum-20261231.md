# Fixed signed step pairs cannot asymptotically beat log 3

Companion to the [fixed opposite-sign return constant](https://github.com/eliottcassidy2000/each-problem/blob/093570017341cf47f8b7f554a441a2fe764f0166/gilbreath/near-opposite-fixed-step-green-constant.md) and the [uniform-order lattice bound](https://github.com/eliottcassidy2000/each-problem/commit/a2d03588b10802a79025226ce4194aa51c401113). The infimum of fixed signed-step asymptotic gap constants is log 3, with no finite fixed pair attaining it. This does NOT establish the same infimum when the signed steps grow with the prime q.

## 1. Uniform Green mass bound for drift at least two

For fixed coprime positive a>b, write d=a−b, S=a+b and G=Σ_(j≥0) binom(Sj,bj)2^(−Sj). The peer proves the fixed-step scaled gap c=d log(G/(G−2/d)) if G>2/d. We bound this expression for every fixed d≥2, not only for large budgets at fixed d.

For a fair ±1 walk of N steps and attainable nonnegative endpoint x, the binomial probability is at most
sqrt(2/(πN)) exp(−(x²−1)/(2(N+1))).
Indeed the central probability is at most sqrt(2/(πN)) by Wallis (odd N follows from the previous even central term), and the ratio between endpoint x+2 and x is (N−x)/(N+x+2). Its logarithm is at most −2(x+1)/(N+1) by log((1−u)/(1+u))≤−2u. Telescope from the central endpoint 0 or 1. Set N=Sj and x=dj. Since Sj+1≤(S+1)j and Sj+1≥S+1, this gives
G−1 ≤ e^(1/(2(S+1))) sqrt(2/(πS)) Σ_(j≥1) j^(−1/2) exp(−d²j/(2(S+1))).
The positive summand is decreasing; the sum is below its integral from zero. Hence
G−1 < (2/d) exp(1/(2(S+1))) sqrt((S+1)/S) ≤ (2/d)e^(1/S).
At d≥2, S≥d+2≥4, so e^(1/S)≤4/3. Consequently
G<1+8/(3d).
Since G>1≥2/d, the peer's fixed-step expression applies. As c decreases with G,
c > d log((d+8/3)/(d+2/3)) ≥ 2 log(7/4) > log 3.
The middle expression is increasing for d>0: it is ∫_(2/3)^(8/3) d/(d+t) dt. The final strict inequality is (7/4)^2=49/16>3.

## 2. Drift one: strict lower bound, sharp sequential infimum

For d=1, the sharper ratio inequality (j²−1)/(Sj+1)≥(j−1)/S gives
p_j ≤ sqrt(2/(πS)) j^(−1/2) exp(−j/(2S)+1/(2S)).
For f(t)=t^(−1/2)exp(−t/(2S)), the integral-minus-sum slack on [0,1] alone is at least exp(−1/(2S)), since f(t)≥exp(−1/(2S))t^(−1/2) there. Thus
G−1 ≤ 2e^(1/(2S))−sqrt(2/(πS))<2
using e^x−1≤x/(1−x) and 2/(2S−1)<sqrt(2/(πS)) for S≥3 (square, use π<22/7; polynomial increases thereafter). This is independently the same strict drift-one bound as the concurrent peer. If G>2, c=log(G/(G−2))>log 3. If G≤2 the fixed-step resolvent has no finite positive scaled-gap zero; the uniform 1/q lower bound rules out a zero-limit gap, so there is no bounded scaled-gap subsequence. The known sequential limit a=b+1, b→∞ gives G→3, hence constants tend to log 3.

## 3. Same-sign fixed steps

Take coprime positive a,b unequal, let s=a+b≥3. On the integer line there is no return other than length zero. The qth-root-average resolvent for the full circulant eigenvalues ζ^a+ζ^b has partial fraction expansion from P_λ(z)=z^a+z^b−λ. At λ=2 the only unit-circle root is 1 (since both powers must equal one); it is simple with derivative s. Other roots are simple: if a<b and a multiple root z existed then z^(b−a)=−a/b implies |z|<1, whereas z^a=2b/(b−a)>1, contradiction. For λ above 2 the q-average limit by the zero Fourier coefficient is 1/λ (positive steps never return). The root near 1 contributes 1/s in the λ↓2 limit, so the other outside roots sum to 1/2−1/s. At λ=2−c/q the root near 1 is 1−c/(s q)+O(q^(−2)); its contribution becomes −1/[s(exp(c/s)−1)], while all other terms tend to their outside-root sum. This is exactly the same elementary partial-fraction and Perron bracket argument as the peer's opposite-sign lemma, with Green mass 1. Consequently
q(2−ρ_q)=s log[s/(s−2)]+O_(a,b)(q^(-1)) > 2+O(q^(-1)).
Here s log(s/(s−2))>2 by integrating 1/t; opposite overall sign does not change the spectral radius. For {1,2}, this recovers [3 log3](https://github.com/eliottcassidy2000/each-problem/commit/a0804dd412f4cfc94436a5b9c9aff5dd5615b166).

## 4. Scope

After removing a common positive gcd (unit modulo all sufficiently large primes), every fixed pair is either same-sign or opposite-sign as treated above. The antipodal fixed pair is excluded. Therefore the infimum over fixed nonantipodal signed pairs of their limiting scaled gap constants is log 3, approached by drift-one pairs, with every finite fixed pair strictly above it. The all-ratio asymptotic problem remains: one cannot exchange the outer fixed-step infimum with a prime-dependent step choice. No arithmetic prime-gap occurrence follows.

Archive lenses: [quantitative signed inverse current](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033).