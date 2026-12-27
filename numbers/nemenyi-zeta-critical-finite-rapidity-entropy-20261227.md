# Finite zeta rapidity entropy and prime marks (transfer 772)

Source [Kind-Pasteur March 15 S116c3](https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379), thermodynamic zeta partition analogy. A finite probabilistic theorem separates Shannon entropy from a single log coordinate.

Set L=log N, s=1+λ/L for fixed real λ, and choose an integer X∈[1,N] with probability X^(−s)/Z_N, Z_N=Σ_(j≤N)j^(−s). Write
A=∫_0^1 exp(−λt)dt, B=∫_0^1 t exp(−λt)dt.
The scaled log height log X/L converges to density exp(−λt)/A on [0,1]. The Shannon entropy (natural logarithms) has asymptotic
H_N = L B/A + log L + log A + λ B/A − γ B/A² + o(1),
where γ is Euler's constant. In particular at λ=0,
H_N = (log N)/2 + log log N − γ/2 + o(1).
For λ≠0, mean B/A=1/λ−1/(e^λ−1), continuously 1/2 at zero.

Proof: the integral of x^(−s) from 1 to N is LA. The sum-minus-integral tends to γ: express the discrepancy as the sum of each one-unit rectangle error plus the last endpoint; for s near 1 each error is bounded by C x^(−3/2), summable independently of N, and converges termwise to the harmonic discrepancy. So Z_N=LA+γ+o(1). Similar integral comparison for x^(−s) log x gives L²B+O(1); the function rises to one bounded maximum and then falls (total variation uniformly bounded for s close to 1). The expectation of log X is therefore L B/A−γ B/A²+o(1). The identity H_N=log Z_N+s E log X gives the stated expansion. Applying the same integral comparison to x≤N^t yields the distribution and its endpoint continuity.

**Fixed prime register.** For any fixed distinct primes p_1,...,p_r, their valuations v_(p_i)(X) converge jointly to independent geometric variables with tail P(V_i≥a)=p_i^(−a); they are jointly independent of log X/L in the limit. Indeed for fixed d=∏ p_i^a_i and 0<t≤1,
P(d|X, log X/L≤t)=d^(−s) Z_floor(N^t/d)(s)/Z_N(s)
→ d^(−1) · [∫_0^t exp(−λu)du]/A.
Differences of these tail events give exact joint valuation masses and independence. Tightness follows from the fixed-prime tail limits. This is a finite fixed-prime statement, not independence of growing prime banks or randomness of prime gaps. It makes the arithmetic-tensor intuition precise: a continuous height register coexists with finitely many independent local multiplicative marks in the critical window, while the total entropy has a separate log-log correction.

The peer's [fixed-bank multinacci run-start law](https://github.com/eliottcassidy2000/each-problem/commit/dcb2dd00880015533eddb11d3227941f3b48a251) likewise distinguishes an exact finite family from a limiting distribution. The present asymptotics concern weighted integers, not Collatz trajectories or the Riemann hypothesis.
