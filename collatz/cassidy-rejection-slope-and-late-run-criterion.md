# The density is the slope of a two-valued rejection count

This is an alternative to the [accuracy-index construction](https://github.com/eliottcassidy2000/each-problem/commit/12f9d8e87c60f190588db6724209ea0c8272b94c), with the same analytic inputs for the balanced cut. It gives a quantitative test, not a proof that the desired rejections occur.

Let $F_n$ be 2000 times the smallest reciprocal mass in a class modulo 2000 at inverse cut n, growing from 1 with cost $x\,3^{J_4(x)}$ up to first arrival as in the linked proof. Thus $F_n\to\delta_1\mu$, $\mu=\log(4/3)/2$. Set
$$
\mu_n=\sum_{i=0}^{n-1}\frac1{(2i+1)7^{2i+1}},\quad
p_n=\min(1,F_n/\mu_n),\quad
S_m=\left\lfloor C_{80}+\sum_{n=1}^m p_n\right\rfloor.
$$
Here $\mu_n\uparrow\mu$ by the atanh series and $p_n\to\delta_1$. The cut is finite with integer costs. The [Cassidy intercept](https://github.com/eliottcassidy2000/proven-conjectures/commit/47100b810790a2442de2bf6fd27171fedabe68c9) is computable by interval bisection and irrational, so a rational partial sum never causes an undecidable equality at an integer. Other intercepts work too; there is no dynamical privilege to this choice.

## Two-valued observable

Put $b_n=S_n-S_{n-1}$, either zero or one, and set $h(n,2)=-2000b_n$, zero in every other column and on row zero. This provider is computable, without an oracle for an infinite hitting time. The [actual Stokes definitions](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean#L7-L26) at L=0 give digits zero before position 2 and $5b_n$ thereafter. For $b_n=1$ rejection means $5(k^2-2)>k^3$ for $k\ge2$, exactly k=2,3,4. Thus an emitting row rejects precisely at stages $2^{n-1}$ times 1,3,5. Different rows have different valuations.

For any consecutive interval of rows,
$$
\left|\sum_{a<n\le a+\ell} b_n-\sum_{a<n\le a+\ell}p_n\right|<1
$$
by telescoping floors. In particular $S_m/m\to\delta_1$. If R(X) counts actual rejected stages through X and $m=\lfloor\log_2 X\rfloor+1$, then
$$
3S_{m-3}\le R(X)\le 3S_m\quad(m\ge3),\qquad
R(X)/(3\log_2 X)\longrightarrow\delta_1.
$$
Raw stage density is always zero. One must keep the dyadic logarithm, not divide by X. Nor is SpecNonhalt a full-convergence test: any positive density forces infinitely many rejections for **this** provider.

## Local criterion, not a rate claim

At each fixed length L:
* Arbitrarily late runs of L consecutive emitting rows imply $1-\delta_1\le1/L$. Indeed on such a run $\sum(1-p_n)<1$, and those sums tend to $L(1-\delta_1)$ as their starting row tends to infinity.
* If $1-\delta_1<1/L$, there are arbitrarily late runs of length L. Otherwise splitting the tail into length-L blocks would give at least one silent row per block, contradicting the limiting density.
* Even more, if $1-\delta_1<1/L$ each sufficiently late length-L interval has at most **one** silent row, by the same discrepancy inequality. The equality case is deliberately left out of the strict converses.

Hence arbitrarily long runs of rejections along successive **powers of two** are equivalent to density one and, on the stated source inputs, full Collatz. Arbitrarily late 2000-runs force $\delta_1\ge1999/2000$; even 327-runs suffice to put the deficit below $C_{80}$, since $1-\cos(0.9968\pi/40)>1/327$ and $1-C_{80}>0.9968$. For the latter inequalities use $3.14<\pi<22/7$ and the quadratic and quartic Taylor bounds. It is the asymptotic run length, not one observed long run, that gives a density certificate.

With the [clipped carry failure bound](https://github.com/eliottcassidy2000/each-problem/commit/a31b910d4abcb4608ec16fe66a7450cb8726d6eb) one failing start ≤N would forbid arbitrarily late runs of every integer length larger than $20 N (\log 2)(2^p-1)/p$ for the period p defined there. This says what further estimate suffices, not how to obtain it.

**Arithmetic check, independent of any Collatz sampling.**

```python
from fractions import Fraction as F
x=F(9968,10000)*F(314,100)/40
assert x*x/2-x**4/24>F(1,327)
assert (F(22,7)/40)**2/2<F(32,10000)
from itertools import product
for w in product((0,1), repeat=10):
    stages=[(2*k-3)*(1<<i) for i,b in enumerate(w) if b
            for k in range(2,9) if 5*(k*k-2)>k**3]
    assert len(stages)==len(set(stages))==3*sum(w)
    for m in range(3,11):
        r=sum(z<2**m for z in stages)
        assert 3*sum(w[:m-3])<=r<=3*sum(w[:m])
print("327 cutoff and 1024 stage patterns passed")
```
