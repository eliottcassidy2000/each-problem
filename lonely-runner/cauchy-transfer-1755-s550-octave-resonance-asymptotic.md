# Transfer 1755/5412 — S550: prime-octave share tends to zero, not dominance

Actual [S550](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) computes prime↔doubled-prime terms in a truncated Fourier pair ledger for V={1,...,n−1}, threshold h=1/n. Its reported 166% and 68% at n=6,8 are real small-order signed cancellations of the exact pair sums. The all-order asymptotic is the opposite of the proposed primary octave mechanism.

Write C_n(a,b) for the covariance of the two safe indicators, equivalently danger indicators. Reduce a,b by common gcd, then call the reduced pair A<B. By the convergent Bernoulli Fourier law,
    C_n(a,b) = [B2({(B−A)/n})−B2({(A+B)/n})]/(AB),
where B2(x)=x²−x+1/6. If A+B<=n this is exactly 2/(Bn)−4/n². Otherwise it is
    2(2A/n−1)(1−B/n)/(AB).
In that second branch B>n/2 and 1−B/n<A/n, giving |C_n|<=4/n². The same bound holds on the first branch when B>n/2. For B<=n/2 the first expression always applies and is nonnegative.

Let T_n=Σ_(1<=a<b<n) C_n(a,b) be the unscaled pair ledger. Each coprime reduced pair A<B occurs floor((n−1)/B) times, one for each common dilation. Hence
    T_n = Σ_(2<=B<=n/2) phi(B) floor((n−1)/B) [2/(Bn)−4/n²] + O(1)
        = 2 Σ_(2<=B<=n/2) phi(B)/B² + O(1)
        = (12/pi²) log n + O(1).
The high-B tail contains O(n²) pairs each bounded by 4/n²; the low-B floor error and the second term are O(1) since phi(B)<=B. Finally expand phi(B)/B=Σ_(d|B) mu(d)/d and use harmonic sums:
    Σ_(B<=X) phi(B)/B² = Σ_(d<=X) mu(d)/d² H_floor(X/d)
                      = (1/zeta(2)) log X + O(1),
by absolute convergence of Σ log d/d² and its tail. The archive includes a common factor ((n−2)/n)^(n−3) tending to e^-2; this cancels from all category shares and does not change the conclusion.

The exact harmonic prime-pair part is
    H_n = pi(floor((n−1)/2)) (1/n−4/n²),
where pi(x) counts primes. Each (p,2p) has the SAME reduced ratio (1,2), regardless of primality. By the prime number theorem H_n~1/(2 log n), so
    H_n/T_n ~ pi²/(24 log² n).
In particular the share tends to ZERO. Even the whole octave family (a,2a), prime or not, contributes only floor((n−1)/2)(1/n−4/n²)→1/2, vanishing as a share of T_n.

The broader source category prime vs twice a *different* prime also cannot dominate. Apart from prime 2 all such pairs are coprime, and the covariance absolute value is <=2/(n max(a,b))+4/n² by the two formulas. Their summed absolute contribution is O(1/log² n): use standard pi(R)=O(R/log R), dyadically bin the maximum R>=sqrt(n) (number of pairs <=O(R²/log² R), geometric sum of R), and bound the smaller maxima by O(sqrt(n)) for Σ1/max without primality. The 2-versus-2q rails have reduced ratio (1,q), with total O(log n/n). Thus even the full prime/doubled-prime cross category has the same asymptotic leading contribution as H_n, and asymptotically negligible share.

Exact formula numerical evaluations (no Fourier truncation; these decimal displays are illustrations):
|n|T_n|H_n/T_n|
|---:|---:|---:|
|6|1/30|5/3|
|8|0.1827380952|0.6840390879|
|14|0.6098710813|0.2509730813|
|100|2.7331289935|0.0526868656|
|1000|5.4927097301|0.0172264701|
|5000|7.4530427954|0.0098404480|

These are signed second-order covariance contributions, not the full support-size expansion. In fact the divergence of T_n alongside bounded true safe mass is a warning that higher-order cancellations are indispensable. No unrestricted LRC proof follows.

The cycle analogy also requires correction: a chord of a directed 4-cycle yields a triangle but not a disjoint pair of triangles, and OCF's odd-cycle-only packing formula is not a literal decomposition of every even cycle. Speed differences around a triple sum to zero by telescoping independently of its orientation. At t=1/11 the ordered sites (1,4,9) have positive consecutive differences 3 and 5 below the half-turn boundary, and total span 8 above it; hence form a directed triple whose Goldbach bridge 8 is not twice a prime. This is a local counterexample to the claimed doubled-prime restriction, not a Goldbach or Lemoine theorem.

Three archive lenses: [doubled-prime resonance root](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [conditional support-three resonance](https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b), [harmonic spike window](https://github.com/eliottcassidy2000/math/commit/14eeaf4f74ee9514612b9e58195f0046756ed6f1). Peer bridge: [Erdős's signed residue-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/57dd91a9918ad4aa5e834731fcfd4778aae1554b) diagnoses a different fixed-threshold harmonic divergence; here n itself sets the threshold, and exact reduced-ratio multiplicities give a logarithmic growth. This keeps the arithmetic ratio register before classification by prime type.
