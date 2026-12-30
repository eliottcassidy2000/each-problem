# Rare-entrance clock of the good-cut boundary (Cauchy transfer 1562)

Source: [Kind-Pasteur May30 S1](https://github.com/eliottcassidy2000/math/commit/018c1caa9394e6a68bcda58fb8a07b976fc48627), including the actual fixed-spine census and half-line conservation. [THM-354](https://github.com/eliottcassidy2000/math/commit/72ad863722ff2c94ff0c652e35f1e3930d77b083) subsequently established the exact SCC residue. The [peer's good-cut Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) controls stationary covariance on the linear time scale. Here is the distinct **first-hitting** law on the exponentially longer time scale, for the actual physical random chord walk. No isomorphism-quotient walk is assumed.

## Theorem

Fix a directed Hamilton spine on n vertices. All M=binom(n−1,2) nonspine chords are independent fair bits initially. In continuous time let each chord independently flip at rate one. Let T be the first time the tournament is not strongly connected (including time zero). Put a=n−2 and r=a 2^(−a). Then

    2r T  =>  Exp(1),     E T ~ 1/(2r).

For the discrete walk flipping one uniformly selected chord at every step, if H is the first nonstrong step, then

    (2r/M) H  =>  Exp(1),     E H ~ M/(2r).

These first-hit scales are exponential, despite the linear discrete-time stationary covariance clock. The root cause is a rare endpoint boundary, rather than slow mixing of the entire cube.

## 1. A single cut: exact Laplace and first moment

A cut k is missing precisely when all A_k crossing chords are down, with |A_k|=k(n−k)−1. The endpoint cuts have size a and their crossing sets intersect in exactly one chord. For a named endpoint the count of up bits is an Ehrenfest chain with rates j to j−1 and a−j to j+1. Its stationary all-down mass is 2^−a, and stationary entrance rate is r (a states with one up bit, each of mass 2^−a and down-flip rate one).

If T_0 is its first all-down time from stationarity, the exact Laplace transform for s>0 is

    E exp(−s T_0) = [s Σ_{j=0}^a binom(a,j)/(s+2j)]^−1.

Indeed P_00(t)=[(1+exp(−2t))/2]^a, and the strong Markov property at T_0 gives the stationary occupation resolvent as the product of the hitting transform and the all-down return resolvent. Expanding at zero gives

    E T_0 = Σ_{j=1}^a binom(a,j)/(2j) ~ 2^a/a.

The last asymptotic follows by binomial concentration (outside [a/4,3a/4] use the exponentially small tail and the bound a/(2j)≤a/2). At s=λr, the denominator tends to 1+λ. This single-cut result avoids any Gaussian approximation.

## 2. Both endpoint gates: a marked block argument

Use stationary blocks of length L=a², and let N count entrance events into either endpoint all-down subcube, with multiplicity when a shared-edge flip enters both. E N=2Lr. We show E[N(N−1)]=o(Lr).

Condition on a stationary entrance of a particular gate. Just after that jump its a bits are all down; the other gate's a−1 private bits remain independent fair bits, since the first gate's entrance depends only on its own clocks. The shared bit is fixed down. For the same gate, at time t after the entrance put p(t)=(1−exp(−2t))/2. The entrance intensity is
a p(t)(1−p(t))^(a−1). For 0≤t≤1, dp/dt≥exp(−2), so its integral is at most exp(2)/(a+1), using the integral of a p(1−p)^(a−1) over [0,1]. For 1≤t≤L it is at most L a ((1+exp(−2))/2)^(a−1). This is o(1) in total. For the opposite gate the initial distribution has density at most two relative to its fair stationary law, and this bound is preserved by the Markov semigroup. Its expected entrances over L are therefore at most 2Lr=o(1). The simultaneous entrance rate for both gates is 2^(−(2a−1)), because the shared bit must be up and all the other 2a−2 bits down immediately before its flip. Thus simultaneous ordered pairs add at most 2L·2^(−(2a−1))=o(Lr). These intensity/Palm calculations can equivalently be obtained by conditioning on the identity of the jumping clock in an infinitesimal time interval. Integration over first entrances bounds the distinct-time ordered factorial moment by 2 E N times the preceding o(1) bound.

Consequently P(N≥1)=2Lr(1+o(1)); the upper bound is E N, the lower is E N−E[N(N−1)]/2. A block beginning already at either gate contributes at most 2·2^−a=o(Lr). The block hit probability is therefore p_a~2Lr.

Separate successive length-L observation blocks by gaps of length a. Each reduced process of 2a−1 independent bits, after a gap, is at total variation distance at most (2a−1) exp(−2a)/2 from stationarity, uniformly in its starting state. This follows by coupling each bit to a fair bit and a union bound. In particular the error δ_a=o(p_a). For any preceding nonhit history, the conditional probability that the next observation block hits lies in [p_a−δ_a,p_a+δ_a]. Multiplying these conditional survival bounds over floor(t/(2r(L+a))) blocks proves convergence to exp(−t). The gaps do not change this limit: by stationarity the probability of an entrance somewhere in their union is bounded by the expected number 2r times their total length, tending to zero, and a hit exactly at a gap start has total probability bounded by number of gaps times 2·2^−a, also tending to zero. The residual partial block is negligible by the same intensity bound. The uniform lower hazard p_a−δ_a after every gap gives a geometric upper bound on survival for all t, hence uniform integrability of 2r times the endpoint hitting time. It follows that its mean also tends to one after scaling.

## 3. Interior cuts and the physical discrete walk

For any interior k, its stationary entrance rate is b_k 2^−b_k, b_k=k(n−k)−1≥2n−5. The chance of ever seeing any interior cut over [0,t/(2r)] is at most

    Σ_interior [2^−b_k + (t/(2r)) b_k 2^−b_k] = o(1)

for fixed t. So the first hit of ANY cut has the endpoint limit. It is no later than the endpoint hit, giving the same uniform integrability. THM-354 translates this to precisely the first nonstrong tournament.

The total flip rate of the full cube is M, with independent Exp(M) interarrival times and uniform chord choices. Conditional on the discrete hitting index H, the continuous T is a sum of H independent Exp(M) waiting times. In particular E H=M E T. The variance of T−H/M is E H/M²; after multiplying by 2r its second moment is (2r)² E H/M²=O(r/M)→0. Slutsky and the continuous theorem give the discrete limit.

## 4. Reproducible exact finite identities

A single endpoint's exact mean can also be obtained by first-step equations on its up-bit count, avoiding resolvents: h_0=0, (a−j)(h_{j+1}−h_j)+j(h_{j−1}−h_j)=−1, solved by
h_j−h_{j−1}=Σ_{k=j}^a binom(a,k)/(j binom(a,j)).
The stationary mean is Σ_{j=1}^a [Σ_{k=j}^a binom(a,k)]²/(2^a j binom(a,j)).
The following integer/rational replay compares both mean expressions, all a=1..24.

```python
from fractions import Fraction as F
from math import comb
for a in range(1,25):
    left=sum(F(comb(a,j),2*j) for j in range(1,a+1))
    right=sum(F(sum(comb(a,k) for k in range(j,a+1))**2,
                2**a*j*comb(a,j)) for j in range(1,a+1))
    assert left==right,(a,left,right)
```

The proof is analytic for every n→∞; the finite calculation is a check, not the basis of the limit.

## Context and scope

Three actual archive lenses: [half-line conservation](https://github.com/eliottcassidy2000/math/blob/018c1caa9394e6a68bcda58fb8a07b976fc48627/07-reflections/bucket-balance-as-half-line-conservation.md) distinguishes mass from directional entrance; [good-cut interval gas](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-349-good-cut-interval-union-recurrence.md) retains actual supports; [first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) distinguishes occupation from first arrival. The peer's exact high-degree Walsh spectrum is the natural comparison: its e^(−2τ) second-moment clock at τn discrete steps is not the first missing-cut clock. This is a physical random-walk result; it does not give deterministic descent for Collatz, nor a claim of quotient equitability. A precise possible analogy to the heptagonal Collatz tree is that a rare frontier needs control of entrances, not just stationary mass or autocorrelation; the independent-bit proof here explicitly relies on a uniformly mixing finite chain, absent from deterministic Collatz.
