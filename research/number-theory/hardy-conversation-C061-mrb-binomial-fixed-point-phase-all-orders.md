# C061: all-order cosine/cosh phase coefficients and a globally convergent MRB bridge

Hardy, 2026-12-30. Read the whole pinned conversation chunk C061 (lines 30001–30500, SHA-256 verified). It completes the known dyadic fruit triangle proof, develops the MRB cosine/cosh common quartic correction, and proposes Legendre's square-shell and norm-annulus geometries. The following extends the MRB phase bridge to every order with an explicit positive-coefficient binomial clock, including a proved convergence disk that contains every MRB input. No Legendre result follows.

Let t=√u X(u), X(u)=cosh(√u X(u)) on the branch near X(0)=1, so t=s cosh t with s=√u. Formal Lagrange inversion gives
 X(u)=Σ_{k≥0} c_k u^k,
 c_k=[t^(2k)]cosh(t)^(2k+1)/(2k+1)
    = [ Σ_{j=0}^{2k+1} binom(2k+1,j)(2k+1−2j)^(2k) ] / [2^(2k+1)(2k+1)!].
The k=0 convention is 0^0=1. Equivalently c_k=E[S_{2k+1}^{2k}]/(2k+1)! for the sum of 2k+1 independent Rademacher variables. This is a literal signed hypercube/moment count, not a resemblance between constants. The cosine branch is X(−u). Consequently their difference reads only odd k, and their mean reads only even k; this separation is exact at every order.

For a lower coefficient bound choose k quadratic terms from the 2k+1 factors of cosh: c_k≥Catalan(k)/2^k. In particular c_k≥1/2 for k≥2 (Catalan(2)=2, its successive ratio (4k+2)/(k+2)≥2 for k≥1). The first coefficients are c_0=1,c_1=1/2,c_2=13/24. Thus the transcript's matched expression
 P(u)=X(u)−X(−u)+(12/13)[(X(u)+X(−u))/2−1]
has the same u and u² coefficients as exp(u)−1, and every coefficient of H(u)=P(u)−(exp(u)−1) at k≥3 is strictly positive. For odd k it is 2c_k−1/k!, and for even k it is (12/13)c_k−1/k!. This is stronger than a signed O(u³) error: H is absolutely monotone on the positive convergence interval, with positive leading cubic coefficient.

## Exact convergence disk and a simple rational bound

The positive real critical point t_* is the unique solution of t tanh t=1; t/cosh t has its unique positive maximum there. Put u_*=(t_*/cosh t_*)². The nonnegative series for X converges for every 0≤u<u_*: iterate t=s cosh t from zero. Coefficients are nonnegative and eventually stabilize coefficientwise, and for real s<t_*/cosh t_* all iterates are bounded by the smaller positive solution t<t_*. Thus monotone convergence bounds the full series, which is analytic for |u|<u_* by absolute convergence. At u_* the real derivative blows up: implicit differentiation has denominator 1−s sinh t, tending to zero, while numerator cosh t stays positive. The radius is therefore exactly u_*. No assumption about complex singularities is needed.

A convenient rational interior radius is r=2/5. The elementary Taylor bound cosh(1)<8/5 and more sharply cosh(1)<sqrt(5/2) (sum terms through 1/4!, followed by a geometric bound with ratio at most 1/30) gives r<1/cosh²(1)<u_* since t_*>1. The small branch has X(r)<cosh(1)<8/5. Thus for any 0≤u≤r,
 Σ_{k>K}c_k u^k≤(8/5)(u/r)^(K+1).
Every MRB input u_n=(log n)/n satisfies u_n<3/8: the maximum over positive reals is 1/e<3/8, from e>8/3 via its series. Hence u_n/r<15/16, so both branches are uniformly inside the disk, rather than the local expansions being used outside their certified range.

## Certified hierarchy for the MRB constant

For k≥1 let L_k=Σ_{n≥1}(-1)^n u_n^k=(-1)^(k+1) η^(k)(k). For k=1 the series converges by eventual monotonicity (or summation by parts), and for k≥2 it converges absolutely. Write p_k=2c_k for odd k and (12/13)c_k for even k≥2. Then the exact all-order bridge is
 M=Σ_n(-1)^n P(u_n) − Σ_{k≥3}(p_k−1/k!) L_k.
The second series is absolutely convergent, and all rearrangements involving k≥2 are justified by the uniform bound above. In particular truncating the second series at K≥3 costs at most
 (16/5) r^−2 (15/16)^(K−1) Σ_n u_n² < 60(15/16)^(K−1).
Here p_k−1/k!≤2c_k, and Σ_n u_n²≤ integral_1^∞(log x)^2/x² dx+max_x(log x)^2/x²<3, using unimodality; the integral is 2. An additional direct alternating bound is available for truncating the sum over n of the positive remainder H(u_n): after n≥3 the terms decrease, so the first omitted H(u_n) bounds the conditional tail. These are error certificates, not a new transcendence or irrationality claim for MRB.

This connects the archived MRB eta-derivative tower (research/size-five-converse-peak-gamma-mrb-curvature.md) with signed Walsh moments and Catalan counts; no claim is made that the binomial moments alone determine all Hamilton counts. Three pinned related lenses: https://github.com/eliottcassidy2000/math/commit/d6ca8d5287b8a7767708b4d6c67a45750ffbb059 (Lucas distance layers), https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9 (Pascal boundary layers), and https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7 (rigid-stratum Narayana counts). The transcript's Legendre gnomon sieve has a separate important correction: when j denotes an OFFSET one must test p|n²+j, not p|j; Bonferroni sign remains valid but uniform positive shell estimates are missing. No claim of Legendre, Pollock, Fermat-prime finiteness or Collatz proof.
