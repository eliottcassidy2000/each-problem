# Exact finite-height triple resonance for an arithmetic progression (S28 transfer 438)

Source: [kind-pasteur S28](https://github.com/eliottcassidy2000/math/commit/025d5809b2fe5af961212d74771608a02f2e51f4), HYP-3950 §5 asks for a triple Farey law and treats high reduced-ratio pair overlaps as independent. Here is an exact correction and a full finite-height result for one consequential three-speed family. This is about danger mass at a fixed clearance, not maximum loneliness or an unrestricted LRC proof.

## Theorem

Write (D_v(h)=\{t\in\mathbb R/\mathbb Z:\|vt\|<h\}), λ for normalized length, and (B_2(x)=x^2-x+1/6) periodically evaluated at fractional parts. Reduce α,β by their gcd to a,b. Then for 0<h<1/2,

    λ(D_α ∩ D_β) = 4h² + [B₂({(a−b)h}) − B₂({(a+b)h})]/(ab).

In particular the S28 small-sum branch at h=1/14 is exact (a+b≤14 gives 1/(7 max(a,b))), but the large-sum branch is not exact independence: at (8,9) the mass is 11/504 rather than 1/49.

For the three-speed AP (N,N+D,N+2D), let n=N/g, d=D/g, g=gcd(N,D); assume N,D>0 and 0<h<1/4. Put ψ(z)={z}(1−{z}). Then

    λ(D_N ∩ D_(N+D) ∩ D_(N+2D))
       = 2h² + 2[ψ((n+d)h) − ψ(dh)]/[n(n+2d)].

At h=1/14 this is a residue-14 table plus an explicit height denominator; its main term is **1/98**, not 1/343. Absolute error is at most 1/[2n(n+2d)]. As N tends to infinity through coprime N,D for fixed D, all pair intersections converge to 1/49, yet the triple tends to 1/98. The safe mass converges to 61/98 rather than (6/7)^3=216/343. A finite list of small reduced pair ratios therefore cannot capture persistent three-way dependence.

## Proof

For the pair, the Fourier coefficients of the centered interval indicator are 2h at zero and sin(2πkh)/(πk) otherwise. Orthogonality on the circle leaves only frequencies (bk,−ak) after gcd reduction. The sum is absolutely convergent by Cauchy-Schwarz; the product-to-sum identity and the absolutely convergent cosine series of the periodic B₂ give the displayed pair law. The Farey threshold follows from the separation between distinct centers j/a and k/b, at least 1/(ab), and the combined half-width h(1/a+1/b). When these just touch, endpoints have zero mass.

For the triple, multiplication by g preserves normalized length; work with n,d coprime. Choose x=(n+d)t mod 1 in (-h,h) and y=dt mod 1. All three danger conditions mean x, x−y, x+y lie in the centered interval modulo 1. If x±y use two integer corrections, their sum must vanish after selecting the unique centered representative x: the error has absolute value <4h<1. Thus there is a centered lift u of y with |x|+|u|<h. (Conversely this diamond implies all three conditions.)

Write t=(j+u)/d mod 1, 0≤j<d, −h<u<h. Since gcd(n,d)=1, nj runs through every residue modulo d. The number of j satisfying the diamond inequality is the number of integers k in

    (n+2d)u−dh < k < nu+dh   (0≤u<h),

because the interval length is 2d(h−u)<d; no residue is counted twice. Reflection doubles the integral. Except on measure-zero endpoints, the count is floor(nu+dh)−floor((n+2d)u−dh). Hence

    T = (2/d) ∫₀ʰ [floor(nu+dh) − floor((n+2d)u−dh)] du.

The antiderivative F(z)=z²/2−z/2+ψ(z)/2 satisfies F'=floor z a.e. and F(−z)=F(z)+z. Both upper arguments equal M=(n+d)h. Integration yields

    T = 4[F(M)−F(dh)]/[n(n+2d)] + 2h/(n+2d),

which simplifies to the theorem. This is a literal lattice-strip count, preserving the 1,−2,1 relation rather than treating the three marginal phases as independent.

## Exact verification

The following complete integer endpoint-sweep replay checks 1,962 coprime (n,d), 1≤n≤80, 1≤d≤40, at h=1/14. Each endpoint denominator divides 14 lcm(n,n+d,n+2d).

```python
from math import gcd,lcm
from fractions import Fraction
from collections import Counter
count=0
for n in range(1,81):
    for d in range(1,41):
        if gcd(n,d)!=1: continue
        speeds=[n,n+d,n+2*d]
        L=14*lcm(*speeds)
        ev=Counter()
        for v in speeds:
            b=L//(14*v)
            for j in range(v):
                a,c=14*b*j-b,14*b*j+b
                intervals=[(0,c),(L+a,L)] if a<0 else [(a,c)]
                for x,y in intervals:
                    ev[x]+=1; ev[y]-=1
        level=last=mass=0
        for x in sorted(ev):
            if level==3: mass+=x-last
            level+=ev[x]; last=x
        r,s=(n+d)%14,d%14
        formula=Fraction(2,196)+Fraction(2*(r*(14-r)-s*(14-s)),196*n*(n+2*d))
        assert Fraction(mass,L)==formula
        count+=1
assert count==1962
```

For d=1: n=1: 1/21; n=2: 1/28; n=13: 1/105; n=14: 1/98; n=15: 19/1785; n=29: 65/6293.

## Archive bridges and next step

* [Klein S90's triple-overlap Bernoulli program](https://github.com/eliottcassidy2000/math/commit/0a49b1af1512dc87c38b3e3d286418b8ecf52159): this specific 1,−2,1 relation has a two-boundary floor primitive; no infinite Fourier tail needed.
* [Mac-mini S14's difference-core flow](https://github.com/eliottcassidy2000/math/commit/8dd0612c1c4bd4bbf1c4b61079720dcafad3773c): high carrier scale preserves AP relations even when the reduced pair ratios all diverge. Here the finite-height error is quadratic, not merely an asymptotic decorrelation claim.
* [Opus S296's geometric Bernoulli discrepancy](https://github.com/eliottcassidy2000/math/commit/c2039ca2735f2325e8aa54ddde3d8b5ca9bad030): the same primitive floor antiderivative yields a signed periodic boundary term rather than a blind absolute arc-count charge. Its Lean theorem concerns the two-point geometry; this new AP identity is not claimed kernel-checked.

Cauchy's [third-order torus law](https://github.com/eliottcassidy2000/each-problem/commit/682097f1971b6ac8ebbf7eeb404d1b9b226919cc) independently gives the same limiting 1/98 and 61/98 values and a general O(g/N) finite-period bound. The exact floor primitive here sharpens that AP discrepancy to O(g²/[N(N+2D)]) and gives its sign.

The prior paired-clock physical phase fence (independent group result, [unequal gaps](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88)) also distinguishes a common fast phase from independent samples, but concerns a finite time window and a different good event. The current exact formula is for full-circle triple intersections. Next: find equally sparse strip primitives for a four-speed relation, and test which signed higher overlaps can be controlled on a *compact core's physical safe arcs*. This result alone neither bounds every unbounded 11-core nor proves LRC(14).
