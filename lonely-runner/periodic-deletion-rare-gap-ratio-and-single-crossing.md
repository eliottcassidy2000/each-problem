# Periodic deletion in the rare maximum-gap law: reversal and arbitrarily small ratios

A [sublinear number of fixed deletions](https://github.com/eliottcassidy2000/each-problem/commit/b3f8a53ee6a8c0ef42742b3e16809d250e7d513c) is invisible to first order. For a fixed periodic mask of positive density there is a finite formula, and **at equal cardinality** neither inequality with the consecutive bank holds universally. This extends the [consecutive-core mixture](https://github.com/eliottcassidy2000/each-problem/commit/25f680760734c045b40a9eb27811378ed377504f) using the individual occupied spacings, not just a [sum of residue spans](https://github.com/eliottcassidy2000/each-problem/commit/be7ec0ed4f026b7bb07a897ac0b81fa7158a272f).

## The finite mixture

Fix a nonempty $B\subset\mathbb Z/m$ of density $\alpha=|B|/m$. For uniform circular time $t$, take phases
$$
 vt\quad(0\le v<q,\ v\bmod m\in B),\qquad Nt,N^2t,\ldots,N^kt
$$
modulo one. Let $M$ be their largest circular gap, $n=\alpha q+O_m(1)$ the actual number of slow labels. Assume $k\to\infty$, $q\log k/k\to\infty$, $kq/N\to0$ with integer $q,k,N$. Put $z=e^{-y}$ for fixed real $y$, $x=(\log k+y)/k$.

Choose a uniform pair $(U,A)$ modulo $m$ with $\gcd(U,A,m)=1$, and set $g=\gcd(U,m)$. Take the distinct residues of $A B$ modulo $g$ and list their positive cyclic spacings $\ell_i$ in integer slots (sum $g$; one residue gives spacing $g$). Put
$$
 S(w)=\frac1g\sum_i(\ell_i-w)_+,\qquad
 J_z(S)=\int_0^\infty w(1-e^{-zS(w)})\,dw .
$$
Then
$$
 \lim qx\,\Pr(M>x)=\frac{12}{\pi^2}\mathbb E J_z(S).
 \tag{1}
$$
At **equal span budget** $q$ this is strictly above the full-core constant for any proper mask: $S(w)\ge(1-w)_+$, strictly on some interval for $g=m$.

At **equal slow count** $n$ the ratio to the consecutive-core tail tends to
$$
 R_B(z)=\alpha\frac{\mathbb E J_z(S)}{J_z((1-w)_+)}.
$$
The ratio is identically 1 for a coset of a subgroup, and **strictly increasing in $z$ otherwise**. Its endpoints are
$$
 R_B(0+)=\alpha\,\mathbb E\left(\frac{\sum_i\ell_i^3}{g}\right),
 \qquad R_B(+\infty)=\alpha\,\mathbb E\max_i\ell_i^2.
 \tag{2}
$$
The endpoints describe the limiting function, not a uniform assertion for moving $y$.

## Locating all the exceptional times

Work with independent uniform fast phases first. Conditional on the slow bank, if $a_x$ is the length of starts of empty clockwise $x$-arcs and $G$ its largest gap, [the conditional estimate, §1](https://github.com/eliottcassidy2000/each-problem/commit/25f680760734c045b40a9eb27811378ed377504f) gives the tail
$$1-e^{-za_x}+O_y(1/\log k)\mathbf1_{\{G>x\}}.$$

The slow bank contains a translate of the first $L=\lfloor q/m\rfloor$ multiples of $mt$ starting at zero. By pigeonholing $0,mt,\ldots,Lmt$ choose a reduced $a'/v$ with $1\le v\le L$ and $|mt-a'/v|\le1/(vL)$ modulo one. Its first $v$ multiples lie within $1/L$ of a full $v$-grid. Thus $G\le1/v+2/L$. If $G>x$, eventually $v<2/x$. Lifting to $t$ and reducing gives a fraction $a/u$ with
$$
 u\le 2m/x,\qquad t=a/u+D/(qu),\qquad |D|\le2m
$$
since $u\le mv$ and $q/L\le2m$. All these two-sided tubes (one copy of zero) are disjoint eventually: two centers are separated by at least $1/(uu')$ and $2m(u+u')/q=o(1)$. Their total length is $O_m(1/(qx))$.

Inside a tube let $g=\gcd(u,m)$. The occupied grid slots $j$ modulo $u$ are exactly $j\bmod g\in a B\bmod g$, by compatibility of the two congruences and $q\gg mu$ with $q/(mu)\to\infty$ uniformly. At each such slot the labels contain a progression of step $D_0=\mathrm{lcm}(m,u)$ across $[0,q)$. Their phases lie on the directed segment from $j/u$ to $j/u+D/u$, within mesh $|D|D_0/(qu)=O_m(1/q)$ including both endpoint errors. This mesh is below $x$. The forbidden start intervals of width $x$ along that progression consequently fill the thickened segment except for two endpoint errors. Other labels there lie inside. Even after different segments overlap or wrap, the total error in union length is at most $2u|D|D_0/(qu)$. The ideal segments all extend in the same direction, so the empty-start length is read by clipping the original grid gaps, with $u/g$ copies of the short list:
$$
 a_x=\frac1g\sum_i(\ell_i-|D|-ux)_++O_m(u/q).
$$
This step needs no assumption of separated clusters.

## Arithmetic weighting and the limit

For a fixed divisor $g\mid m$, reduced numerators at denominator $u$ with $(u,m)=g$ project uniformly onto units modulo $g$ (unit reduction is onto with equal fibres). The weight $\phi(u)/u$ has mean $6/\pi^2$. Within that weight, the distribution of $(u,m)$ tends to the stated law of $g$: for each $p^j\mid m$, the relative weight of $p^j\mid u$ is
$$
 \frac{(1-1/p)p^{-j}}{1-p^{-2}}=\frac{p^{1-j}}{p+1}.
$$
These divisibility events at distinct primes are independent in the limit. Indeed expand $\phi(u)/u=\sum_{d\mid u}\mu(d)/d$, average with the divisibility restrictions and use the summable majorant $1/d^2$; the local factors give the displayed ratio. This equals the probability for $U$ when the pair is primitive modulo $m$, and conditional on $g$, $A$ reduces to a uniform unit modulo $g$.

Integrating $dt=dD/(qu)$ on the tubes and multiplying by $qx$ therefore gives, by weighted Riemann sums in $s=ux$,
$$
 \frac{12}{\pi^2}\mathbb E\int_0^{2m}\int_0^{2m}
 (1-e^{-z S(s+D)})\,dD\,ds + o(1).
$$
The errors are $O_{m,y}(1/(qx)+1/\log k)$ apart from arithmetic averaging, since the tubes have the stated small total length. The integrand vanishes for $s+D\ge m$, giving (1). For physical fast powers, preserve the first base-$N$ digit of each of $t,Nt,\ldots,N^kt$ and replace each tail by a fresh independent uniform one. This couples to the independent model with maximum displacement $\le q/N$ and gap error $\le2q/N$. The sandwich at $y\pm2kq/N$ proves the same result by continuity and monotonicity, including the multiplier $qx$.

## Why there is at most one crossover

For $0<s<1$ let $W(s)$ be the inverse of $S$ on its decreasing part. It is convex, piecewise linear, and $W(1)=0$, so $W(s)/(1-s)$ is nonincreasing. Integrating by layers gives
$$
 J_z(S)=\tfrac z2\int_0^1 e^{-zs}W(s)^2\,ds .
$$
The ratio before multiplying by $\alpha$ is the expectation of the nonincreasing function $\mathbb E[W(s)^2]/(1-s)^2$ against density proportional to $e^{-zs}(1-s)^2$. Differentiating gives minus its covariance with $s$, positive unless that function is constant. If $B$ is not a coset, the positive-probability pair $(0,1)\bmod m$ has nonuniform spacings, hence a genuine kink and strict increase. A coset is just one progression, and uniform $t$ makes its translated slow gap law the ordinary one at equal cardinality in the independent model. Formula (2) follows by integrating $wS(w)$ at zero and $w$ up to the last spacing at infinity.

## Examples and a vanishing infimum

* Modulo 5 retain $0,1,2,3$. Only $g=5$ changes the spacing list, with probability $1/6$, giving $(1,1,1,2)$. The endpoints are $24/25$ and $6/5$: exactly one crossover.
* Modulo 6 retain $0,1,2,4$. Every proper projection is full. With probability $1/12$ the spacings are $1,1,2,2$ up to order. Endpoints $7/9$ and $5/6$: this beats the consecutive bank in the direction of **smaller** upper tails at every finite $y$.
* Let $m=pr$ with distinct primes $p<r$, and retain the union of multiples of $p$ or $r$. Every proper projection is full. Only $g=pr$ can increase the maximum spacing, with probability $1/((p+1)(r+1))$, and even there it is at most $p$. Thus
$$
 \sup_{z>0}R_B(z)\le\frac{p+r-1}{pr}\left(1+\frac{p^2-1}{(p+1)(r+1)}\right)<\frac4p .
$$
The infimum over fixed primitive periodic banks is zero. Each period is fixed **before** taking the rare limit. The span/count ratio grows in this construction; it says nothing of fixed-span minimality, or fixed-origin clearance.

**Finite check.** All nonempty masks for $m=1,\ldots,6$, reduced $a/u$ modulo one through $u=9$, $q=50um+11$, $x=1/(2u)$ and $4D\in\{-7,-2,0,1,3,8\}$: the 20,160 exact comparisons of literal and ideal empty-start lengths obeyed the two-endpoint error above (integer scale $4qu$). The three endpoint pairs for masks modulo 5, 6 and 15 (multiples of 3 or 5) from direct primitive-pair summation were $(24/25,6/5)$, $(7/9,5/6)$ and $(259/450,28/45)$.
