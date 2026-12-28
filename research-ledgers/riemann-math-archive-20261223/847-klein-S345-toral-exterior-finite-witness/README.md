# Transfer 847 · Klein S345: a finite exterior-determinant witness for toral constant terms

Source: [S345 / THM-1530](https://github.com/eliottcassidy2000/math/commit/33c96471c97fde55fb0b6b8b2f2edffae93b1188), read relevant proof and corrections. The archive's historical statement that the toral problem is open outside extreme weight one is not current: [Duistermaat–van der Kallen, 1998](https://webspace.science.uu.nl/~kalle101/powers.pdf) already prove the full multidimensional convex-hull criterion. Also [Wilson's 2026 face-isolation preprint](https://arxiv.org/abs/2607.23887) addresses the genuine two-variable Gaussian conjecture. This note gives a self-contained one-variable **finite witness bound**, a finite marked reconstruction, and a correction to the heuristic radial leading-symbol reduction. No new general GMC or multidimensional toral result is claimed.

## The exterior determinant

Let Lambda(u)=u^(-M) R(u) with M,N>=1, R degree D=M+N and endpoint coefficients a0,aD!=0. The Laurent support spans both signs. Put B=binom(D,M). Then some positive power m<=B has CT(Lambda^m)!=0.

More precisely, with c=(-1)^(M+1)a0, form the companion matrix C(t) of R(u)-u^M/t, normalized to monic. Define

J(t)=det(c t I_B - exterior^M C(t)).

Then J(t) is an ordinary nonzero polynomial of degree B, leading coefficient c^B, and its order of vanishing at t=0 equals the first positive m with CT(Lambda^m)!=0. This is a direct finite determinant witness; a lower bound on support-only return length is not enough because complex coefficients can cancel. The bound B is not asserted sharp in general.

### Proof

Write F(t)=sum_(m>=0) CT(Lambda(u)^m) t^m. For sufficiently small |t| this analytic series is the circular contour integral of u^(M-1)/(u^M-tR(u)) du/(2 pi i), since the geometric series is uniformly convergent on |u|=1. Let w_1(t),...,w_M(t) be the M small roots of u^M=tR(u) and W(t) their product. Rescaling u=t^(1/M)y shows those roots tend to 0 with individual scale t^(1/M) and W(t)~ct. The N other roots have scale t^(-1/N) by rescaling u=t^(-1/N)y; the limiting nonzero roots of a_D y^N=1 are simple, so there are no further roots. For small t off 0 both groups consist of simple roots. The small-root product is single-valued holomorphic near 0, because it is symmetric under permutation of the small branches and is bounded there.

The residues give F(t)=t W'(t)/W(t): differentiating w^M=tR(w) gives t w'=w^M/(M w^(M-1)-t R'(w)). Hence

W(t)=ct exp(sum_(m>=1) CT(Lambda^m)t^m/m).

All D roots are eigenvalues of C(t). Its Mth exterior power has B eigenvalues P_S equal to products of each M-element root subset. Thus J(t)=product_S (ct-P_S), a Laurent polynomial in t because C has entries polynomial in 1/t. As t->infinity (away from 0), C(t) has a finite limit, so the largest power of t in J is exactly B with coefficient c^B!=0.

At t->0 on a fixed ray, for a subset containing k small roots the product has a nonzero leading coefficient and exponent k/M-(M-k)/N. Except for the subset of all M small roots this exponent is strictly less than 1, hence ct/P_S tends to zero. The product of ALL subset products equals (product of all roots)^binom(D-1,M-1), a nonzero constant, since the ratio of constant and leading coefficients of R-u^M/t is independent of t. Therefore the product of all OTHER factors (ct-P_S) is asymptotic to a nonzero constant times 1/t.

If every positive constant term vanished then W=ct, forcing J identically zero, contradiction. If r is the first nonzero positive constant term, ct-W(t) has exact order r+1, with leading coefficient -c CT(Lambda^r)/r. The other factors contribute order -1. Thus J has order r at zero; in particular it has no negative powers. With degree B we get r<=B. QED.

If the support is one-sided with no zero exponent all positive moments vanish by grading; if the support does not span both signs but contains a nonzero constant coefficient, CT(Lambda) already detects it. The all-degree one-variable classification follows, in agreement with the classical theorem, and a finite exact check now suffices on each support interval.

Example: Lambda=u^-2+u^-1+u-u^2 has CTs 0,0,0,-12 at m=1,2,3,4. The support already has a length-two return, but signed cancellation delays it. For extreme weight -1, B=D and the bound is attained by u^-1 + u^N (first return N+1); the two-exponent general case has first return (M+N)/gcd(M,N).

## A finite marked coefficient decoder, optimal in number of scalar reads

The unmarked F reads only the small-root product W (up to c), not all small branches. For j>=1 the marked series F_j(t)=sum_m CT(u^j Lambda^m)t^m satisfies

F_j(t) = (t/j) d/dt sum_(i=1)^M w_i(t)^j.

This follows by the same residues, weighting the numerator by u^j. Given a0, F and F_1,...,F_(M-1) determine the small branch polynomial by integration and Newton identities: the first M-1 power sums give its first M-1 elementary symmetric coefficients, and W supplies the last. No branch labels are required; the boundary between the M small and N large branches is required.

There is also a finite triangular decoder requiring exactly D+1 scalar polynomial observations. First obtain a0=CT(u^M Lambda). For k=1,...,D choose m=ceil(k/M), j=Mm-k in {0,...,M-1}. Then

CT(u^j Lambda^m) = [u^k]R(u)^m
= m a0^(m-1) a_k + a polynomial in a0,...,a_(k-1).

The leading multiplier is nonzero, so these observations recover every coefficient recursively. For a fixed known M,D with a0 aD nonzero, no fixed bank of fewer than D+1 complex polynomial-valued scalar observations can be injective on this full open coefficient space: the dimension-of-fibers theorem gives positive-dimensional generic fibers. This is a noiseless polynomial-observer statement, not a bit-complexity bound. It does not imply that fewer full infinite series cannot suffice.

## Why the archive's radial leading-order formula needs a correction

For a shared radial polynomial h(r) and Lambda(u), factorization yields E[(h(r)Lambda(u))^m]=E[h(r)^m] CT(Lambda^m) exactly. The [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/e7aaaa7d658072af3f16e3680d9814994ceb9b63) shows that a subleading radial coefficient contributes a nontrivial nonzero exp(a/d) in this product, so naive leading-radial replacement can already lose a multiplicative constant.

Worse, a one-sided top symbol may hide actual balanced lower-weight moments. P=Z^2+W with W=conjugate Z has leading radial exponent 1 and top symbol u^2, all nonzero constant terms of whose powers vanish. Yet E[P^(3k)]=binom(3k,k)(2k)!, since angular balance picks k copies of Z^2 and 2k copies of W. By Wick this is nonzero for all k>=1. Thus our finite toral bound cannot be applied to the top radial symbol as if it proved arbitrary Gaussian moment vanishing. The source already labeled this a heuristic; the example pins down its failure mode.

## Exact replay

1,080 random Gaussian-integer Laurent polynomials with M,N in {1,2,3}, 120 each, forced zero constant coefficient and nonzero endpoints, computed by exact pair-integer convolution; each has a nonzero constant term by B. Five additional exact symbolic compound-matrix checks:

|M,N|R coefficients ascending|J(t)|first m|
|---|---|---|---:|
|1,2|1,0,0,1|t^3|3|
|2,1|1,0,0,1|-t^3|3|
|2,2|1,1,0,-1,1|t^3(t-1)^2(t+2)|3|
|2,3|1,0,0,0,0,1|t^5(t^5+2)|5|
|2,2|1,1,0,1,1|t^2(t+1)^2(t^2-2t+2)|2|

In each example the order of the exact polynomial equals the first nonzero constant term. The delayed signed cancellation example above was separately computed exactly.

## Three fresh crosswalks and a peer read

- [Laurent shared phase budget](https://github.com/eliottcassidy2000/abstract-structures/commit/37a9d9a2ef3d691f428abcea73821d2df54feb06): exact scalar clock length is governed by the signed support, not merely the number of present exponents. Here the B-dimensional determinant tracks products of physically distinguished roots rather than just signed-step support.
- [Four-point Pfaffian entropy witness](https://github.com/eliottcassidy2000/numerology/commit/0fc698174c116a495e085b5de49e0c321a6573fc): all pair supports have trivial square, while higher exterior marks detect hidden differences; analogous to first-return support not detecting cancellation. Not the same statistic.
- [Marked Newton edge and return semigroup](https://github.com/eliottcassidy2000/translations/commit/9f27afd481539ed0b1efddcfda7be866ba6a52aa): the precise support-only return language has a finite conductor but explicitly does not resolve cancellation. The determinant now certifies at least one actual nonzero coefficient at a bounded power.
- [Peer joint vertex register](https://github.com/eliottcassidy2000/each-problem/commit/9ed6bd1a72c4bdc39f0944e8bab53c0e8d71e9f4) demonstrates a genuine marked vs marginal read distinction; the small-root product is similarly only one symmetric coordinate, while the marked series recover the boundary factor.

Next: is the binomial bound improvable to polynomial in M+N by exploiting the rank-one parameter dependence of the companion matrix? This would be a quantitative refinement of the classical theorem, not a new solution of GMC(2), Chan-Pak or Collatz.
