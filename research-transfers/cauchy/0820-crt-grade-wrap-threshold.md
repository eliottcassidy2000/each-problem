# Transfer 820 — CRT grade clocks and the wraparound threshold

Historical source: opus S90dr (eca69d305859831803f2d4f2dcb5e28674658281), 04-computation/fifteen_ramified_s90dr.py. Its odd-part denominator formula is corrected by transfer 815. Each odd prime dividing N does indeed arise from the discriminant of a quadratic field chosen as p*=(−1)^((p−1)/2)p, but choosing those fields supplies no spectral dynamics. A real arithmetic structure is the following joint CRT limit for the exact grade multiplicity law.

Let N=binom(n,2), K the grade of a uniformly chosen physical flip eigenvalue counting multiplicity, and sigma=sqrt(N)/2. Transfer 815 proves that Law(K) is at TV distance O(n2^(−n)) from B~Bin(N,1/2). All assertions below apply to K, since taking any residue is a deterministic map.

## Three residue regimes

For an integer modulus q, define U_q uniform on Z/q.

* q/sigma→0: TV(K mod q,U_q)→0. Quantitatively it is at most O(n2^(−n))+sum_{j=1}^{floor(q/2)} exp(−pi² N j²/(2q²)).
* q/sigma→c∈(0,infinity): the limit is (1/2) integral_0^c |sum_{ell in Z} phi(x+ell c)−1/c| dx, where phi is the standard normal density. It is strictly between zero and one.
* q/sigma→infinity: TV(K mod q,U_q)→1.

Proof: root-of-unity inversion gives the first bound from the modulus |cos(pi j/q)|^N, using cos u≤exp(−u²/2) on [0,pi/2]. In the middle regime the local binomial CLT follows directly from Stirling uniformly on |B−N/2|≤L sigma for each fixed L. Sum these point masses over each residue and use the centered grid of mesh 1/sigma wrapped modulo q/sigma. The contribution of the omitted tails is bounded in l1 by P(|B−N/2|>L sigma)≤1/L². The resulting Riemann sums converge to the wrapped normal integral after L→infinity; equivalently the wrapped density has Fourier coefficients exp(−2pi²j²/c²), so it is nonconstant but positive everywhere. In the last regime take a window ±L sigma with L→infinity and L sigma=o(q). Its residue image has uniform mass o(1) but actual mass 1−o(1). These are all-order arithmetic asymptotics, not assumptions of independent phases.

## Two denominator factors can look uniform separately and completely dependent jointly

Take n=m³ with m odd and tending to infinity. Set q1=m² and q2=m²+m+1. These two odd integers are coprime, and both divide N, hence divide the true eigenvalue denominator D=N/gcd(N,2). The first divides n, and the second divides n−1=(m−1)(m²+m+1); dividing N by powers of two does not remove either. Individually each q_i~n^(2/3)=o(sigma), so both grade residues tend to their uniform laws. But q1 q2~n^(4/3) is much larger than sigma. CRT gives a bijection from the single product residue to the pair. Hence

TV(Law(K mod q1,K mod q2), Law(K mod q1)⊗Law(K mod q2))→1.

The joint distribution becomes maximally unlike its product of marginals despite each marginal becoming uniform. This is an explicit infinite realization with factors of the *actual* denominator, not an arbitrary synthetic pair of moduli. Measuring the numerator of the eigenvalue instead of its grade is equivalent at these odd factors since multiplication by 2 is invertible.

The mutual information of the two residues (natural logs) is

I = log(q1 q2) − (1/2)log(2pi e sigma²)+o(1) = (1/3)log n + log(2/sqrt(pi e))+o(1).

Indeed each marginal approaches uniform in TV with exponentially small error in n^(2/3), by the Fourier bound (plus spectral TV), so its entropy is log q_i+o(1) by the finite-alphabet entropy continuity inequality. With q=q1q2, a centered interval of length q−1 contains all but exp(−Omega(n^(2/3))) of the binomial law by the elementary Chernoff bound. On this interval reduction mod q is injective. Conditional entropy H(B|B mod q)≤h(error)+error log(N+1)=o(1) by conditioning on whether B lies in the interval. Hence H(B mod q)=H(B)+o(1). Stirling and concentration give the standard binomial entropy asymptotic H(B)=1/2 log(2pi e sigma²)+o(1): use the local logarithmic approximation on |B−N/2|≤sigma log N and the variance identity, with exponential tails. The spectral TV error changes any of these entropies by o(1) since the alphabet sizes grow at most polynomially in n. Finally sigma~n/(2sqrt 2), q1q2~n^(4/3), giving the displayed constant.

Archive lenses: CRT apex correction (SESSION-LOG.md lines 44284–44293 at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f), finite Fourier-to-Omega profiles (83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and degree/determinant residue independence locus (THM-1020 at f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b). Compare Hadamard's physical mod-three sieve (Slack 1798220444.546879), whose exact named progression restrictions cannot be silently replaced by uniform modular marginals. No field ramification or conjecture about Collatz follows from this spectral CRT law.
