# First negative score cumulant: a four-valent crossover at 3.5538355…

For a uniform random n-site tournament use the central score event $I_v=1_{\{a\le d^+(v)\le n-1-a\}}$ for $1\le a\le\lfloor(n-1)/2\rfloor$. Write $b=n-1-2a,\ N=n-2,\ q=b+1$. The order k cumulant is on **different** vertices. This continues the [fixed-order sign dichotomy](https://github.com/eliottcassidy2000/each-problem/blob/f760c481fc14db484c165d86b0a1b16deaa7f3d2/tournaments/lagrange-score-window-cumulants-gram-oscillation.md) and the [growing Euler-tour estimate](https://github.com/eliottcassidy2000/each-problem/blob/0b4c219a4a4f8a0b3d4e8599ab60eb011fbc4d69/tournaments/lagrange-growing-window-cumulants-euler-tour-bound.md). Use their star coefficients $w_{2d}$, so $w_2<0$.

**Result.** If $b=o(n)$ and $\liminf b/\sqrt n>\sqrt3$, the first k with a negative joint cumulant exists for all sufficiently large n, and
$$
 k_{\rm first}\sim \sqrt{x_*}\sqrt{\frac{(N-1)(N-2)}{q^2-3N+2}},
\qquad 12.6297472 < x_* <12.6297473 .
$$
In particular for $\sqrt n\ll b\ll n$ (both ratios tending to zero in the smaller-over-larger direction), $k_{\rm first}\sim 3.553835575\ldots\, n/b$. If $\limsup b/\sqrt n\le\sqrt3$, every order from 3 through any fixed multiple of $\sqrt n$ is eventually positive. This does not assert a negative order exists in the latter regime.

## Uniform limit

Let $D_r$ count connected pairings of four distinguishable half-edges at each of r labelled vertices; loops and parallel edges are allowed. Define
$$
F(x)=1+\sum_{r\ge1}\frac{2D_r(-x)^r}{r!\,24^r(2r-1)!}
=1-\frac{x}{4}+\frac{x^2}{36}-\frac{11x^3}{5760}+\cdots.
$$
Let $k\to\infty$ with $k^2\Delta$ bounded, where $\Delta=1/N+(q/N)^2$. Then
$$
\frac{\kappa_k(I)}{(k-1)!\,|w_2|^k/2}=F(k^2 w_4/w_2)+o(1),
\qquad \frac{w_4}{w_2}=\frac{q^2-3N+2}{(N-1)(N-2)}.
$$
The ratio follows from the boundary polynomials of degree three and one.

**Uniform tail.** Normalize by the cycle contribution as in the display. If a connected simple even graph has m edges write $r=m-k$ for its excess. For $1\le r\le k$ the earlier Euler-tour proof, before geometric simplification, bounds the normalized absolute sum at excess r by
$$
(32\mathrm e\,k^2\Delta/r)^r.
$$
The star estimate in that proof only requires $2j\le N/2$ for degree $2j+2$, automatic here for large k. Thus this part has a summable bound uniform in k for bounded $k^2\Delta$.

For $r>k$, count graphs of degrees $2d_i$ by pairing stubs. There are at most $(2m-1)!!/\prod_i(2d_i)!$ simple graphs (each simple graph has exactly the denominator many labelled realizations). Multiply by the star ratios $\prod_i d_i!(8\Delta)^{d_i-1}$ and use $d!/(2d)!\le1/d!$. Summing over the lists and using the multinomial theorem bounds the normalized contribution by
$$
\frac{2(2m-1)!!}{(k-1)!}\frac{k^m}{m!}(8\Delta)^r
\le \frac{2(2k)^k}{(k-1)!}(16k\Delta)^r .
$$
The sum for $r>k$ tends to zero since the prefactor is at most exponential in k and $16k\Delta=O(1/k)$. Both estimates control **absolute** error.

**Fixed excess.** At fixed $r\ge1$, let s vertices have degree greater than two. Then $s\le r$. For $s<r$ the tour bound summed over these choices is $O_r(k^{s+r}\Delta^r)=o(1)$: the s positions cost $O_r(k^s)$, their excess compositions are bounded in number and the factorial ratio costs $O_r(k^r)$. Thus $s=r$ survives, with all r branch vertices of degree four and the rest of degree two.

Suppress the degree-two paths. Every resulting connected pairing has $2r$ edges. Order and orient them deterministically by their stub names, then distribute the remaining $k-r$ labels as ordered lists on the edges. Before enforcing simplicity there are
$$\binom{k}{r}D_r(k-r)!\binom{k+r-1}{2r-1}$$
choices. The proportion giving a nonsimple graph is $O_r(1/k)$: even requiring at least two internal labels on every edge changes the weak-composition count by only that fraction, and suffices for simplicity. Each simple labelled graph occurs exactly $24^r$ times from labelling its four incidences at each branch point; the ordering convention introduces no further factor, even on a subdivided loop. After dividing by $24^r$ and by the cycle count $(k-1)!/2$, the leading count is $2D_r k^{2r}/(r!24^r(2r-1)!)$. Its signed relative weight is $(-w_4/w_2)^r$ since each edge contributes a minus sign. This proves the uniform limit by the tail estimates.

## Sign crossing and exact arithmetic

Write $T_r=(4r-1)!!$. Choosing the component of vertex one gives
$$D_r=T_r-\sum_{i=1}^{r-1}\binom{r-1}{i-1}D_i T_{r-i}.$$
Using $D_r\le T_r$ and $\binom{4r}{2r}\le16^r$ gives the coefficient bound $4r/(6^r r!)$. Hence F is entire, strictly positive at nonpositive x, and on $[0,13]$ the truncation after degree 40 and its derivative both have error below $10^{-30}$ (bound by twice the first omitted majorant with an extra factor r). The rational code below checks every degree-39 Bernstein coefficient of minus the truncated derivative after scaling $x=13t$ is greater than .007. It also checks the two signs bracketing the first root. Therefore F decreases strictly through a simple zero there.

In the stated first regime, $w_4/w_2$ is positive, tends to zero and is comparable to $\Delta$. For every fixed small $\epsilon>0$, all orders with $k^2 w_4/w_2\le x_*-\epsilon$ are eventually positive for $k\ge3$: any contradicting sequence has either a fixed subsequence or a growing one covered by the uniform limit. Taking the first integer with $k^2w_4/w_2\ge x_*+\epsilon$ gives a negative value for large n provided $x_*+\epsilon<13$. This proves the asymptotic, not a monotonicity assertion about all subsequent cumulants. In the second regime the argument of F has nonpositive limsup for $k=O(\sqrt n)$, so the same subsequence argument proves positivity.

```python
from fractions import Fraction as F
from math import comb, factorial as f
D=[1];T=[1];a=[F(1)]
for r in range(1,41):
    T.append(f(4*r)//(2**(2*r)*f(2*r)))
    D.append(T[r]-sum(comb(r-1,i-1)*D[i]*T[r-i] for i in range(1,r)))
    a.append(F(2*D[r],f(r)*24**r*f(2*r-1)))
def P(x):return sum(y*(-x)**i for i,y in enumerate(a))
B=[sum((-1)**(i+1)*a[i]*i*13**(i-1)*F(comb(j,i-1),comb(39,i-1))
       for i in range(1,j+2)) for j in range(40)]
tail=8*41**2*F(13,6)**41/f(41)
assert tail < F(1,10**30)
assert min(B)>F(7,1000)
assert P(F(126297472,10**7))>tail
assert P(F(126297473,10**7)) < -tail
print(float(min(B)),float(tail))
```
