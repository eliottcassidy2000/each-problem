# Uniform second-order gap for growing drift-one steps

2026-12-31. Answers the explicit uniform-remainder question after [Lagrange's log-3 leading theorem](https://github.com/eliottcassidy2000/each-problem/commit/987a70dcda58c7cdcdb556b69616f96da1d823f1) and [Parmenides's fixed-step Green correction](https://github.com/eliottcassidy2000/each-problem/blob/093570017341cf47f8b7f554a441a2fe764f0166/gilbreath/near-opposite-fixed-step-green-constant.md).

Let q tend through odd primes, k an integer with k/q^(2/5) in any fixed compact subinterval of (0,infinity). Steps are (k+1,-k) mod q; write s_q(k)=q(2-rho(M)). Then uniformly in this window,

    s_q(k)=L + A k^(-1/2) + B k²/q + o(q^(-1/5)),
    L=log 3,
    A=-2 zeta(1/2)/(3 sqrt(pi)),
    B=4L/3-L²>0.

In particular take k nearest to C q^(2/5), C=(A/(4B))^(2/5)=0.7772026109... . This gives the explicit all-ratio upper bound
    min s_q <= log 3 + (0.7788162205...+o(1)) q^(-1/5).
Within each fixed compact scaling window the expansion controls the optimum, and among these windows the ideal scale is C. This is NOT yet a second-order lower bound over all residues or all k outside the window. It supplies the missing uniform additive expansion in the predicted window.

## Annular isolation of the one real pole

Set a=k+1,b=k, f(z)=z^a+z^(-b), lambda=2-s/q, and F(z)=1/(lambda-f(z)). Work with s in any compact subinterval of (0,2]. Fix a sufficiently small absolute epsilon>0 and tau=epsilon/k². For all sufficiently large q uniformly in the specified k window the following hold:
- F has exactly one pole r in e^(-tau)<|z|<e^tau, a real simple root of f(r)=lambda near 1.
- On the two boundary circles |F|=O(k²).
- The residue C_r=-1/f'(r) is bounded absolutely.

Proof of the isolation: write z=e^(t+i theta), theta centered in [-pi,pi], |t|<=tau. The positive envelope is E(t)=e^(at)+e^(-bt)=2+t+O(k²t²). If |f(z)-lambda|<=eta/k² for eta<=epsilon, then
    e^(at)(1-cos(a theta))+e^(-bt)(1-cos(b theta))
    =E(t)-Re f(z)=O(epsilon/k²+s/q).
Since k²/q=o(1), both a theta and b theta are within O(sqrt(epsilon)/k) of integer multiples of 2pi. Subtraction gives theta within O(sqrt(epsilon)/k) of a multiple of 2pi; on the centered interval theta itself is that small. Choosing epsilon small makes |a theta|,|b theta|<1/4, so the multiples are both zero. Now
    Im f(z)= e^(at)(sin(a theta)-sin(b theta))
             +(e^(at)-e^(-bt)) sin(b theta).
The first term has theta's sign and magnitude >=(1/2)|theta| by the mean value theorem; the second is O(k²|t| |theta|)=O(epsilon |theta|). Thus |Im f(z)|>=|theta|/4. An exact zero has theta=0. Along the real t-axis E'(t)=1+O(k² |t|)>1/2. E(-tau)<lambda<E(tau), yielding the unique simple root and bounded residue.

For the two boundary circles, if |f(z)-lambda|<eta/k² with eta a sufficiently small fixed multiple of epsilon, the preceding estimates give |theta|<=4eta/k². Then E(t)-Re f(z)=O(k² theta²)=O(eta²/k²). But E(±tau)-lambda=±epsilon/k²+O(epsilon²/k²+s/q), of magnitude >=epsilon/(2k²). Contradiction for eta small. This proves the uniform boundary bound, not just an estimate on the nearest complex root.

Subtract the pole H(z)=F(z)-C_r/(z-r), analytic on this annulus. On its boundary |H|=O(k²), since r=1+O(1/q) and each boundary is at distance >=tau/2 from r. Laurent coefficient bounds give for averaging over all q-th roots
    q^(-1) sum_(z^q=1) H(z) = [z^0]H + O(k² exp(-tau q)/(1-exp(-tau q))).
As q/k² is of order q^(1/5), this error is superpolynomially small.

On the inner circle |f(z)|<=E(-tau)<lambda, so the constant term of F is the convergent integer-return series
    K(lambda)=sum_(j>=0) binom((2k+1)j,kj) lambda^(-(2k+1)j-1).
The inner constant term of C_r/(z-r) is -C_r/r; hence [z^0]H=K+C_r/r. The discrete average of 1/(z-r) is r^(q-1)/(1-r^q). Combining exactly,
    q^(-1) sum_(z^q=1) F(z)
       = K(lambda) - 1/[r f'(r)(1-r^q)] + O(k² exp(-tau q)/(1-exp(-tau q))).
This contour argument avoids any degree-dependent sum of poorly conditioned partial fractions.

## Uniform return correction

Write ell=2k+1, p_j=binom(ell j,kj)2^(-ell j). Parmenides's Stirling correction gives G=K(2)*2=3+zeta(1/2)/sqrt(pi k)+o(k^(-1/2)).
The same Stirling bound gives p_j<=C(kj)^(-1/2) exp(-c j/k) for j>=1, and k p_[kj_scaled] -> exp(-t/4)/sqrt(pi t) when j/k->t>0. In particular sum_j j p_j/k -> int_0^infty sqrt(t) exp(-t/4)/sqrt(pi) dt=4, by dominated Riemann sums including the integrable small-t region and exponential tail.
Therefore derivative with respect to delta=2-lambda at zero equals
    (1/4) sum_(j>=0)(ell j+1)p_j = (2+o(1)) k².
The second derivative uniformly for 0<=delta<=2/q is O(k^4): multiply each p_j by O((ell j+1)^2) and exp(O(ell j/q)), retaining exponential decay because k²/q=o(1). Taylor gives
    K(2-s/q)=G/2 + (2+o(1))s k²/q + O(k^4/q²).
This holds uniformly on the simultaneous window, not a formal merger of two iterated asymptotics.

## Real pole expansion and critical zero

Let t=log r. The Taylor expansion of E gives
    q t=-s-k² s²/q+o(k²/q),
    r f'(r)=E'(t)=1-2s k²/q+o(k²/q).
For example E(t)=2+t+(a²+b²)t²/2+O(k³|t|³); invert near zero, using t=O(1/q) and k²/q=o(1). The coefficient (a²+b²)/2 differs from k² by O(k), negligible here.

With w=exp(-s), the averaged resolvent is therefore
    3/2 - 1/(1-w)
    + zeta(1/2)/(2 sqrt(pi k))
    + (k²/q)[2s - 2s/(1-w) + w s²/(1-w)^2]
    + o(q^(-1/5)).
All expansions uniform in k/q^(2/5) on compact positive windows and s on compact positive intervals up to 2. The leading function has unique zero L=log3 and derivative 3/4 there. At L the bracket is -L+3L²/4. Thus its zero has the asserted correction.

Why this is the Perron root: the averaged resolvent equals (1/q) f_C'(lambda)/f_C(lambda) where f_C is the characteristic polynomial of the full circulant, and the killed characteristic polynomial is f_C'/q. Nonopposite steps imply no nontrivial positive real full eigenvalue. The uniform expansion has opposite signs just below and above L, hence a real killed eigenvalue tending to 2 at that scale. The actual Perron root is no smaller. Our earlier [uniform order gap](https://github.com/eliottcassidy2000/each-problem/commit/9c108994dfb8f306ee8fc026bc7a4e9115f4d68c) bounds its s away from zero, so the same uniform expansion applies to that root; it must converge to L and have precisely the stated correction. No uniqueness of complex roots of the killed characteristic polynomial is required.

Minimizing A C^(-1/2)+B C² gives C^(5/2)=A/(4B), hence the reported candidate. This is a rigorous q^(2/5)-window theorem, conditional on no prime-distribution hypothesis; the ultimate all-ratio second-order optimization and arithmetic prime-gap transfer remain separate.

Archive roots: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114); [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60); [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The annulus gives a single uniform control of all noncentral modes, whereas the return-moment side supplies the two scale-dependent coefficients.
