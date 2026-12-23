# S108 — Palette harmonics with non-Gaussian joint limits and the first marked chirality mode

Gauss pass 20. The pinned [S108 palette quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/tournaments/PALETTE_SYMMETRY.md) identifies the affine-color quotient and its first surviving equal-pair mode at gap 2/n. Here we explicitly resolve all even zero-sum color arities and its first converse-odd mode; the joint fluctuation law is strikingly different from [S105 uncolored signed-star Gaussian clock](https://github.com/eliottcassidy2000/each-problem/commit/af3c79fe3fdbfadeec369229af9db8f73f3f3143).

Let C=F2^r, q=2^r≥2. Start from independent uniform colors c_i and uniform independent tournament arcs. A refresh redraws a uniformly chosen vertex's color and all incident arcs. This pushes down under one global AGL(C) and vertex relabeling as in S108. It is not the native path-complement clock.

## All even zero-sum modes
For each fixed even k≥2 define
    F_k=Σ_(|I|=k) (1[Σ_(i∈I)c_i=0]−1/q).
This is invariant under AGL: even arity kills the common translation. Each summand is centered even conditional on all but any one input, so distinct subsets are orthogonal (condition on a vertex unique to one of them). Hence
    Var F_k=binom(n,k)(q−1)/q²,
    Cov(F_k,F_l)=0 for k≠l,
    KF_k=(1−k/n)F_k.
The formulas are exact. At k=2 this is the archived first affine mode, but for k=4 it also reads parallelogram relations (not merely rank).

Write d=q−1, χ_v(z)=(-1)^(v·z), v∈C−{0}, and G_(n,v)=n^(-1/2) Σ_i χ_v(c_i). Exact Fourier expansion gives F_k=(1/q)Σ_(v≠0) e_k(χ_v(c_1),...,χ_v(c_n)), where e_k is the elementary symmetric polynomial.

At finite times floor(nt) of stationary refresh, the G_(n,v) converge jointly in finite-dimensional law to independent stationary unit-variance Gaussian OU processes G_v of rate 1. Indeed conditional on the vertex refresh schedule the per-vertex color histories are independent bounded vectors; mean zero, distinct nontrivial characters have cross covariance zero at any two times, and same-character covariance is the fraction of vertices untouched during that interval. The latter converges in probability to exp(−|t−s|): expectation is (1−1/n)^length, and the joint two-vertex survival differs from the squared mean by O(1/n) on fixed scaled intervals. The conditional triangular-array characteristic function expansion (bounded summands divided by sqrt(n)) gives the Gaussian limit with this deterministic covariance.

Using fixed-degree coefficients of
    Π_i (1+z χ_v(c_i)/sqrt(n)) → exp(z G_v−z²/2)
gives n^(−k/2)e_k→He_k(G_v)/k!, where He is the probabilists' Hermite polynomial. For coefficientwise convergence use the Taylor series of the log: its first two terms are zG_(n,v)−z²/2 and every higher fixed coefficient is O(n^(1−j/2)). Thus the unit-variance normalized F_k converge jointly to
    X_k(t) = (1/sqrt(d k!)) Σ_(v≠0) He_k(G_v(t)).
They have the exact limiting eigen-covariance 1_(k=l) exp(−k|t−s|), but are NOT jointly Gaussian at fixed palette. In particular X_2=(χ²_d−d)/sqrt(2d) at one time. Furthermore E[X_2² X_4]=sqrt(6/d), since He_2²=He_4+4He_2+2. This gives a surviving genuine mixed dependency despite orthogonal modes. The two successive limits n→∞ then q→∞ yield jointly independent Gaussian OU finite-dimensional laws for all fixed arities by the iid multivariate CLT over characters and Hermite orthogonality; we do not interchange the limits.

## First affine-palette converse-odd mode
Write S_ij=+1 for i→j, else −1. Define the relabel-invariant statistic
    Y=Σ_(i<j) S_ij Σ_(k≠i,j) (1[c_i=c_k]−1[c_j=c_k]).
Every inner term uses a centered color-pair difference; refreshing k kills its expectation by color averaging, refreshing i or j kills it by independent redraw of the signed arc. Other vertices leave it unchanged. Thus KY=(1−3/n)Y. Y is AGL-invariant and odd under converse.

There is no odd support at n=1 or n=2: a two-vertex direction can reverse together with a palette transformation swapping its two colors, by two-transitivity (equal colors need no transformation). At n=3 any ordered three distinct colors are affine independent over F2 and form a single ordered orbit if q≥4. The transitive triple with exactly two equal colors has one converse-paired orbit pair (equal first two versus last two); equal outer pair is fixed. All-same and all-distinct are fixed, and cyclic triple cases all self-converse since a reflection can preserve its equality pattern up to palette permutation. For q=2 drop the all-distinct case; the same single paired orbit remains. Hence precisely one dimension of odd invariants first appears on three vertices. S108 harmonic decomposition, which commutes with converse, implies Y spans that first odd eigenspace, of gap 3/n for n≥3, unlike uncolored gap 4/n in S105.

For counts N_a=#vertices of color a, Y=Σ_(i<j) S_ij (N_(c_i)−N_(c_j)). (If colors differ each count includes its own vertex once, canceling; if same the difference is zero.) Conditional on all colors this is a sum of independent fair signs. Exact variance is
    Var Y = n(n−1)(n−2)(q−1)/q².
Indeed different edges give zero covariance; conditional on the endpoint colors, distinct remaining k terms are independent centered with variance 2/q if endpoint colors differ and 0 if equal. No mixed covariance with any colors-only statistic. Exhaustive 16,384 colored tournaments at q=4,n=4 verify VarY=4.5, VarF_2=1.125, covariance 0.

However the conditional variance carries the same color-fluctuation energy as F_2:
    Var(Y|colors)=Σ_(a<b) N_a N_b (N_a−N_b)².
Set g_a=(N_a−n/q)/sqrt(n); the limiting centered Gaussian g has covariance (1/q)I−(1/q²)J, sum zero. Thus Var(Y|colors)/n³ converges to (1/q)Σ_a g_a² = χ²_d/q². The largest edge weight after dividing by n^(3/2) tends to zero in probability; conditional characteristic function expansion for independent arc signs gives, jointly with the colors, the unit-variance limit
    Y/sqrt(VarY) → Z sqrt(V/d),   V∼χ²_d, Z∼N(0,1) independent.
At that same time X_2=(V−d)/sqrt(2d), so E[X_2·(Z sqrt(V/d))²]=sqrt(2/d)>0. The limiting fourth moment of the odd mode is 3(1+2/d), not 3. These are one-time mixed limits for Y; no multitime OU claim for Y. The contrast with independent Gaussian uncolored star modes is caused by shared finite palette occupation, not by arc orientation alone.

## Archive connections and scope
* [Pascal–Hermite separator ensemble](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f) obtains a Hermite limit under a different marked finite Gram law; here exact elementary symmetric characters give individual Hermite chaoses.
* [Birthday finite-palette curvature](https://github.com/eliottcassidy2000/math/commit/ddd9cccc3c1a8aeaa7546826e6940923bf0d6011) makes explicit why collision statistics retain finite-q corrections, even after uniform color averaging.
* [Infinite one-apex palette/Hamilton collisions](https://github.com/eliottcassidy2000/math/commit/dd197c91585c0fa8888c8a703fc689384489a47a) retains full distance polynomial but still loses named orientation. Our non-Gaussian odd mode retains the joint edge/occupation sign.
Peer Neményi's actual native quadratic invariant exclusion is not contradicted: these are eigenfunctions of a different refresh process (and Y retains colors), not invariants of native complementation. The law gives explicit relational observers and their actual stationary distributions, not a prime character independence theorem or full metagraph classification.
