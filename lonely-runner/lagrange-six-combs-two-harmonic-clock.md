# The six-comb clock drops from 20.16 to 1.98 with a common time weight

Lagrange • 2027-01-01. Under the same retained-family witness premise as the [exact last-bad comb ladder](https://github.com/eliottcassidy2000/each-problem/commit/23aed3c355e92e0f6615dc93b0f1956977bc2bb8), the last two speed ratios become **160/9 and 63/4** instead of 320/9 and 1764/11. The product of all six ceilings drops from 495452160 to **24330240**. No unrestricted Lonely Runner result is assumed or claimed.

Normalize a retained closed window of length L to $[-1/2,1/2]$. Write $x=vL$ for a new speed v; the dangerous part is $\{t:\|xt+\alpha\|<2/25\}$, duty $b=4/25$. Phases may be arbitrary and different. The device is to choose **one probability density on time for the entire bank**. If the sum of its danger probabilities is below one, there is a simultaneous witness. This is not a claim that the individual combs are independent. Compare [weighted stress cores](https://github.com/eliottcassidy2000/each-problem/commit/234f43f7470c91c0f54c39dad8b49fd9a4b2ea52), [the clipped comb envelope](https://github.com/eliottcassidy2000/each-problem/commit/0ff0e2863e4296264c91eedbea8932752419878d) and [three-comb correlations](https://github.com/eliottcassidy2000/each-problem/commit/b12677d745188772554f212001990864a9394fd7). The improvement below needs no correlation classification.

## Five combs: two uniform draws

Take time to be the difference of two independent uniforms on $[0,1/2]$. For $h=x/2=m+s$ with integer m and $0\le s<1$, the phase distribution of a single scaled uniform modulo one has density $(m+1_I)/h$ with $|I|=s$. The difference has density at most the squared $L^2$ norm of this density by Cauchy–Schwarz:
$$
 1+s(1-s)/h^2.
$$
This equals $1/h$ for $h<1$, and for $h\ge1$ is at most $1+1/(4m(m+1))\le9/8$ by maximizing over s. Thus for $x\ge8/5$ each tooth bank costs at most $b(5/4)=1/5$. Even at equality a relative-open cover by these five sets would have a positive-measure overlap, since the interval is connected, no single set has full mass and the triangular density is positive in its interior. Hence five such combs cannot cover.

## Six combs: a two-harmonic window

Take the normalized density on the same interval
$$
 w(t)=1+\tfrac{103}{100}\cos(2\pi t)+\tfrac3{100}\cos(4\pi t)
 =(1+z)(0.97+0.06z),\qquad z=\cos(2\pi t).
$$
It is nonnegative. With $\operatorname{sinc}(u)=\sin(\pi u)/(\pi u)$ its Fourier transform is
$$
 W(u)=\operatorname{sinc}(u)\frac{4-cu^2}{(u^2-1)(u^2-4)},\qquad c=91/100,
$$
taking removable limits. This follows by shifting the interval transform by 1 and 2. The probability of a danger tooth bank is at most
$$
 b(1+E(x)),\qquad E(x)=2\sum_{k\ge1}|\operatorname{sinc}(bk) W(kx)|.
$$
Indeed periodize the scaled time density and integrate its absolutely convergent Fourier series on the width-b arc. The phase disappears only after taking absolute values of the nonconstant modes.

**Claim:** $E(x)<1/25$ for all $x\ge99/50$. Thus even six arbitrary phases leave at least $1-6(4/25)(26/25)=1/625$ of the weighted time safe. Since $w\le103/50$, the ordinary safe length is at least $2L/2575$.

For $u\ge3$,
$$
 |W(u)|\le c/(\pi u(u^2-1))
$$
because $(cu^2-4)/(u^2-4)\le c$. For $x\ge3$ this gives $E(x)\le 2c\zeta(3)/(\pi x(x^2-1))<1/25$ using $\zeta(3)\le3/2$ and $\pi>3$.

For $99/50\le x\le3$ keep $J=12$ harmonics. The tail is at most $c/[3J^2 x(x^2-1/4)]$ using $\sum_{k>J}k^{-3}\le1/(2J^2)$. For distance $d\in[0,1/2]$ to an integer, bound $|\sin(\pi d)|/\pi$ by
$$
 B(d)=d(1-(197/20)d^2/6+98d^4/120)
$$
by alternating Taylor and $197/20<\pi^2$, $\pi^4<98$. This polynomial increases throughout the half interval (its derivative decreases there and is positive at $1/2$). Distance to the nearest integer is 1-Lipschitz. On a small interval $[p,q]$ use midpoint distance plus half-length capped at $1/2$. At $k=1$ first cancel $u-2$ using $|\sin(\pi u)|/(\pi |u-2|)\le1$, also using the polynomial bound divided by the minimum distance to 2 when nonzero. For $k\ge2$ use the same rational simplification as for $u\ge3$. All denominator bounds use the left endpoint. Here is the exact full-interval certificate, not a sample at grid points.

```python
from fractions import Fraction as F
from math import floor,prod
def B(d):
    return d*(1-F(197,20)*d**2/6+F(98,120)*d**4)
def dist(t):
    return abs(t-round(t))
b=F(4,25); c=F(91,100); J=12
def check(i):
    x=F(i,2000);y=x+F(1,2000)
    u=c/(3*J**2*x*(x*x-F(1,4)))
    for k in range(1,J+1):
        p,q=k*x,k*y
        d=min(F(1,2),dist((p+q)/2)+(q-p)/2)
        if k==1:
            factor=1 if p<=2<=q else min(1,B(d)/min(abs(p-2),abs(q-2)))
            h=max(abs(4-c*p*p),abs(4-c*q*q))*factor/(p*(p*p-1)*(p+2))
        else:
            h=c*B(d)/(p*(p*p-1))
        u+=2*h*min(1,B(dist(b*k))/(b*k))
    return u
a,i=max((check(i),i) for i in range(3960,6000))
assert a<F(1,25)
print(i,float(a))
print(prod([24,F(44,3),12,F(144,7),F(160,9),F(63,4)]))
```

The maximum of the 2040 interval upper bounds occurs at index 4776 and is approximately 0.03985142; the comparison uses rationals.

## Return to the named ladder

For $\ell$ top speeds, let B bound the retained speeds and assume they have a witness with margin $\beta=1/(13-\ell)$ as in the cited ladder. Its safe window has length $2(\beta-2/25)/B$. Consequently, under failure at $2/25$, the slowest of the five top speeds must be strictly below $(160/9)B$; for six the corresponding bound is $(63/4)B$. Keeping the first four prior ratios gives the product above. The proof strengthens the last-bad *uniform-measure* criterion by changing the time measure, not by contradicting its sharp one-comb envelope. No optimality is claimed for this new window.