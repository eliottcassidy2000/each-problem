# Fixed equal-norm prime-owner banks are automatically admissible

January 1, 2027. Extends Euler's actual fixed-bank singular series (Slack 1798818648.766889) and separates it from the previous product-norm averaged sign-cube law 239983f3e63ec2fcde3370be73a8a39fe1108eee.

Let beta_j=C_j+D_j sqrt(-2), j=1..r be primitive integral pairs of common odd norm Q, pairwise distinct projective rational directions. Put gamma=g+h sqrt(-2), owner form p_j=C_j h+D_j g. The real mark a_j=C_j g-2D_j h. Restricting gamma to any fixed open cone where the forms are positive, distinct and lie in the physical residual sector is a separate archimedean condition.

## All-prime admissibility, without small-prime CRT construction

At odd prime ell, put m=ell-chi(-2). Every forbidden owner line p_j=0 is a projective slope, since beta_j primitive. If ell does not divide Q, there are exactly m vectors of norm Q in F_ell[sqrt(-2)], and any projective direction among them appears exactly twice (±). Thus there are at most m/2 distinct coefficient slopes, hence at most m/2 distinct owner-zero lines. If ell divides Q, every beta_j remains nonzero and isotropic, possible only at a split prime; then at most two slopes occur. The owner-zero lines have the same cardinality d_ell as the coefficient slopes because the pairing is nonsingular. The surviving proportion of (g,h) mod ell is exactly

    s_ell=(ell-1)(ell+1-d_ell)/ell².

For ell odd the two bounds on d_ell imply s_ell>=4/9 (indeed at a unit norm s_ell>=(ell²-1)/(2ell²), and at a zero norm s_ell>=(ell-1)²/ell²). At 2 all coefficient pairs have the same parity type: C_j odd and D_j parity determined by Q mod8. Hence d_2=1, s_2=1/2. This proves that EVERY primitive equal-odd-norm bank is locally admissible, with no separate CRT congruence conditions at the small primes. The fixed-complexity prime theorem still requires pairwise nonproportional forms and its archimedean hypotheses. For N≡3 mod8 choose g,h odd if Q≡1 mod8, or g odd,h even if Q≡3 mod8.

## Uniform lower bound on the fixed-bank singular series

The ordinary local factors (before imposing a separate parity coset normalization) are beta_ell=s_ell/(1-1/ell)^r. The product converges for each fixed bank because outside the finitely many primes dividing pair determinants d_ell=r and beta_ell=1+O_r(ell^-2).

As r→infinity, uniformly over all such banks,
    log product beta_ell >= r(log log r + gamma_E) - o(r).
Equivalently the singular series is at least [e^(gamma_E) log r]^r exp(-o(r)). This is an asymptotic lower bound on the *constant*, not a uniform-in-r prime count.

Proof: at primes ell<=2r use s_ell>=4/9 including 2. Their product contributes at least
    r log prod_(ell<=2r)(1-1/ell)^(-1) + pi(2r) log(4/9).
By Mertens' prime product theorem and the elementary prime-count upper bound this is r(log log r + gamma_E)+o(r). For ell>2r, d_ell<=r and
    beta_ell >= (1-(r-1)/ell)/(1-1/ell)^(r-1).
Its logarithm is >=-O(r²/ell²) by Taylor bounds uniform on [0,1/2]. Summing over primes gives O(r/log r) by the same prime-count upper bound and dyadic grouping. This proves the claim. Constants in these elementary estimates are independent of the coefficient heights.

## Conditional norm: the obstruction returns

The above unconditional admissibility does not ensure every norm target admits a local unit point. Suppose ell∤Q and prescribe N=Q Norm gamma=n≠0. The conic has m points. Let L be the d_ell distinct owner-zero lines in the gamma-plane. Each intersects the target conic in exactly two points if chi(n)=1 and none if chi(n)=-1: along a forbidden line beta_j gamma is real, with square norm. Consequently exact owner-unit probability at fixed target is
    1 - d_ell (1+chi(n))/m.
In particular if d_ell=m/2 and n is square the entire fiber is dead, despite unconditional admissibility.

For both owner and real-root units, the root-zero lines are wL, w=sqrt(-2), projectively an involution. Let o=|L intersection wL|. These new lines meet the conic in 1+chi(2n) points since the product is purely imaginary. Distinct lines are disjoint on n≠0. Thus the exact surviving fraction is
    1 - [d_ell(2+chi(n)+chi(2n)) - o(1+chi(n))]/m.
If chi(2)=-1 then o=0 (the two norm-square classes differ). If chi(2)=1 then overlap o must be retained; it is exactly the intersection of the original slope set and its order-two translate. For specified unit target lifts modulo ell^k the counts multiply by ell^(k-1), since the norm conic is smooth and the conditions concern residue units only.

At ell∤Q, use the ratio parameter beta_j/bar(beta_j) in the cyclic torus of order m. This is a projective bijection of invertible directions, and w multiplies the ratio by -1. Thus d_ell is support size of the actual ratio bank, and o is the number of ratios whose negative also occurs. For a full conjugation-sign bank these are the support cardinality of a cyclic subset-sum and its half-turn overlap, respectively, not the previous averaged coefficient probability. If ell|Q, all lines are at the two isotropic slopes and n must be zero; owner and root zero lines coincide there. No nonzero fixed-target statement is made at that prime.

Archive lenses:
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/cauchy-projective-determinant-moving-chart-compactness.md (actual projective pair determinant energy and moving chart)
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/s58_fermat_pepin_collatz_20261026/README.md (prime-form lines and singular series)
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/ramanujan-witt-even-conic-marks-scroll-relations-and-singular-locus.md (marked conic relations preserve named line data).

This strengthens an actual fixed-chart prime-form admissibility proof, not a universal Euler prime-exit proof or an asymptotic uniform in growing multiplicity.
