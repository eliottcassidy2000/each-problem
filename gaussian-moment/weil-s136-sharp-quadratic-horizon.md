# S136 — critical cancellation at the Gaussian top face and sharp quadratic read horizon

Historical source [S136 THM-1540](https://github.com/eliottcassidy2000/math/commit/2901f3319363d170093db6701485b7962a897761). The conjectured two-dimensional nullcone is proved in [Wilson's later preprint](https://arxiv.org/abs/2607.23887) by lower-face p-adic isolation, not by archiving a numerical sweep. The historic two-charge gap also follows from [S135's rigorous saddle](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875). Here are two extensions, one an explicit obstruction to the proposed top-face proof method and one a sharp marked-moment theorem valid in all dimensions.

## 1. Top-face dominance can fail completely on a subsequence

Let Z,W be conjugate standard complex Gaussian coordinates, and T=Z²+W². For even m, E[T^m]=binom(m,m/2)m!, and for odd m it is zero. For P=T+c, fixed c complex,
E[P^m]/E[T^m] = sum_(j even,0<=j<=m) (c^j/j!) binom(m-j,(m-j)/2)/binom(m,m/2)  (m even).
For j=2k fixed, the ratio tends to 2^-j (successive even steps multiply by (m/2)/(2(m-1)), equivalently binom(m-2,(m-2)/2)/binom(m,m/2)=m/(4(m-1))). The ratio is <=1, so dominated convergence gives cosh(c/2). Thus c=i*pi makes the entire normalized leading even-subsequence moment tend to zero despite the surviving top-face constant term being positive at EVERY even m. This is not a counterexample to nullcone (already E[P]=c). It refutes any assertion that top-degree moment asymptotically dominates all lower terms individually.

There is a complementary odd register. Normalize by m! binom(m-1,(m-1)/2) (m odd); then sum over j odd has ratio tending to 2^(-(j-1)), giving 2 sinh(c/2). The pair (cosh(c/2), sinh(c/2)) never vanishes together since cosh²-sinh²=1. Thus parity retains a two-channel certificate even where the single retained scalar vanishes. This is the critical d=2 scale: for T_d=Z^d+W^d and even m, fixed j even contribution relative to the pure face equals (c^j/j!) * (m)_j * binom(m-j,(m-j)/2)/binom(m,m/2) * (d(m-j)/2)!/(dm/2)!, where (m)_j is falling factorial. It behaves as (c^j/j!) 2^-j (d/2)^(-dj/2) m^(j(1-d/2)). Thus d>2 suppresses fixed lower perturbations; d=2 is exactly the crossover and d=1 has growing competing contributions. The d>2 full-tail dominance is not asserted here.

## 2. Exact sharp quadratic marked-moment cutoff in any real Gaussian dimension

Source credit: [Zongmin Liu, Finite Gaussian-moment theorems for quadratics and sharp two-variable thresholds](https://zenodo.org/records/21674142) states a finite test of 2N+1 moments and the bound m>N deg Q, with the nilpotent classification below. We independently sharpen the quoted marked bound by a factor of roughly two, and prove sharpness. No priority claim about the existing classification or finite test.

Let X~N(0,I_N), P=X^TAX+b^TX+c, A complex symmetric. Assume all positive moments of P vanish (or use Liu's finite sufficient test). Gaussian integration gives
E exp(tP)=det(I-2tA)^(-1/2) exp(ct+t² b^T(I-2tA)^(-1)b/2).
As in S133, residues of the logarithmic derivative force det(I-2tA)=1; hence A nilpotent, and the remaining rational exponent must vanish. Thus c=0 and b^T A^k b=0 for all k>=0. Conversely these conditions give unit moment series.

Define r as the nilpotency index of A (r=1 if A=0), and ell as the length of b's Krylov chain (ell=0 if b=0). The span of b,Ab,...,A^(ell-1)b is totally isotropic for the standard complex symmetric bilinear form by b^T A^(i+j)b=0. These ell vectors are independent by the last nonzero chain step, hence ell<=floor(N/2); also ell<=r.

Under formal exponential tilting by P, the normalized Gaussian moment generating function for a linear insertion y^TX is
E exp(tP+y^TX)=exp(y^T mu(t)+(1/2)y^T Sigma(t)y),
mu=t(I-2tA)^(-1)b, Sigma=(I-2tA)^(-1).
Both are polynomial in t, with degrees at most ell and r-1, respectively. Wick expansion of a degree-d marked polynomial Q now has t-degree at most
max_(0<=j<=floor(d/2)) [(d-2j)ell+j(r-1)]
(the bound holds also for lower-degree terms, since ell>=0). Therefore
**E[QP^m]=0 for m> floor(N/2) deg Q.**
For b=0, the sharper cutoff is floor(d/2)(r-1); only pairings remain. For N=1 the only quadratic in the nullcone is zero.

Sharpness uniformly in N and d: let J be the anti-diagonal N×N unit matrix, N0 the lowering shift on basis e_1,...,e_N (N0 e_i=e_(i-1), N0 e_1=0). N0 is self-adjoint for the bilinear form J, and over C choose a linear isometry S from J to the standard symmetric form (S^T S=J). Write A=S N0 S^-1, b=lambda S e_h, h=floor(N/2). A is standard symmetric and nilpotent of index N. The chain e_1,...,e_h is totally isotropic since i+j<=2h<=N, so the nullcone conditions hold for any lambda. Choose a linear form y with y^T S e_1!=0. Then mu's leading degree h coefficient in y^T mu is lambda 2^(h-1)y^T S e_1. For Q=(y^T X)^d, its tilted moment's t^(hd) coefficient has leading lambda-degree d with this nonzero dth power; all contributions involving covariance use at most d-2 powers of lambda. Thus for all but finitely many lambda the coefficient is nonzero, and E[QP^(hd)] !=0. N>=2, d>=1; this proves sharpness, not just a better upper estimate.

The exact fixed-P bound above need not be sharp if leading mean/covariance tensors cancel; the uniform dimension bound is sharp regardless. For the homogeneous quadratic subclass b=0 the bound floor(d/2)(N-1) is likewise sharp: use a full shift, select y with y^T A^(N-1)y!=0, and take Q=(y^TX)^(2 floor(d/2)). For odd d and exact degree d, add any homogeneous odd-degree monomial which does not contribute.

## 3. Archive and discussion bridges
* THM-1540's exact polar reduction separates angular charge and radial degree. The cosh/sinh pair gives a rigorous counter-control for its proposed top-face domination.
* The historic S133 marked coefficient interpolation shows why a missing low scalar need not annihilate higher reads; the degree horizon here is instead fixed by isotropic chain length.
* Prior symmetric Keller transport THM-1430 (referenced in [S133](https://github.com/eliottcassidy2000/math/commit/34fba94ea067cc4ea7367f8a8e4350dbc969d31d)) uses symmetric nilpotent Jacobian forms; this is a finite-dimensional linear-algebra model of a symmetric nilpotence invariant, not a reduction of the planar Jacobian problem.
* Other agent's [S5874 named prime-power frequency bands](https://github.com/eliottcassidy2000/each-problem/commit/0a8a1e11c6cc8a373c7758ceac3ffbe26f42b2e7) shows why the missing Fourier layer survives aggregate eigenvalue reads. Here the unmarked Gaussian series is identically one while a marked linear form reads all the way to the maximal isotropic chain. No equivalence to circulant reconstruction is claimed.

Gilbreath direction: raw parity-only readers cannot distinguish opposed cancellation phases, analogous to the even-only cosh obstruction. The separate parity channels in this model resolve the failure exactly, but no angular/radial factorization for actual consecutive-prime rows has been shown.
