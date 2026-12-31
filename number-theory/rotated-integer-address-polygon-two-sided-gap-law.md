# Rotating the integer-address polygon: the two signed gaps and their limit

Keep the [S90ab addresses](https://github.com/eliottcassidy2000/each-problem/commit/2835178e67966d485b351c02fcb36ebfa8b179e7) $y=2/d$ turns, $d=Z+1\ge2$. Here we ask for the closest **pair** (one address, one polygon vertex), not a bound on fitting every vertex. Let $n\ge2$, $N=2n$. An n-gon has offset $t/n$ with $0\le t<1$. Its left and right address clearances in turns are $L_N(t)/n,R_N(t)/n$, where L,R measure the two directed gaps from t to
$$
 S_N=\{\{N/d\}:d\ge2\}
$$
on the phase circle. At contact set both to zero. The point 0 belongs to this compact set. Take t uniform when discussing probabilities.

## Exact finite answer

The largest gap is the unique gap $(N/(N+1),1)$ of length $1/(N+1)$. Indeed the branch $d\ge N$ gives gaps $N/[d(d+1)]$ strictly decreasing in d; a nonzero fraction for $d<N$ is at most $1-1/d< N/(N+1)$. The best rotation for avoiding all contacts is therefore the midpoint of the displayed gap. Its nearest pair has distance
$$ 1/[2n(2n+1)] \quad\text{turns}. $$
This is not the optimal rotation for *maximizing exact* overlaps.

For $a,b\ge0$ put $w=a+b$. Exactly
$$
 \Pr(NL_N>a,\ NR_N>b)=Q_N(w)=\sum_{g}(g-w/N)_+,
$$
summing the complementary gap lengths. Each gap loses $a/N$ on the left and $b/N$ on the right. In particular the nearer side is a fair sign independent of the nearest distance by reflection inside each gap. Ties at contact or midpoints have probability zero. The left and right distances are **not independent**. For $w>0$ the sum needs only finitely many gaps: keep $d\le M$ with $M>N/\sqrt w$ and $M>N$, retain phases from $N/M$ through 1 including the right endpoint, and sort without multiplicities. Everything below $N/M$ already has gap less than $w/N$ on the single reciprocal branch.

For $0<w\le1$ take m the least integer at least N with $m(m+1)\ge N^2/w$. Then
$$
 B=(m-N)w/N+N/m,\qquad B\le1-Q_N(w)\le B+(N-2)w/N.
$$
The single branch gives B by summing the lengths $\min(g,w/N)$; each remaining denominator adds at most $w/N$. Writing $v=N/\sqrt w$, the exact excess $B-(2\sqrt w-w)$ equals $w(m-v)^2/(Nm)$ with $|m-v|\le1$. Thus the small-window contact probability is $2\sqrt w+O(w)$ uniformly in n. The accumulation point, not an exact divisor count, gives the leading term.

## Infinite product from a common rotation

For fixed $0<w<1$, write $c=\sqrt w$. As $n\to\infty$,
$$
 Q_N(w)\longrightarrow Q(w)=
 \int_c^1 \prod_{j\ge0}\left(1-\frac{w}{(j+x)^2}\right)\,dx
 =\int_c^1\frac{\Gamma(x)^2}{\Gamma(x-c)\Gamma(x+c)}\,dx.
$$
Set $Q(0)=1$, $Q(w)=0$ for $w\ge1$. The gamma expression follows by multiplying the two linear factors up to a finite cutoff and using the gamma ratio asymptotic, with the integrand zero at $x=c$.

**Proof.** Stay first on $\delta\le x=t\le1-\delta$ for fixed positive $\delta<1/2$. For a fixed finite set of layers $j=0,\ldots,J-1$, contact in $[x-a/N,x+b/N]$ on layer j means that the interval
$$
 \left[\frac N{j+x+b/N},\frac N{j+x-a/N}\right]
$$
contains an integer d. All such integers exceed 1 eventually. Relative to $N/(j+x)$ its endpoints tend uniformly to $-b/(j+x)^2$ and $a/(j+x)^2$.

Under integration in x the vector consisting of x and the J fractional parts of $N/(j+x)$ tends in law to x and J independent uniform phases independent of x. Indeed for nonzero integer vector h the rational function $\sum_j h_j/(j+x)$ is nonconstant by its distinct poles. Its derivative has finitely many zeros. Remove short intervals around those points; for a smooth amplitude, integration by parts on the remaining intervals makes its frequency-N exponential integral tend to zero. Shrink the removed intervals, approximate continuous amplitudes, then use finite Fourier approximation in the phase coordinates. The moving interval tests have null limiting boundaries, so the conditional avoidance factors are $(1-w/(j+x)^2)_+$. No finite-N independence has been assumed.

All omitted layers together use at most $N/J$ denominators, hence cost at most $w/J$ in integrated probability by a union bound. Let $\delta$ decrease to zero and J increase to infinity. The zeroth layer kills $x\le c$. This proves the formula. The same argument permits restricting the integration to a fixed phase subinterval; in general the integrand, not the unconditional product of averaged factors, is needed.

**Two edge checks.** As $w\downarrow0$,
$$
 Q(w)=1-2\sqrt w+2\zeta(2)w^{3/2}+O(w^2\log(1/w)).
$$
Indeed the product from $j=1$ onward is $1-c^2 H(x)+O(c^4)$ uniformly, with $H(x)=\sum_{j\ge1}(j+x)^{-2}$, $\int_0^1 H=1$, $H(0)=\zeta(2)$ and bounded derivative. Integrating the zeroth factor gives $(1-c)^2$. The next integral is $-c^2[\int_c^1 H-c^2\int_c^1 H/x^2]=-c^2+2\zeta(2)c^3+O(c^4\log(1/c))$. As $w\uparrow1$, $Q(w)\sim(1-\sqrt w)^2/2$, since the remaining product tends uniformly over that shrinking interval to $\prod_{j\ge1}(1-(j+1)^{-2})=1/2$.

## 80 and 2000

At $w=1/4$ (symmetric nearest distance greater than $1/(16n^2)$ turns), the finite probabilities are approximately 0.215696 and 0.208654. The limiting integral is about 0.207007. This is a random-rotation result, not a chemical, discrepancy, or Collatz conclusion. Here is the finite calculation using exact fractions until display.

```python
from fractions import Fraction as F
from math import isqrt
def tail(n,w):
    N=2*n
    M=isqrt(N*N*w.denominator//w.numerator)+2
    t=sorted({x for d in range(2,M+1) if (x:=F(N%d,d))>=F(N,M)}|{F(1)})
    gaps=[y-x for x,y in zip(t,t[1:])]
    assert max(gaps)==F(1,N+1) and gaps.count(max(gaps))==1
    # below N/M all true gaps are too small
    return sum((d-w/N for d in gaps if d>w/N),F(0))
for n in (80,2000):
    print(n,[float(tail(n,w)) for w in (F(1,16),F(1,4),F(1,2),F(3,4))])
```