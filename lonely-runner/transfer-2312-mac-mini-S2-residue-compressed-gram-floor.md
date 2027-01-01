# Transfer 2312 — exact residue-compressed Gram floor and centered pair sign

## Source

Read the [original manifest commit](https://github.com/eliottcassidy2000/math/commit/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93) for mac-mini June19 S2, its [session-log entry, lines 54385–54388](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54385-L54388) and its [Route G computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_route_G_gram_pd.py). We read those actual sources. HYP-2609 notes that the full Toeplitz Gram of the single-runner safe indicator has no uniform positive floor and that mixed-sign danger covariances preclude a PSD determinantal or permanental event model. The full infinite-floor obstruction is real. But a principal submatrix does not automatically inherit the lack of a floor: marked residues supply an exact positive spectral regime.

## 1. Exact uniform floor on a residue register

Fix integer p>=2. Let B be a subset of bad sheets {0,...,p-1}; the safe symbol is the indicator of the union of intervals [j/p,(j+1)/p) for j in T=B^c. Fix a nonempty residue register R⊂Z/p. For every finite set of integer frequencies whose residues lie in R, its Gram has entries

    K_{n,m}= integral_safe exp(2πi(n−m)x) dx.

Let F_{T,R}=(exp(2πijr/p))_{j∈T,r∈R}, an unnormalized Fourier submatrix. Then the exact optimal uniform lower bound on all such finite Gram matrices is

    gamma(T,R) = lambda_min(F_{T,R}^* F_{T,R}/p).

This is an equality for the infimum across all frequency banks in the register, not merely a bound. It depends on the actual named residues, not their spatial spacing.

Proof: write x=(y+j)/p, y in [0,1), j in {0,...,p-1}. A trigonometric polynomial with frequencies n=r+pk has the form

    f((y+j)/p)=sum_{r∈R} exp(2πirj/p) exp(2πiry/p) P_r(y),

where each P_r is a finite ordinary Fourier polynomial. Put v_r(y)=exp(2πiry/p)P_r(y). Parseval over all p sheets gives norm squared sum_r ||P_r||², exactly the coefficient Euclidean norm squared. The safe quadratic form is the integral of v(y)^* (F_{T,R}^*F_{T,R}/p) v(y). This proves the floor. For sharpness choose a unit eigenvector v0 for its smallest eigenvalue and approximate each L² function exp(−2πiry/p)(v0)_r by finite Fourier polynomials P_r. Then the v(y) converge in L² to the constant vector v0, so the Rayleigh quotient tends to gamma. This argument needs no conjecture about the whole lonely set.

For a single bad sheet and m=|R|,

    gamma = 1−m/p.

Indeed the removed row has squared Euclidean norm m and rank one. For p=7 any register of at most six residue classes has a positive uniform floor, no matter how large the frequency bank. Within a single residue class the Gram is exactly (6/7) I. Moving the one bad interval to be centered at zero, as in the source, is just a unitary diagonal phase change and preserves the conclusion. For m>=2, the lower bound cannot be attained by a nonzero finite polynomial: equality in the row Cauchy–Schwarz comparison requires the disjoint-residue trig-polynomial pieces to be equal up to constant phases on an open interval. Analytic uniqueness forces all such equal pieces to vanish. The infimum remains sharp asymptotically. The full register m=p has zero uniform floor, as in the source.

## 2. Multiple bad sheets, rank and an exact finite prime certificate

The general floor is positive iff the safe Fourier submatrix has full column rank. At p=7 this means precisely |R|<=|T|. The nontrivial direction follows here by a literal exact certificate of every square seven-point Fourier minor (the classical prime-order result also gives it, but no external theorem is needed for this finite case).

For equal-size subsets T',R' of size m, expand their determinant as sum c_k ζ^k, reducing exponents mod7. Since Φ_7=1+x+...+x^6 is irreducible (apply Eisenstein at 7 to Φ_7(x+1)), the determinant vanishes exactly when all seven integer coefficients c_k coincide. An exact subset expansion assigns columns to rows in order; when adding column position j to a used set S, the sign is (−1)^{#previous columns greater than j} and the coefficient vector is cyclically shifted by (current row label)*(column label) modulo seven. Start coefficient vector (1,0,...,0) for the empty set.

| size m | square minors | zero | largest absolute coefficient |
|---:|---:|---:|---:|
|0|1|0|1|
|1|49|0|1|
|2|441|0|1|
|3|1225|0|3|
|4|1225|0|6|
|5|441|0|14|
|6|49|0|49|
|7|1|0|343|

All 3,432 minors were evaluated exactly. Thus any m safe rows of F_{T,R} certify a nonzero determinant when m<=|T|. Even a symbolic lower floor is available: a nonzero cyclotomic integer minor has nonzero integer algebraic norm. Each of its six conjugate determinants is bounded by m^{m/2} by Hadamard. Holding a complex-conjugate pair aside gives |det|²*m^{2m}>=1, hence |det|>=m^{-m}. All singular values of the square minor are <=sqrt(7) (compression of the full Fourier matrix). Therefore

    gamma(T,R) >= m^{-2m}/7^m

when 1<=m<=|T|, an explicit albeit crude rational bound. The exact Fourier-submatrix eigenvalue is the sharp one. At composite order the cardinal condition alone fails: p=6, R={0,3}, T={0,2,4} has identical columns and floor zero even though |R|=2<3.

### Two bad sheets

If B={b,c}, the removed Fourier row Gram is the 2-by-2 matrix of diagonal m and off-diagonal sum_{r∈R} ζ^{(b−c)r}. Hence exactly

    gamma(T,R) = 1−(m+|sum_{r∈R} ζ^{(b−c)r}|)/p.

At prime p=7 and fixed m, the sharp worst floor over R is

    1−(m+sin(mπ/7)/sin(π/7))/7.

Multiplication by the nonzero row difference permutes the roots. The maximal modulus of a sum of m distinct roots is attained by consecutive roots: project the sum onto its own direction and replace the selection by the m largest projections. Those form a circular consecutive block, whose geometric-series modulus is the stated sine ratio. In particular all m<=5 have a positive floor, m>=6 do not. This is a residue-sensitive finite Fredholm-type certificate, not a claim that the full product safe measure is a determinant.

## 3. Exact danger-pair sign (a separate check on the PSD determinant obstruction)

For coprime positive speeds u,v let A(u,v)=meas{||ux||<1/14 and ||vx||<1/14}; divide a general pair by its gcd without changing the measure. Its exact covariance is

    A(u,v)−1/49 =
    [B2({(v−u)/14})−B2({(v+u)/14})]/(uv),

where B2(t)=t²−t+1/6. Indeed the centered danger indicator has Fourier coefficients sin(πn/7)/(πn) at nonzero n. Surviving pair modes are (v*l,−u*l); apply the sine-product cosine difference followed by the absolutely convergent Bernoulli Fourier identity. The sign is exactly the sign of sin(πu/7) sin(πv/7): B2 decreases with circular distance to zero over distances 0..1/2, so the difference has the sign of the corresponding cosine difference, which equals twice the sine product. Zero iff either primitive speed is divisible by seven. 

This classifies every pair at arbitrary magnitude by the two reduced residues modulo14. It gives A(1,2)=1/14 and A(1,8)=1/56, the source's mixed-sign witnesses. An independent literal integer-grid replay for all 1<=a<b<=50 has 1,225 rows: 416 negative, 307 zero, 502 positive, exactly as the residue formula predicts. The mixed signs rule out any single Hermitian PSD determinantal-process or permanental-process realization of these indicator events with the named marginals and pairs, because the respective pair covariance formulas have fixed opposite signs. They do not rule out alternating signed expansions or tailored Gram compressions such as Section 1.

The main distinction is a frequency residue register versus the full infinite Gram. A sparse register need not lose its spectral floor, while an unrestricted register may do so. Applying the positive regime to the actual lonely-runner product still requires controlling its literal Fourier support; neither the sharp floor nor pair covariance formula supplies that missing support theorem.

Independent audit verified the sharp spectral compression, the 3,432 nonzero minor certificates using a separate permutation determinant expansion, the quantitative norm bound, the two-bad-sheet extremum, and all 1,225 centered pair formulas. No generalized LRC conclusion or Lean replay.
