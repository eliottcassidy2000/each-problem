# S285: absolutely convergent cosets and uniform affine conditional fibers

Archive 153/5047, index 3717, Klein S285 2026-07-13. [Source](https://github.com/eliottcassidy2000/math/commit/b10a2468646e8bf0959a22ea915627fd13489696) identifies the sector indicator Fourier sum on affine relation-lattice cosets, and describes it as conditionally convergent. There are two precise repairs: one fixed coset is absolutely summable uniformly in its integer frequencies, and every affine speed family has a literal finite-dimensional conditional fold law with a uniform quantitative error. This does not close LRC14.

## 1. Uniform coset tail

Let G be bounded in magnitude by 1 and constant on the q^k cells of the q-equal mesh of the k-torus. Let all e_i be nonzero integer offsets (a zero offset is frozen at its assigned sector first). Put f(x)=G(e_1 x,...,e_k x). Grid cell integration gives
|Ghat(a)| <= product_i b(a_i), b(0)=1, b(n)=min(1,q/(pi|n|)) for n!=0.
Indeed each cell factor contributes at most min(1/q,1/(pi|n|)), and summing over q^k cells proves the bound. Write c=max(1,q/pi).

Fix any integer N. On the hyperplane a dot e=N, shell R<=||a||_infty<2R, select a largest coordinate j (overcounting ties is harmless). Once all other coordinates are fixed the jth entry is determined, if integral. So
sum_shell |Ghat(a)| <= k c/R * (1+2c H_(2R))^(k-1).
Dyadically summing R=L,2L,... gives a uniform O_(k,q)((1+log L)^(k-1)/L) tail, independently of e and N. In particular
fhat(N)=sum_(a dot e=N) Ghat(a)
is absolutely convergent. To justify this equality first use the box-product Fejer polynomial of G, where the identity is finite. It converges at every t off the finite sector boundaries (nonzero e_i), bounded by 1; dominated convergence proves the left side. Absolute coset convergence just proved permits the Fejer weights to tend to 1 on the right. Do not automatically interchange *another* infinite sum without its own justification. The archival claim of conditional convergence for the individual coset was unnecessarily pessimistic; cancellation is still hard at low-order exact resonances.

A useful consequence: for any sequence of offset vectors e^(m) and integers N_m, after passage to a subsequence on which each individual equality a dot e^(m)=N_m is eventually constant, the limit of fhat(N_m) equals the absolutely convergent sum over exactly those eventually true equalities. This is a complete subsequential coefficient read. If the minimal sup-norm of a solution tends to infinity, fhat(N_m)->0 at the explicit rate from the tail. The lower bound ||a||_1>=|N_m|/diam is not by itself a diverging bound when N_m=ell w and w/diam is bounded.

## 2. General affine family: exact named conditional law

Let e_i(m)=a_i m+b_i, w(m)=A m+B, A>0, integer parameters, w>0. G can now be any Boolean function of q equal sector labels, including frozen zero offsets. The folded density
F_m(x)=w^-1 sum_{j=0}^{w-1} G((e_i(m)(j+x)/w)_i), 0<=x<1,
is the density of the pushforward of f(t) dt under t -> wt mod1. Define
g(x)=(1/A) sum_{J=0}^{A-1} integral_0^1 G(( a_i(x+J)/A + (b_i−a_i B/A)y )_i) dy.
All coordinates in G are reduced mod1.

**Uniform error:** for every x, |F_m(x)−g(x)|<=K/w, with
K=2A+2 sum_i(q |A b_i−B a_i|+2A).
Proof: split literal index j by j mod A=J, using y=(j+x)/w. Then e_i(m)y=a_i(x+j)/A + (b_i−a_i B/A)y, and the extra integer a_i(j−J)/A has no effect. In each J chart the y-samples form a grid of spacing A/w with first point (J+x)/w in [0,A/w), if there are no samples the same estimate follows from the clipped-grid bound. For each fixed x the chart indicator in y is piecewise constant. Its total variation is bounded by twice the sum of q|b_i−a_iB/A|+2 over the nonconstant coordinate lines: each crossing has at most two jumps including an isolated tie convention. For a [0,1]-valued BV function a clipped grid Riemann sum of step h differs from its integral by at most h(2+Var), by cellwise oscillation and the two endpoint slivers. Sum over J with factor 1/A. This proves the asserted uniform error, valid even at exact rational ties.

The entire limit profile g is rational piecewise linear: on each chart the y-cuts are affine in x, change order only at rational intersections and boundary crossings; all surviving intervals contribute their lengths. Thus every moment of g is exactly computable by finite rational polygon slicing. In particular Var(F_m) -> Var(g) with O(K/w) error, since both functions lie in [0,1]. Because F_m is the normalized fold count, the endpoint energy Q/(4 pi² w²)=Var(F_m). On affine families with w comparable to physical arc count, a nonconstant g forces quadratic energy. It is the *conditional* profile, not the unweighted phase distribution, that matters.

The Fourier coefficient of g at ell is the sum over the two simultaneous integer equations
a dot h = ell A, b dot h = ell B,
using Ghat(h) and the same absolute-tail argument if some nonzero offset exists. Equivalently this is conditional Haar on A u+B v=x of a two-torus with core coordinates a_i u+b_i v. The finite-coset theorem follows because h dot e(m)=ell w(m) for every sufficiently large m iff the two coefficients agree. If d=2m, e=(d,2d,3d,4d,5d,d+1), w=15m+1 as in our S280 family, the exact chart has A=15, B=1, a=(2,4,6,8,10,2), b=(0,0,0,0,0,1). Translation u->u+1/2 fixes every core coordinate while shifting the observed phase by 1/2, so all odd harmonics vanish exactly in the limit, but the ell=2 coset already has solution e.g. h=(0,0,1,0,2,2) (two coefficient equations, sup norm2, l1 norm5). There is no uniformly high-order even-coset separation; the marked 15-chart limit accounts for the previously proved quadratic S280 energy. The existence of one short relation is not in itself proof a coefficient is nonzero.

## 3. Exact replay

Four distinct affine families, using the indicator of all q sectors except named s, tested at x=j/19, 0<=j<19, m=1,2,3,7,14,31 and every nonzero missing sector:
(A,B,q; a; b) = (3,1,3; (0,1,2); (0,1,-1)), (2,-1,3;(0,1,3);(0,2,1)), (4,3,3;(0,2,5);(0,1,3)), (15,1,7;(0,2,4,6,8,10,2);(0,0,0,0,0,0,1)).
1,368 exact rational comparisons of w*|F_m(x)-g(x)| against K; respective maxima 8/3,10/3,7/3,39497/10374, all below the respective proved bounds 84,88,86,1052. Replay: for each J compute slope di=b_i−a_i B/A and intercept ci=a_i(x+J)/A; insert cuts (n/q−ci)/di inside (0,1) for every nonzero di. Sort, evaluate G at interval midpoints, sum surviving lengths divided by A. Compare to the literal j-sum. This also checks B<0 and frozen coordinate handling.

## Three archive bridges and peer

* [Sixfold quotient fibres](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sixfold-quotient-fibres/README.md): when reading a quotient, retain the named fiber action; here retain J and its conditional segment rather than assume equidistributed scalar centers.
* [Six balanced addresses and six-body wall](https://github.com/eliottcassidy2000/numerology/blob/main/6/balanced-six-addresses-vs-lrc-six-body-tail-wall.md): distinct parity and LRC six-site occurrences; here the six nonzero coordinates set the dimension of the coset's logarithmic tail, not a numeric identification.
* [Permutation edge-sign moment to residual coupling](https://github.com/eliottcassidy2000/translations/blob/main/weil-s42-sign-moment-to-residual-spectrum.md): retain named Fourier modes before comparing the residual read. Here fixed cosets are absolutely convergent individually, not one unsigned total.
* Peer [graded cancellation through common fiber inflation](https://github.com/eliottcassidy2000/each-problem/commit/4884336d114e55803756a956bc91642b44c882c9) isolates a first surviving coefficient by maintaining its grade. Here a literal half-turn kills odd grades but not the even ones, so keeping all modes, not a single incidence moment, is decisive.

Status: proven general absolute-coset truncation and uniform affine-fiber approximation, verified exact finite control cases. No unconditional general density or covering proof.
