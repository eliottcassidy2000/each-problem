# A pointwise squarefree packet around one five-almost-prime Euler residual

This is a transfer of the [dimension-two weighted-sieve estimates and numerical enclosure](https://github.com/eliottcassidy2000/proven-conjectures/commit/095c82c4df6736f0c48f3a54f5e8e3a4b24baf9a) and [large-square deletion](https://github.com/eliottcassidy2000/each-problem/commit/951b7d247cdbb5374b7f1f1acc22da72eb579da0). For the underlying DHR inputs see [Franze–Kao, §5 and the preceding sieve bounds](https://arxiv.org/pdf/1812.11280) and [Martin, Proposition 3.2](https://arxiv.org/pdf/2110.06973). We take the source's uniform dimension-two sieve and bounds on its functions as inputs, and supply the packet remainder estimates. Unlike the [two-prime varying-target argument](https://github.com/eliottcassidy2000/each-problem/commit/656e1a09cf1ea5dca26b7bcfda258fdf62ecc9b8), the target here is fixed, and we require only one almost-prime, not two true primes.

## Result

Fix a set $T$ of $r$ distinct integer offsets containing 0. Let $N\equiv3\bmod8$ be sufficiently large. Take $H\asymp N^\alpha$ consecutive odd roots $a$ with $0<a+2t<\sqrt N$ for all $t\in T$, and put $F_t=(N-(a+2t)^2)/2$. At each odd prime $p$ require the existence of a residue $a\bmod p^2$ such that

* $p\nmid F_0$;
* no $F_t$ is divisible by $p^2$;
* at most one $F_t$ is divisible by $p$.

Only primes $p\le2r$ need checking: for larger primes simply avoid every root. Every $F_t$ is odd. Suppose $\alpha>1/3$ and $F_0\le H^\beta$ throughout, for fixed $\beta$ with

$$1.94\beta + 2(0.775324231407)/(0.740490916919)<6.$$

Then at least $\gg_T H/((\log H)^2(\log\log N)^{2r})$ roots have **all** $F_t$ squarefree and pairwise coprime, with $F_0>1$ having at most five prime factors. Constants also depend on the fixed exponent margins and comparability constants.

In arbitrary eligible intervals $\alpha\ge0.497$ suffices since $F_0\le N/2$. In an eligible interval at distance $O(H)$ from $\sqrt N$, $\alpha\ge0.494$ suffices since $F_0=O(H\sqrt N)$. At each endpoint there is room for a fixed positive slack in $\beta$. For $T=\{0,1\}$ the local conditions always hold: only 3 needs checking. If $N=0\bmod3$ avoid both zero roots, if $N=2\bmod3$ there are none, and if $N=1\bmod3$ take $a=0\bmod3$ and avoid the one bad lift of $a+2$ modulo 9. Thus the two consecutive residual version is uniform in $N$.

## Pre-filter and level of distribution

Write $Y=(\log N)^6$. Impose all three local conditions up to $Y$. Let $\delta_p$ be the fraction of forbidden classes mod $p^2$. It is at most $2r/p$, since every forbidden event requires some root modulo $p$. At the fixed small primes local admissibility gives a uniform positive factor. Hence $\Lambda=\prod_{2<p\le Y}(1-\delta_p)\gg_T(\log\log N)^{-2r}$ by Mertens.

For squarefree $d$ supported above $Y$, count prefiltered candidates with $d\mid F_0$. Writing $\rho(d)$ for the number of roots modulo $d$, the count is

$$H\Lambda\,\rho(d)/d + O_{A,T}\!\left(\frac{H\rho(d)}{d(\log N)^A}+\rho(d)N^{o(1)}\right)$$

for every fixed $A$. Indeed use the two consecutive Bonferroni truncations at $\lceil\log\log N\rceil$ and one more prime. For a selected small-prime set $S$ the CRT main term uses $\prod_{p\in S}\delta_p$; the total interval-end error is bounded by $\rho(d)(1+Y^3)^{O(\log\log N)}$, still $\rho(d)N^{o(1)}$. The omitted product error is bounded by $(\sum\delta_p)^j/j!$ at the truncation order $j$; here $\sum\delta_p=O_T(1+\log\log Y)$, giving every fixed logarithmic saving. This is why we need not pay the entire primorial.

Consequently even after summing against fixed divisor weights $C^{\omega(d)}$ up to $D=H^{0.9999}$, the remainder is $o(H\Lambda/\log^2 H)$: choose $A$ sufficiently large and use $\rho(d)\le2^{\omega(d)}$. An extra multiplicity $\omega(d)$ from a distinguished medium prime is absorbed in the weight. For sieve divisors involving a prime at most $Y$ the count and the chosen model density are both zero. The dimension-two product estimate is unchanged or improved by taking density zero at those primes.

## Main term and deletion

Use the linked weighted-sieve argument on $F_0$ with $z=H^{1/5.75}$, $y=H^{1/1.94}$ and main mass $H\Lambda$. Sift up to $z$ and give a residual the weight

$$\eta-\sum_{z\le p<y,\ p\mid F_0}(1-\log p/\log y),\quad \eta=6-1.94\beta.$$

The dimension-two bounds give total at least $H\Lambda V(z)(\eta f_2(0.9999\cdot5.75)-2I-o(1))$ where $V(z)\gg(\log H)^{-2}$ and $I$ is the source upper-sieve integral. The displayed hypothesis and the source bounds $f_2\ge0.740490916919$, $I\le0.775324231407$ make this positive with fixed margin. The level for an upper-sieved prime $p$ is $D/p$, as the combined squarefree modulus in the preceding estimate is $pd$.

It remains to clean the entire packet above $Y$.

1. If $p$ divides two different residuals, then for $p>Y$ it cannot divide their fixed offset difference. Subtracting squares forces $a\equiv-(t+u)\pmod p$ and $p\mid N-(t-u)^2$. Include also primes dividing $N$. All these exceptional primes divide a fixed product of $O_T(1)$ nonzero integers of size $O_T(N)$, hence cost $O_T((H/Y+1)\log N)$ starts, by counting their root classes.
2. For each $t$ and every other prime $Y<p\le N^\gamma$ with $(1-\alpha)/2<\gamma<\alpha$, the two simple-root lifts mod $p^2$ cost $O(H/Y+N^\gamma)$ starts in total.
3. For $p>N^\gamma$, write $N=(a+2t)^2+2bp^2$. At a fixed $b$ and root ratio $(a+2t)/p\bmod N$, there is at most one positive solution: the cross determinant is divisible by $N$ and of magnitude at most $N/\sqrt{2b}<N$. The number of possible ratios is at most $2^{\omega(N)}\sqrt{\gcd(b,N)}$ by prime-power counting at odd primes. Summing to $b\le N^{1-2\gamma}/2$ gives $N^{1-2\gamma+o(1)}$ by bounding the gcd weight by $\sum_{d\mid b,\ d\mid N}\sqrt d$.

All deletions cost $o(H\Lambda/\log^2H)$ sites, with positive weight at most $\eta$ per site. For squarefree rough $F_0$ the weight is at most $\eta-\Omega(F_0)+\log F_0/\log y\le6-\Omega(F_0)$. Positive weight therefore requires at most five factors; the possible singleton $F_0=1$ may be discarded. Distinct positive starts give different residuals.

This neither forces a prime nor imports an almost-everywhere statement into every target. The small-prime compatibility is real: with $T=\{0,1,2\}$ and $9\mid N$ one mark always has a square divisor 9.
