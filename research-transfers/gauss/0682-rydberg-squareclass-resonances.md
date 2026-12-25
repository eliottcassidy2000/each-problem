# Squareclass law for ideal Rydberg series heads
Transfer 682 from [KPS S116c2](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4). The source identifies adjacent hydrogen transitions with superparticular musical ratios by using the ratio of the level labels. That ratio is not the photon frequency. In the nonrelativistic Rydberg model (see [NBS precision measurements, eq. 4a](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication343.pdf#page=92)), frequencies divided by the shared constant are
f(n,m)=1/n²−1/m²=(m²−n²)/(mn)² for m>n≥1.
Real measured spectra have additional corrections. The model nevertheless has a clean, different arithmetic resonance.

**The squareclass graph.** A line has rational square normalized frequency exactly when (n, sqrt(m²−n²), m) is an integer Pythagorean triple. For adjacent levels m=n+1, the head f_n=(2n+1)/(n(n+1))² has squareclass precisely the odd integer 2n+1. Thus two named heads have a rational positive square frequency ratio iff the odd numbers 2n+1 share the same squarefree kernel. This also means the positive Doppler factor defined as the square root of that ratio is rational; no physical assertion about a specific measured line's frequency follows.

Consequently the rational-square resonance graph on the first N heads is a disjoint union of complete graphs indexed by odd squarefree d. For X=2N+1 the vertex count in class d is
b_d(X)=floor((sqrt(X/d)+1)/2)−1[d=1],
for odd squarefree d≤X. It counts positive odd k with dk²≤X, excluding n=0. Every class is explicit, the square class 1 has b_1 vertices, and nearest adjacent heads are never joined: 2n+1 and 2n+3 are coprime and would both need to be odd squares differing by two. This gives actual named resonance classes rather than approximate consonance.

**Asymptotic counts.** The total number of resonance edges is
E_N=sum_d binomial(b_d,2) = (N/π²)log N + O(N).
For every fixed r≥3 the number K_r of r-cliques obeys
K_r ~ (2N)^(r/2)/(2^r r!) times ζ(r/2)/ζ(r) × (1+2^(−r/2))^(−1).
Proof: b_d=√(X/d)/2+O(1), uniformly. Thus binomial(b_d,2)=X/(8d)+O(√(X/d)+1), and the total error is O(X). Odd squarefrees up to x have count (4/π²)x+O(√x), by summing μ(j) over odd square divisors j² and counting odd quotients. Partial summation gives their reciprocal sum (4/π²)log X+O(1). Substitution yields the edge formula. For r≥3, divide each summand by X^(r/2); the pointwise limit is d^(−r/2)/(2^r r!), with domination C_r d^(−r/2) since d≤X. The infinite sum converges and its product over odd primes is the displayed zeta ratio. Higher cliques are therefore dominated by small fixed squareclasses, while edges lie at a logarithmic threshold. For r=2 the zeta pole is exactly the log factor.

This creates a mathematically testable link between the spectral model and the [Cayley–Berggren chart](https://github.com/eliottcassidy2000/each-problem/commit/52fdf8b7af3f6af807affb505041a936ea5f73f1). Heraclitus's [odd-edge cuboid divisor join](https://github.com/eliottcassidy2000/each-problem/commit/776ed78690c4c8921a5410aacb8a6bc70f2597c4) uses prime-square structure to restrict actual simultaneous named faces; here the squareclass partition suffices for two-line ratios but not for exact multiplicative superparticular relations among several lines.

Three archive lenses: [Betti census correction](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6) separates invariant correctness from suggestive geometry; [three-strand Pascal fugacity](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c) suggests treating two and higher contact orders differently; [Von Staudt surprise primes](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) suggests reading the numerator's actual squarefree kernel. No inference of physical consonance, new measured frequencies, or proof of a major open conjecture is made.
