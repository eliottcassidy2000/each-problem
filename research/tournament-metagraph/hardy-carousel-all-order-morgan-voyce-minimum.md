# A uniform extremal theorem for the Morgan–Voyce spectral product

Transfer 382; [KPS S59c](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) reports the interval Morgan–Voyce/Fibonacci identity and a finite minimum conjecture. There is a simple **all-order proof, for every regular tournament**, not only prime circulants.

**Theorem.** Let T be a regular tournament on odd n=2m+1 and Q_1,…,Q_m the squared magnitudes of one from each conjugate pair of nontrivial adjacency eigenvalues, with multiplicity. Then

    e_j(Q_1,…,Q_m) ≥ binom(m+j,2j)   (0≤j≤m).

The carousel attains equality simultaneously. For m≥2, equality in any j≥2 identifies the carousel up to isomorphism. In particular for every real z>0,

    ∏(1+z Q_i) ≥ Σ_(j=0)^m binom(m+j,2j) z^j,

with equality only at the carousel (n≥5). At z=1 the minimum is F_(2m+1). This is a determinant/spectral product theorem, NOT a Hamilton-path maximum.

**Proof.** Write S=A−A^T, skew adjacency with zero diagonal and ±1 off the diagonal. Its eigenvalues are 0 and pairs ±i√x_i, x_i≥0, counting extra zero pairs if needed. Because T is regular, S annihilates 1 and on the orthogonal complement adjacency A=(S−I)/2. Thus Q_i=(1+x_i)/4. Expanding det(tI−S) by principal minors, e_l(x)=Σ_{|U|=2l} det S[U]. Every such determinant is a square of an integer Pfaffian. Modulo two all off-diagonal entries are one, and the number of perfect matchings of 2l sites is (2l−1)!!, odd. The Pfaffian is therefore odd, so each determinant ≥1. Hence e_l(x)≥C(n,2l).

For the transitive tournament skew matrix S0 with entries +1 above diagonal, every even principal Pfaffian equals 1: expand on the first row, all smaller Pfaffians are 1, and the alternating sum of 2l−1 signs is 1. Switch by diagonal diag((-1)^i), with i=0,…,2m; the resulting arcs point along even positive modular differences mod n. Relabel by multiplying by the inverse of 2 modulo n to obtain the carousel. Switching preserves every principal determinant, so its e_l(x)=C(n,2l). Since

    e_j(Q)=4^(−j) Σ_(l=0)^j C(m−l,j−l)e_l(x),

with all positive coefficients, the claimed coordinatewise minimum follows.

For the numerical identity, put s=√(z/(4+z)). The generating polynomial of these lower bounds is (1+z/4)^m[(1+s)^(2m+1)+(1−s)^(2m+1)]/2. Its two exponential bases in m have product1 and sum2+z; hence its recurrence is B_m=(2+z)B_(m−1)−B_(m−2), B_0=1, B_1=1+z. Pascal's rule checks B_m=Σ C(m+j,2j) z^j. Evaluating at z=1 gives the odd-index Fibonacci recurrence, so B_m(1)=F_(2m+1).

**Rigidity.** Equality for any j≥2 forces equality in e_2(x); hence every four-site skew principal determinant is 1. Switch to make a selected vertex a source. A directed triangle on any other three sites would make the four-site Pfaffian ±3 (its three signed matching terms agree), impossible. The remaining tournament is acyclic, thus transitive, and the whole switched board is transitive. Conversely, undoing switches from a transitive tournament gives the regular board only if the switch sign vector v is in ker S0. Subtract consecutive row equations S0 v=0 to get v_i+v_(i+1)=0. Therefore the switch signs alternate, unique up to overall sign; the regular board is the carousel. This completes the rigidity proof.

Exact finite control: all 847 multiplier-orbit representatives at odd n=5,7,9,11,13,15,17,19,21,25,27 (n23 omitted from this particular replay) satisfy the coefficient inequality by integer Newton recurrence, and only the interval orbit minimizes product. The analytic proof does not depend on this census. Compute sum Q^k by cyclic autocorrelation powers: if C_d counts differences of steps, then Σ_i Q_i^k=(n·(C^{*k})_0−m^(2k))/2. Use integer Newton identities. This supplies a separate reproduction method.

The ordinary majorization route is not required: already at n11 interval smallest Q≈0.271554, while steps {1,6,7,8,9} have smallest Q≈0.250184, and both have equal total Q. Thus interval's largest four-sum is smaller. This numerical comparison is not relied on for the theorem. The Pfaffian positivity is strictly a stronger route for this particular family of symmetric polynomials. It also explains why the interval Fibonacci product cannot serve as a maximization proxy for H: [order19 occupied-support crossover](https://github.com/eliottcassidy2000/each-problem/commit/f1078797be015ba221e1a772a4cc19345d60ddb3) has different target weights. For the prior [Morgan–Voyce/min-matrix identity](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), this gives a second, directly combinatorial extremal proof via principal Pfaffians.
