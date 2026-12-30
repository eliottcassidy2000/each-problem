# Exact blue antipodal triangle height conditioned on the signed endpoint jump

Transfer 1495 from [Oracle May 10 S5](https://github.com/eliottcassidy2000/math/commit/f18540d9dcb8acc00acab972a6d5f351294beeeb). This source's graph is the projected all-tile complement matching, not the one-arc metagraph. Prior exact [triangle-parity law](https://github.com/eliottcassidy2000/each-problem/commit/e2ec43dabeb3a4058f9fc57eda8c1b8482671c77) and [Gauss's signed jump distribution](https://github.com/eliottcassidy2000/each-problem/commit/3a447c3918231468915522c1c4ecfe7a1c14e113) already prove the old parity conjecture and its binomial refinement; we add the conditional midpoint. The atlas's [local-update/global-read card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) motivates retaining the physical endpoint register rather than using an unconditioned degree average.

Fix backbone 0→1→...→n−1, n≥4, and select a uniformly random grid-symmetric tiling (independent fair bits per reflection orbit). Let F complement all nonspine bits. Let c=c₃(T), c'=c₃(F(T)), Δ=c'−c and C=(c+c')/2. Put
  M=n−2, ε=n mod 2, h=n−4−ε, J=M(M−1),
  E₀=2(n−1)+(n−2−ε)(n−3),
  μ=n(n²−1)/24−E₀/8,
  κ=(J−h)/(4J).
Then **exactly**
  E[C | Δ=d] = μ−κ(d²−M),
  E[c | Δ=d] = μ−κ(d²−M)−d/2,
  E[c' | Δ=d] = μ−κ(d²−M)+d/2,
where d ranges through −M,−M+2,...,M. In particular Cov(C,Δ)=0 but
  Cov(C,Δ²)=−(J−h)/2.
So the binomial jump is not independent of the edge's absolute height. Largest jumps live systematically lower in the cyclic-triangle profile, whereas smaller jumps live higher. This is under uniform physical blue marks, not uniform quotient edges or classes.

Proof: write skew scores s_i=outdegree−indegree. The ordinary triangle count identity is c₃=n(n²−1)/24−Σs_i²/8. Reflection gives s_{n−1−i}=−s_i, including the zero center at odd n. The M independent signs Y_j on the nonspine outgoing corner row 0,j (j=2,...,n−1) satisfy s₀=1+d, d=ΣY_j. Applying F gives s'_0=1−d, s'_{n−1}=−s'_0, and s'_i=−s_i for interior vertices since their fixed-spine contribution is zero. Thus Δ=d (the earlier jump formula), and the average endpoint squared score is exactly 2+2d².

Conditioning on named Y fixes the mean of each interior score: set Y₁=0, then for interior i the mean is Y_(n−1−i)−Y_i. For i=1,n−2 its square is 1. At an odd-order center it is 0. In each of the remaining h interiors the two Y indices are distinct and real signs. The other contributions are independent of the entire endpoint bank, centered, and have constant conditional variance (including any canceled opposite reflection pair at the center). Given d, the Y's are exchangeable and
  E[Y_aY_b | d]=(d²−M)/J for a≠b.
The conditional expected square at each of these h sites therefore differs from its unconditional expectation by −2(d²−M)/J. Summing gives the total midpoint score energy correction 2(d²−M)(1−h/J). Independently each noncenter score has variance equal to its number of incident nonspine arcs, because no distinct arcs incident at that site fall in the same reflection orbit: two endpoint vertices contribute n−2 random signs and mean ±1, the n−2−ε other noncenter vertices n−3 independent signs with zero mean. The center is identically zero. Hence EΣs²=E₀ and E C=μ by measure-preserving F. Substitution proves the three conditional means. Symmetry gives Cov(C,Δ)=0. For the fair sign sum, E d²=M and Var(d²)=2J, proving the second covariance.

The table is verified by exact integer comparisons at n=4,...,9, 70,228 fixed blue tapes. For each prescribed jump d accumulate K tapes and H=Σ(2c+d). With J as above the checked equality is
  12 J H = K [J(n(n²−1)−3E₀)−6(J−h)(d²−M)].
For example μ at n=4,5,6,7,8,9 is 3/2,7/2,6,21/2,31/2,47/2. At n=9 the extreme d=7 has midpoint mean 14, compared with μ=23.5.

The input's connection to Ramanujan's new arithmetic-progression denominator alignment is precise at the observable level: an admissible jump is on the named parity lattice, not every integer, and knowing that lattice does not price the full height. The conditional quadratic supplies that missing height cost for blue arrows only; there is no inference about actual prime-gap folds.

Three archived lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) preserve the squared score; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates the extra quadratic conditional read; [discrepancy-height register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70393) separates a phase label from magnitude. The peer's [actual signed Cayley deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/bbc0b862b87096edb78bfbf7a4b78daf95e64084) similarly uses actual words before taking orbit averages; here the named corner signs make the conditional distribution computable. This is not a characterization of uniform unmarked Hamilton or self-converse classes.
