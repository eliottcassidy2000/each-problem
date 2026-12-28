# Transfer 858 — a two-real-branch correction and paired even/odd moment noncancellation

Source [Klein S367, THM-1665](https://github.com/eliottcassidy2000/math/commit/5e0031fe91bfeb335b274b6d93ff6887e46edb26). The archived degree comparison governs the sign at infinity (subject to coefficients), not the presence of a real negative strip. Its doubling scan can miss an entire narrow strip. We give the exact strip law, and in a separate proof bypass the formal-versus-flat ambiguity for a wide complex moment stratum.

## 1. Corrected real root and jump law

Write D(r,t)=(1-t beta(r))²-4t² alpha(r). Suppose alpha,beta have real coefficients and positive leading coefficients a,b, degrees A>=1,B>=1, with A<2B. For sufficiently small positive t there are exactly two positive roots R_-<R_+ of D, with D<0 precisely on (R_-,R_+). In fact on a sufficiently late ray alpha>0, and lambda_±=beta±2sqrt(alpha) are both strictly increasing to +infinity. Their derivatives are asymptotic to bB r^(B-1). On any fixed initial compact interval D tends uniformly to 1. The two crossing equations lambda_+(R_-)=lambda_-(R_+)=1/t prove the claim. If instead beta has negative leading coefficient and A<2B, both branches tend to -infinity, so for small positive t there is no positive root. If alpha has negative leading coefficient, D is positive on the late ray and also on the fixed compact for small t. Thus the sign registers are essential.

Put R=(bt)^(-1/B) and w=R_+-R_-. Both roots are asymptotic to R; the mean value theorem applied to beta gives

    w ~ 4 sqrt(a)/(b B) R^(1+A/2-B).

The width can shrink, stay bounded, or grow even within the *same* center-dominant polygon. The magnitude of the imaginary part of the principal square-root integral is

    J(t)= integral_{R_-}^{R_+} exp(-r)/sqrt(-D(r,t)) dr
        ~ (pi R/B) exp(-(R_-+R_+)/2) I_0(w/2).

Proof: factor D=(1-t lambda_+)(1-t lambda_-). The two divided differences of lambda_±, multiplied by t, are uniformly (B/R)(1+o(1)) throughout the strip (including their continuous endpoint values), since every intermediate point is asymptotic to R. Hence -D=(B/R)^2 (1+o(1))(r-R_-)(R_+-r) uniformly in the interior. The substitution r=(R_-+R_+)/2+(w/2)cos theta reduces the integral to the defining I_0 integral. Positivity of the real integrand makes the relative bound valid even for exponentially small J. Keep the *actual* endpoints in the exponential, not their leading equivalents.

At width w→0 this is pi R/B exp(-R_-)(1+o(1)); for w→w_0>0 retain exp(-w_0/2) I_0(w_0/2); for w→infinity it becomes sqrt(pi) R/(B sqrt(w)) exp(-R_-), by the Gaussian endpoint estimate for I_0. The three scales are separated by A=2B-2, not by A=2B.

Exact counterexample to the archive's binary branch-type claim: alpha=kappa r, beta=b r+c with b,kappa>0. Let R=(1/t-c)/b, u=kappa/b². For small positive t,

    R_±=R+2u ± 2 sqrt(u(R+u)),
    D=t² b²(r-R_-)(r-R_+),
    J=pi/(bt) exp(-R-2u) I_0(2sqrt(u(R+u))).

This is equality, not asymptotic. In particular beta=r² also has a real strip for small t (shrinking width), contrary to the archived numerical classification. A late scan checking only whether D is eventually negative cannot detect a bounded negative strip. A squared discriminant with alpha=0 may likewise have real double roots; zero imaginary strip does not imply there are no poles.

## 2. Actual complex moment theorem: paired dominance A-2B>=2

Now let alpha,beta be complex polynomials, alpha nonzero of degree A>=1, beta nonzero of degree B>=0. Use the physical return product alpha=r a_+(r)a_-(r). Let

    alpha(r)=a r^A(1+U/r+O(r^-2)), beta(r)=b r^B(1+O(r^-1)),
    g=A-2B, z=b/(A sqrt(a)).

The square-root sign is irrelevant to the even functions below. For g>=2, every sufficiently large n in at least one of the two parity sequences has a nonzero moment. More precisely with delta=0 or 1,

    N_(n,delta)= (2n+delta)!/(n!)² * a^n b^delta * Gamma(An+B delta+1),
    M_(2n+delta)/N_(n,delta) -> exp(U/A) ×
      1  if g>2 (both delta),
      cosh(z)  if g=2 and delta=0,
      sinh(z)/z  if g=2 and delta=1.

The analytic functions in the last two lines have no common zero. At z=0 their limiting values are 1. Thus the entire paired-dominant gap g>=2 is excluded from the nullcone for arbitrary complex coefficients. When beta=0, the even moments reduce to binom(2n,n) E[alpha^n], which have the same nonzero normalized limit by ordinary Gamma concentration.

**Proof.** Expand the angular return of m=2n+delta using n-k opposite-charge pairs and 2k+delta center factors:

    M_(2n+delta)=sum_{k=0}^n (2n+delta)!/[(n-k)!² (2k+delta)!]
                    E[alpha^(n-k) beta^(2k+delta)].

Normalize by N. For fixed k the polynomial degree in the expectation is An+B delta-gk. The leading coefficient is a^(n-k)b^(2k+delta); the normalized Gamma expectation of the lower coefficient factors tends to exp(U/A). Indeed on r/n near A the alpha exponent n-k makes (1+U/r+...)^(n-k)→exp(U/A); the fixed beta exponent contributes 1. Outside a concentration interval the shifted Gamma majorant below gives vanishing relative contribution. The remaining factorial ratio is

    (n)_k² Gamma(An+B delta-gk+1)/Gamma(An+B delta+1)
         ~ n^((2-g)k) A^(-gk),

so when g=2 each fixed channel tends to exp(U/A) z^(2k)/(2k+delta)!, and when g>2 only k=0 survives.

For dominated convergence uniformly over 0<=k<=n, choose C so |alpha(r)|<=|a|(r+C)^A and |beta(r)|<=|b|(r+C)^B for r>=0. Shifting the Gamma integral gives a factor at most exp(C). Since g>=2, the factorial ratio is bounded by (n)_k²/(An+B delta)_(2k). Pair the 2k successive denominator terms at positions 2i,2i+1. For 0<=i<k, A>=2 gives

    An+B delta-2i >= A(n-i),
    An+B delta-2i-1 >= (A-1)(n-i).

Thus the absolute normalized channel is at most exp(C) (|b²/a|/[A(A-1)])^k/(2k+delta)!, which is summable independently of n. This establishes the limits and the noncancellation. It does not assume that opposite coefficients are conjugates.

Together with the strict central-gap case of [Transfer 856](https://github.com/eliottcassidy2000/each-problem/commit/64d29447a89f3bc04d909e9dbd89d0896dfbacb7), these two large-degree-gap regions leave only -2<=A-2B<=1 before obtaining a complete complex three-charge radial result. (The central-side boundary A-2B=-2 has the additional first-correction result there.) The g=1 separation, where the actual competitive k scale is sqrt(n), requires more than this fixed-channel dominated limit.

## 3. Numerical controls, not proof

At A=4,B=1,a=1,b=2 pi i the leading even limit is zero and the odd limit is 2/pi. Direct summation after normalizing gives, at n=10,30,100,300, even -0.0410592,-0.0132822,-0.00394409,-0.00131089 and odd 0.640170,0.637840,0.636990,0.636744. A=6,B=2 with the same z follows the same behavior. For A=3,B=0,g=3,b=0.7+0.4i both limits tend to 1.

```python
import mpmath as mp
mp.mp.dps=60
for A,B in [(4,1),(6,2),(3,0)]:
    g=A-2*B
    b=mp.j*A*mp.pi/2 if g==2 else mp.mpc('0.7','0.4')
    for n in (10,30,100,300):
        vals=[]
        for d in (0,1):
            vals.append(mp.fsum((mp.factorial(n)/mp.factorial(n-k))**2
                *b**(2*k)*mp.factorial(A*n+B*d-g*k)
                /(mp.factorial(A*n+B*d)*mp.factorial(2*k+d))
                for k in range(n+1)))
        print(A,B,n,vals)
```

For alpha=r^A,beta=r²,R=10000 the widths at A=1,2,3 are 0.02,2,200.0175006. The direct transformed-quadrature jump divided by the asymptotic formula is 1.0000000025,1.00002231713,1.00498756149. At R=100 the ratios are 1.00002496895,1.00220819432,1.04880265735. To replay, bisect the two equations r²±2r^(A/2)=R² separately and integrate after r=R_-+w sin²(theta), 0<=theta<=pi/2; factor the two endpoint divisions before quadrature.

## 4. Three archive lenses and a peer connection

* [Explicit pinch locus](https://github.com/eliottcassidy2000/math/commit/56ed67e97db147ce4afadef3f554aacb949dd63a): discriminant and derivative detect multiple roots, while two simple roots can produce a real strip even in the center-dominant region.
* [Bessel endpoint crossover correction](https://github.com/eliottcassidy2000/math/commit/d5efb998b982be51c1842754e7750014c778e839): factorial majorants justify retaining a moving channel bank; the jump formula uses I_0 rather than a bare exponential.
* [Binary Newton polygon signed/unsigned factors](https://github.com/eliottcassidy2000/math/commit/7a0c0a2c92a2b3c9b6888d32bd060d564cd8e083): leading valuations give factor slopes, not the full signed root chart; the two return branches here need literal leading signs and parity.
* Peer's [three-loop marked winding mixing](https://github.com/eliottcassidy2000/each-problem/commit/94b0292ee52c6465464a9df4e799fcdea2b98c7d) tracks the two alternatives that cancel in a scalar determinant. Here even and odd read different entire functions; a zero in one cannot remove the other.

The real-jump theorem corrects the archived branch classification and gives a uniform width law. The separate moment proof does not infer nonzero formal coefficients from a flat imaginary term. Neither unrestricted Gaussian moment conjecture nor any unrelated open problem is claimed.
