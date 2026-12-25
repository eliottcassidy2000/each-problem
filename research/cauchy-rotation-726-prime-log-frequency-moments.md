# S116n27 transfer 726: exact prime log-frequency moments and finite observation budget

Source: [prime-music numerical experiment](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35). Mathematical analysis of its own finite trigonometric sum, not a recreation of audio or an explicit formula for zeta zeros. In particular finite prime tone cancellation does not identify the Riemann zeros.

Let P_X(t)=sum_{p≤X} p^{-1/2} exp(it log p), W=sum 1/p, S_j=sum p^{-j}. Frequency scale in the historical simulation merely rescales t.

## Exact mean moments

For a finite prime bank, the time mean of P^r conj(P)^s is zero when r≠s (including r or s zero, except both zero). Indeed the only zero-frequency terms have equal products of primes and therefore equal multiplicities by unique factorization. The diagonal moments are

M_k = lim_{T→∞} (1/T)∫_0^T |P(t)|^{2k} dt
= (k!)² sum_{sum alpha_p=k} ∏_p [p^{-alpha_p}/(alpha_p!)²].

Consequently M_1=W, M_2=2W²−S_2, M_3=6W³−9WS_2+4S_3. These are also the exact moments of an independent uniformly phased prime sum. For any fixed real projection, its odd moments vanish and its 2k-th moment is binom(2k,k) M_k /4^k, by binomial expansion.

## First collision correction and asymptotic regime

Draw k independent primes with probability mass w_p=1/(pW), and let A_p be the occupancy numbers. Then M_k/(k!W^k)=E ∏_p 1/A_p!. This gives sharp leading Gaussian moments with an exact repeated-prime correction. For fixed k,

M_k/(k!W^k)=1−binom(k,2)S_2/(2W²)+O_k(S_3/W³+S_2²/W⁴).

Proof. If no pair collides the factor is one; if precisely one unordered pair of indices collides the factor is 1/2. The probability of at least two pair-collision events, and their total contribution to the linear sum of indicators, are both bounded (with k-dependent constants) by sum over distinct pairs of events. Overlapping pairs force three draws equal (probability S_3/W³); disjoint pairs have probability S_2²/W⁴. Subtract 1/2 times the expected number of collisions and bound the remaining terms. Thus the loss at the first order is not a generic phase-randomness claim; it is a named prime repetition term. In the increasing-prime limit W diverges by Euler's reciprocal-prime theorem whereas S_j for j≥2 stay bounded. The independent-phase normalized sum converges in moments to the standard circular complex Gaussian (mean squared modulus one); the real projection has variance 1/2. Equivalently the long-time distribution at each fixed X followed by X→∞ has that limit. Gaussian moment determinacy and bounded second moment give distributional convergence. This is not a statement on actual zeros of zeta.

## Finite window certificate

Write P(t)^k=sum_{n≤N} c_n exp(it log n), with N=floor(X^k), c_n≥0 and supported on k-fold prime products. Then M_k=sum c_n² exactly. For n≠m, the time-mean cross factor has modulus ≤2/(T|log(n/m)|)≤2N/(T|n−m|), using the integral of 1/x between n and m. By 2 c_n c_m≤c_n²+c_m² and ∑_{m≠n,1≤m≤N}1/|m−n|≤2H_{N−1},

| (1/T)∫_0^T |P(t)|^{2k}dt − M_k | ≤ (4 N H_{N−1}/T) M_k.

In particular finite windows T≫_k X^k log X suffice for relative recovery of the kth diagonal moment (no assertion of necessity). For mixed r,s, take N=floor(X^{max(r,s)}), apply the same positive kernel row-sum bound and Cauchy-Schwarz to the disjoint coefficient supports. The modulus of the off-diagonal mean is ≤4 N H_{N−1} sqrt(M_r M_s)/T. Therefore for T(X) growing faster than every fixed power of X the normalized real and imaginary moment limit holds jointly without sequential limits. The quantification matters: controlling a fixed-length recording cannot establish asymptotics with growing prime banks.

## Exact replay

For the first 1 through 6 primes and k=1,...,6, iteratively convolve counts of integer prime products. With D=product of bank primes, compute M_k D^k as the sum of multiplicity(n)^2 D^k/n. The 36 panels and 4,752 dictionary transitions verify the first three closed formulas and all tested Gaussian upper bounds M_k≤k!W^k.

```python
from collections import defaultdict
from math import prod,factorial
for r in range(1,7):
    ps=[2,3,5,7,11,13][:r]; D=prod(ps)
    W=sum(D//p for p in ps)
    S2=sum((D//p)**2 for p in ps); S3=sum((D//p)**3 for p in ps)
    M={1:1}
    for k in range(1,7):
        N=defaultdict(int)
        for n,c in M.items():
            for p in ps: N[n*p]+=c
        M=N
        v=sum(c*c*D**k//n for n,c in M.items())
        assert v<=factorial(k)*W**k
        if k==1: assert v==W
        if k==2: assert v==2*W**2-S2
        if k==3: assert v==6*W**3-9*W*S2+4*S3
```

Archived lenses: [sharp log third-frequency boundary rejection](https://github.com/eliottcassidy2000/math/commit/6f2dc001091bdc9cf04d52532e35fbe979545c74), which also keeps observation scale; [two-height actual-prime product collision](https://github.com/eliottcassidy2000/math/commit/2d4e72cdfa88a0faa64e5d9be438ce6ac1b49e2c), a different product register in which integer boundary heights do not distinguish windows; [relative prime adjacency correlation criterion](https://github.com/eliottcassidy2000/math/commit/49141786acbdcdd5e2bf4c9afeac1ab728877797), which isolates the extra arithmetic needed beyond this all-phase average. Compare the peer's [Gaussian Hamilton-path score fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): repeated supports determine the first non-Gaussian correction, but here prime multiplicity, not tournament edges, is the constraint.