# S74 transfer: a finite resonance-slab certificate and the exact affine-torus limit

Source [mac-mini S74 / HYP-3786](https://github.com/eliottcassidy2000/math/commit/08e179447324dcdb8fa99e9ef8dc2e3c6792283c). The archived single-speed limit is correct, but sample agreement with an independent product cannot prove a uniform joint limit. We replace that inference by a quantitative theorem and a complete subsequential limiting register.

## 1. Finite short-relation necessity for any beater

Let E be a fixed open core-good set, a union of J disjoint intervals of total length ell>0 in [0,1]. (For finite integer core C and h in (0,1/2), E={t:min_C ||ct||>h} is such a set.) Let v=(v_1,...,v_r) be positive integer speeds, alpha=1−2h. Define
\[
m=\lceil 12r/\alpha^r\rceil,\quad K=2m-2,\quad
B=\alpha+2H_K/\pi,\quad R=\left\lceil 4JB^r/(\pi\ell\alpha^r)\right\rceil+ \lceil J/\ell\rceil .
\]
The additive last term is conservative; max of the two terms already suffices.

If every nonzero integer a with max_i |a_i|≤K satisfies |a·v|≥R, the simultaneous strict good set inside E has measure at least ell alpha^r/2. In particular every beater (one with no strict common good time) lies in the **finite union of affine resonance slabs**
\[
a\cdot v=b,\quad 0<\|a\|_\infty\le K,\quad |b|<R.
\]
The parameters depend on E,h,r, not on the heights of v. This is an unconditional rank-reduction of the unbounded search, not a claim that the remaining hyperplanes have been closed.

Proof: put g=1_{||x||>h}. The Fejer kernel F_m=(sin(pi m x)/sin(pi x))²/m integrates to 1. Parseval gives int F_m²=(2m²+1)/(3m). The normalized Jackson kernel Q=F_m²/int F_m² is nonnegative, integrates to 1 and has degree K. For |x|≤1/2,
\[
 Q(x)\le \min(3m/2,3/(32m^3 x^4)).
\]
Split the integral at 1/(2m), extend the outer integral to infinity, and obtain int ||x||Q(x) dx≤3/(4m). Translating a single interval indicator by x changes its L1 norm by at most 2||x||. Hence p=g*Q satisfies 0≤p≤1, p_hat(0)=alpha, ||g-p||_1≤3/(2m), and sum |\hat p(k)|≤B (use |\hat g(k)|≤1/(pi |k|) and |\hat Q(k)|≤1).

For any periodic nonnegative error f of mean e, an interval of length L contains at most wL complete periods plus a single fractional period when integrating f(wt); its integral is ≤(L+1/w)e. Consequently
\[
\int_E\left|\prod_i g(v_i t)-\prod_i p(v_i t)\right|dt
 \le (3/(2m))\sum_i(\ell+J/v_i).
\]
Every v_i≥R by the unit coefficient tests. Since R≥J/ell, the last expression is ≤3r ell/m≤ell alpha^r/4.

Expanding the finite Fourier product, the zero index term is ell alpha^r. Every nonzero a has frequency a·v, whose integral over E is bounded by J/(pi |a·v|). The total absolute error is bounded by JB^r/(pi R)≤ell alpha^r/4. Combine both quarters. The same proof yields a more precise signed finite read: compute the exact finite Fourier product on E and subtract the displayed smoothing error, retaining all resonant terms rather than bounding them in bulk. Thus the relation slab is a sufficient obstruction detector, not a claim that one relation causes failure.

## 2. Exact limit for every divergent sequence (including correlated clusters)

Let v^(N) have r coordinates each tending to infinity. By diagonal subsequence extraction over integer coefficient vectors, arrange that each a·v^(N) is eventually constant or tends to infinity in absolute value. Let Lambda consist of the constant vectors, and b(a) denote their constant value. It is a subgroup, saturated because a fixed multiple forces the integer value itself to stabilize. Thus Lambda is a direct summand of Z^r, and b extends to a vector beta in Z^r with a·beta=b(a) on Lambda.

Let H be the subtorus of T^r annihilated by Lambda. Along the chosen subsequence, the joint law of
\[
(t,\,v^{(N)}t\bmod 1)
\]
for uniform t converges weakly to the law of (t,beta t+z), where z is independent Haar on H. To prove this, check the character indexed by (k,a): its average is 1 precisely when k+a·v^(N)=0, otherwise 0. The proposed limit has the identical limiting character moments. Approximation by trigonometric polynomials proves weak convergence. Since no coordinate vector lies in Lambda (all speeds diverge), every coordinate of z is uniform; the boundaries of the strict-good box and of E have measure zero. Therefore the exact limiting live mass is
\[
\int_E \mu_H\{z:\|\beta_i t+z_i\|>h\ \forall i\}\,dt .
\]
This is not generally ell alpha^r. Only Lambda=0 automatically yields that product. Homogeneous relations have beta zero on Lambda; affine relations retain the slow t-dependent offsets. This classifies every subsequential limit and explains precisely what a physical marked residue must keep.

## 3. Two explicit obstructions to the independence shortcut

For v,2v and h<1/3, the limiting good fraction on any positive-measure fixed union of intervals is 1−3h, not (1−2h)²: the two bad arcs overlap in measure h on their shared phase circle. For h=14/183 this is 47/61, rather than (155/183)².

For r consecutive high speeds v,...,v+r−1, their bad phase centers at t are −jt for 0≤j<r. If 2h>1/r, the interval
\[
 |t-1/r|<(2h-1/r)/(r-1)
\]
can be shrunk if necessary to maintain the cyclic ordering of these centers. There every successive gap is ≤1/r+(r−1)|t−1/r|<2h, so the high speeds' bad intervals cover the whole fast phase circle, regardless of v. At r=7, h=14/183, this blocks an open neighborhood of t=1/7 inside the core-good set for C={1,...,6}; the radius above is 13/7686, small enough to maintain cyclic order. This is exact at every height. It does not block every core component; hence it is a counterexample to uniform local independence, not LRC14.

## 4. Concrete seven-high certificate at n=14

For C={1,...,6}, h=14/183, the endpoint grid has denominator 10980=183*lcm(1,...,6). Checking the 10980 open grid cells by their integer midpoints gives 4596 good cells in 12 runs, so ell=383/915, J=12. alpha=155/183, m=269, K=536 (exact integer ceiling). A sum of ceilings at resolution 10^−6 gives H_536≤6862558/1000000<7; hence B<6. The maximum version of R may be replaced by the conservative integer 34216596, obtained as ceil(4*12*6^7/(3 ell alpha^7)), which also exceeds J/ell. Here pi>3. Every seven-high beater on this core must therefore have a nonzero coefficient vector of sup norm at most 536 and |a·v|<34216596. The remaining set is finite in relation types, not in speeds. Endpoint replay: for j=0,...,10979, with t=(2j+1)/21960, require min(c(2j+1) mod 21960,21960−that residue)>1680 for c=1,...,6. Count runs cyclically. (Endpoints themselves are immaterial to the positive measure result.)

The [previous contiguous-core multipatch theorem](https://github.com/eliottcassidy2000/each-problem/commit/f0ad0f591bf5e629f04f8c77facdc986107447f5) already closes up to five huge speeds at n=14 without a relation condition. The current theorem treats all r with a fixed positive-measure core, reduces the remaining genuinely correlated configurations to finite bounded relations, and shows why the [opposing-parity conflict tariff](https://github.com/eliottcassidy2000/each-problem/commit/80826319392a55c7c439fd1a46f4e074fecc78c3) cannot simply be replaced by independent products. General covering-min and LRC remain open.
