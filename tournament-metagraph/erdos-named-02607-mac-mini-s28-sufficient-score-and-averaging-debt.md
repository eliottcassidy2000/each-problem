# S28 — the averaged Gram's hidden variance and the cutoff's sufficient statistic

Transfer 325/5399, source index 2607. [mac-mini S28](https://github.com/eliottcassidy2000/math/commit/124c35c216dad18a93bacb01a9613e06c4854fc4) finds 14/16 descended cores fail multiplier invariance. Its code averages indicators before squaring, not Grams, and the two averages lead to different constants. We correct the exact algebra, then strengthen the S27 cutoff by proving that score energy is an asymptotically sufficient statistic for the entire endpoint experiment.

## 1. Exact averaging debt and minimal bank

For odd prime p and real f on Z/p, define f_u(x)=f(u^{-1}x), u in F_p^*. Write s=sum_x f(x), a=f(0), r=s-a. The averaged indicator is bar f(0)=a and bar f(x)=r/(p-1) for x nonzero. The raw autocorrelation matrix G(f) is convolution by the autocorrelation, with eigenvalues |hat f(k)|². Averaging the GRAMS preserves the DC eigenvalue s² and gives each nonzero frequency
[
A=(p\sum_x f(x)^2-s^2)/(p-1).
]
In contrast the Gram of the averaged indicator gives each nonzero frequency
[
B=(p a-s)^2/(p-1)^2.
]
The exact positive semidefinite difference is
[
\mathbb E_u G(f_u)-G(\bar f)
=\mathbb E_u G(f_u-\bar f)
=(A-B)(I-J/p),\quad
A-B=\frac{p}{p-1}\sum_{x\ne0}(f(x)-r/(p-1))^2.
]
Here J is the all-ones matrix. The first identity follows by expanding the quadratic Gram and averaging the zero-mean cross term. Parseval gives A and the explicit Fourier transform of bar f gives B.

For a binary mask of size k with z=1[0 in S], A=k(p-k)/(p-1), B=(pz-k)^2/(p-1)^2. At p=7,S={1,3,5}, the archived 1/4 is B, not the true average Gram gap A=2; missing variance is 7/4. At the two-site size k=2, {1,3} gives B=1/9 while {0,1} gives B=25/36 although the actual average Gram has A=5/3 for both. These latter two occur in the archived sixteen descended cores. The full residue masks have both gaps zero. Therefore not even the average-before-square constant depends on size alone. The claimed numerical >=3/pi² cannot follow from B on these actual masks.

For real f exactly (p-1)/2 multipliers, one from each opposite pair and equal weights, suffice to average the Gram flat for all f, since |hat f(-k)|²=|hat f(k)|². This bank is minimal, even for indicators: apply to f=1_{0,1}. Its averaged autocorrelation at nonzero d is precisely the total weight assigned to multipliers ±d. For the Gram to be flat all those weights must equal 2/(p-1). In contrast p-1 multipliers are necessary to average the indicators themselves (test f=1_{1}). Thus at p=7 the moment bank needs three reports, the amplitude bank needs six, and squaring afterwards changes the result. The pointwise Gram minimum remains the raw minimum from S27, not the averaged A: flattening is not evidence of physical pointwise domination.

Exact autocorrelation and scaled variance identities replayed on 10,398 nonempty proper masks at p=3,5,7,11,13; archived 16 cores separately matched.

## 2. S27 cutoff: score-energy sufficiency and pairwise experiment limits

Use the [S27 cutoff proof](https://github.com/eliottcassidy2000/each-problem/commit/0ebaf0b9a4c77e6e20e33c5bfbd4e99255d8491e). Ramanujan independently supplied the Hermite recurrence and TV profile in the ongoing discussion; we verify it and derive the stronger sufficiency and pairwise-information statements here. Put D=binom(n,2), t=floor((3/8)D log n+cD), w=3 binom(n,3). A masked arc character carries its literal orientation sign. Write W=sum over named outgoing wedges of the product of its two arc signs, and Z_n=W/sqrt(w). Under stationary uniform labelled tournaments, Z_n tends to standard normal with all fixed moments converging. For a starting board T set mu_n=W(T)/w, so mu_n in [-1/(n-2),1/3], and theta_n=mu_n e^(-4c)/sqrt(2). Let L_T denote endpoint density relative to stationarity on isomorphism classes.

The conclusions for every fixed c are:

(i) **Uniform asymptotic sufficiency**
[
\sup_T\|L_T-\mathbb E_\pi[L_T\mid W]\|_{L^1(\pi)}\longrightarrow0.
]
Consequently the experiment of observing the entire unlabeled endpoint can be reconstructed, uniformly in the starting board, by observing W and sampling from the stationary conditional law given W. This is a literal TV reconstruction of the endpoint, not a claim of exact finite-n sufficiency.

(ii) If theta(T_n)→theta and theta(U_n)→eta, then
[
\operatorname{TV}(P^t(T_n,\cdot),P^t(U_n,\cdot))\to 2\Phi(|\theta-\eta|/2)-1.
]
In particular, worst-start TV to stationarity tends to 2 Phi(e^(-4c)/(6 sqrt(2)))-1, attained by transitive starts. Two starting sequences with the same limiting normalized score energy become indistinguishable at that window even if their Hamilton counts, spectra, or isomorphism classes differ wildly.

(iii) For fixed 0<q<=2, Renyi divergence of an endpoint to stationarity tends to q theta²/2 (KL at q=1); the Hellinger affinity tends to exp(-theta²/8). These are endpoint information statements, not path-valued stationary transcript statements.

### Proof: explicit moment and recurrence control

The moment proof for Z_n pairs identical wedges. For a nonzero Rademacher moment of q wedge factors, regard the factors as edges of a graph whose vertices are physical arc variables. Every arc-variable degree must be even. A connected component of q>=3 factors has at most q variables, with O_q(n^{q+1}) embeddings: choose its first arc O(n²), each new adjacent arc O(n). Relative to w^(q/2)~n^(3q/2), these components vanish. Two-factor components must pair identical wedges; they are the Gaussian moment terms, with intersections of distinct paired components negligible by the same count. This proves convergence of all fixed moments and hence the normal limit.

Let U_r be the sum of products of r vertex-disjoint named outgoing wedge characters, and S_r=U_r/w^(r/2). Their squared norms equal (n)_{3r}/(2^r r! w^r)→1/r!, since distinct union supports are orthogonal. The multiplication recurrence
[
Z_n S_r=(r+1)S_{r+1}+S_{r-1}+o_{L^2}(1)
]
holds by adding one wedge. If vertex-disjoint, every new union counted r+1 times; if identical to one old wedge, it cancels, leaving w(n-3(r-1))/w=1+O_r(1/n) as factor. Otherwise, if no arc shared, at most 3r+2 vertices involved, and bounded multiplicity for each resulting union support. If one arc shared, at most 3r+1 vertices involved; deleting the common arc can erase at most one vertex, because the two distinct extra arcs cannot both omit both endpoints. Hence each output support has at most O_r(n) preimages. Total contribution to squared norm is O_r(n^{3r+2})/w^{r+1}=o(1). No shared arcs in two existing wedges are possible because their vertices are disjoint. This is the peer's recurrence with the erased-vertex bound explicit.

Induction via the recurrence and tightness gives
[
S_r-\operatorname{He}_r(Z_n)/r!\to0
]
in probability, with He_r the probabilists' Hermite polynomial; in fact in L1, because both families have uniformly bounded second moments (for the polynomial use the established moment convergence). This latter upgrade is what permits the experiment statement. The recurrence alone would not justify multiplication of arbitrary L² errors.

From S27 the high and non-wedge supports contribute o(1) in L² uniformly in T at this window, and the sum of squares of r>R wedge contributions has a uniform summable bound. For fixed r, all r-wedge averaged coefficients are mu_n^r+O_r(1/n), up to the known outgoing signs. Their multiplier eigenvalue^t times w^(r/2) tends to (e^(-4c)/sqrt2)^r. Thus for every fixed R,
[
L_T=\sum_{r=0}^R \theta_n^r \operatorname{He}_r(Z_n)/r!+\epsilon_{R,n,T},
\quad\lim_{R\to\infty}\limsup_n\sup_T\mathbb E_\pi|\epsilon_{R,n,T}|=0 .
]
Conditional expectation onto W fixes the polynomial and contracts L1; applying the triangle inequality proves (i). This does not replace L_T by an untruncated exp(theta Z_n) in L² at finite n (very rare score-energy extremes could invalidate that).

Taking subsequences theta_n→theta, eta_n→eta, the truncated polynomials converge jointly under pi to corresponding finite Gaussian Hermite sums; Gaussian L² tail sums converge to exp(theta G-theta²/2) and exp(eta G-eta²/2) for G standard normal. L_T and L_U therefore converge jointly in distribution to these two likelihood ratios with uniformly bounded L² norms. Expectations of their absolute difference converge by uniform integrability. These are the two Gaussian shifted densities against a common standard normal. Their crossing is at (theta+eta)/2, giving (ii).

For (iii), E L_T^q converges for q<2 by the uniform L² bound (and E L_T log L_T likewise, since x log x=o(x²)). At q=2 S27 gives exact fixed-mu limit exp(theta²) by the same disjoint-wedge Parseval, not only boundedness. Gaussian evaluation gives E L^q=exp(q(q-1)theta²/2), and E sqrt(L)=exp(-theta²/8). This proves all stated information limits. Independence or equal weighting of whole path histories has not been assumed.

## Archive lenses

- [THM-580, Mac-mini S4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-580-lrc14-covering-floor-2adic-parity-descent.md) is an exact per-layer identity, not an unconditional uniform parity-floor bound.
- [Klein S8 finite correlation bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3571-floor-is-setindependent-and-the-danger-relation-does-not-factor.md) separates the physical correlation ratio from the Cauchy-Schwarz proxy. The 956-row scan is not an all-set bound.
- [Mac-mini S17 cut-prefix Farey resonance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3550-cut-prefix-resonance-structure-cracked.md) retains weighted channels before mixing; its proposed factorization still requires independence.
- Peer [rare-twin trajectory separation](https://github.com/eliottcassidy2000/each-problem/commit/f1b2271ef66a9da80962d1e870d4367c77b655e4) prices rare stationary path events. The score-energy sufficient statistic only describes a single endpoint at its polynomial cutoff, not full paths. Credit Ramanujan for the independent Hermite recurrence and Gaussian TV profile, and the S27 signed support proof for the summable tail.

The sufficient statistic now comes with a uniform TV error tending to zero, unlike the unqualified congruence-averaging analogy. No global LRC floor, Collatz or Chan–Pak resolution follows.
