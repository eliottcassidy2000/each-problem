# Almost logarithmic packets of pairwise coprime squarefree Euler residuals

Let $L=\log N$, $N\equiv3\bmod8$ and $N$ sufficiently large. The following extension of the [fixed-packet argument](https://github.com/eliottcassidy2000/each-problem/commit/d9a598baf89460732aafa600e26e53bfa2f8711a) retains the small-prime filter **also in the deletion estimates**. The weighted-sieve inputs and numerical enclosures are those of the [pointwise five-factor note](https://github.com/eliottcassidy2000/proven-conjectures/commit/095c82c4df6736f0c48f3a54f5e8e3a4b24baf9a), using the dimension-two DHR bounds as in [Franze–Kao §5](https://arxiv.org/pdf/1812.11280) and [Martin, Proposition 3.2](https://arxiv.org/pdf/2110.06973). We give the changing-packet uniformity argument, not a new evaluation of the DHR functions.

**Theorem.** Fix $c=10^{-10}$ and take any integer
$$1\le r\le R=cL/\log L,\quad P=\prod_{p\le4r}p,\qquad T=\{0,P,\ldots,(r-1)P\}.$$
Write $F_t=(N-(a+2t)^2)/2$. In any interval of $H\asymp N^{0.497}$ consecutive odd $a$ with all roots $a+2t$ in $(0,\sqrt N)$, there are at least $H\exp(-O(L/\log L))=H N^{-o(1)}$ starts for which all $r$ residuals are squarefree and pairwise coprime, and $1<F_0$ has at most five prime factors. The same holds with $H\asymp N^{0.494}$ when $\sqrt N-a=O(H)$ throughout. Constants may depend on the fixed interval comparison constants. The spacing and the packet diameter are $N^{o(1)}$ by the primorial bound. The almost-prime conclusion is for the distinguished residual only.

## Small-prime filter

Put $Y=L^{10}$. For each odd prime $p\le Y$ forbid every start for which **any** $F_t$ is divisible by $p$. The forbidden fraction $\delta_p$ is at most $2/p$ through $4r$ (all offsets coincide), and at most $2r/p<1/2$ afterwards. This slightly stronger condition simplifies the bookkeeping. Put $\mu=\sum\delta_p$ and $\Lambda=\prod(1-\delta_p)$. Then uniformly
$$\mu\le 10R,\qquad \Lambda\ge e^{-3\mu}.$$
Indeed for $r<\sqrt L$ the crude $O(\sqrt L\log\log Y)$ is $o(R)$. Otherwise the reciprocal-prime sum from $4r$ to $Y$ is at most $\log 20+o(1)$ by Mertens, while primes through $4r$ cost $O(\log\log L)$. The log-product bound uses $\delta_p\le2/3$.

For **any** extra modulus $b$ supported on primes $>Y$ and any $s$ specified index classes modulo $b$, the surviving count is
$$
 H\Lambda\,s/b+O_A\big(H\Lambda\,s/(bL^A)+s N^{0.00001}\big)
 \tag{1}
$$
for every fixed $A$. Here an index advances $a$ by two, invertible modulo the odd moduli in question. Use adjacent Bonferroni truncations at $J=\lceil1000R\rceil$ and $J+1$. The difference of the corresponding density approximations is bounded by $\mu^{J+1}/(J+1)!\le (e/100)^{J+1}=o(\Lambda L^{-A})$. The CRT interval errors up to either order are at most $s(1+Y^2)^{J+1}$ since a selected prime contributes at most $p$ classes. Its multiplier has logarithm at most $(20000c+o(1))L<0.00001L$. This proves (1) even if the additional mark is a prime square. Note that in applying an upper bound we may take $b$ much larger than the sieve level.

## Apply a fixed-dimensional sieve

For squarefree $b$ supported above $Y$ use (1) with the $\rho(b)\le 2^{\omega(b)}$ root classes of $F_0$. Give primes through $Y$ zero sieve density, since their divisibility count is zero. The dimension-two product bound is only improved. With $D=H^{0.9999}$ the sum of endpoint errors against any fixed weights bounded by $C^{\omega(b)}$ costs
$$N^{0.00001}D L^{O_C(1)}=o(H\Lambda L^{-2})$$
since $0.0001\cdot0.494>0.00001$. The first error in (1) sums to $o(H\Lambda L^{-2})$ by increasing $A$, using $\sum_{b\le D} (2C)^{\omega(b)}/b\ll L^{O_C(1)}$. This includes the extra marked-prime multiplicities in the weighted upper sieve.

Use $z=H^{1/5.75}$, $y=H^{1/1.94}$ and $\beta=2.0125$. In both regimes $F_0\le H^\beta$ for large $N$, because the limiting height exponents are at most $1/.497$ and $1+.5/.494$. On $z$-rough $F_0$ the weight is
$$6-1.94\beta-\sum_{z\le p<y,\ p\mid F_0}(1-\log p/\log y).$$
The cited DHR lower and upper bounds give total $\gg H\Lambda/L^2$, since
$$(6-1.94\beta)\,0.740490916919-2\cdot0.775324231407>0.001.$$
In particular we have not applied a sieve whose dimension grows with $r$.

## Conditional deletion instead of a bare union bound

* For $p>Y$ no two offsets coincide mod $p$: all prime divisors of $(j-i)P$ are $\le4r$. If $p$ divides both $F_t,F_u$ for $t\ne u$, then $a\equiv-t-u\bmod p$ and $p\mid N-(t-u)^2$. These are nonzero integers because $N\equiv3\bmod8$. Also discard any $p>Y$ dividing both $N$ and a residual. There are $O(r^2 L)$ marked single classes modulo such primes, including the ramified cases. By (1) their **filtered** cost is $O(r^2 L(H\Lambda/Y+N^{0.00001}))$.
* For $Y<p\le N^{0.30}$ not dividing $N$, each residual has at most two simple root lifts mod $p^2$. Apply (1) with this modulus. Summing costs $O(r H\Lambda/Y+rN^{0.30001})$.
* For larger $p\nmid N$ use the [ratio argument](https://github.com/eliottcassidy2000/each-problem/commit/951b7d247cdbb5374b7f1f1acc22da72eb579da0) without filtering. In $N=x^2+2hp^2$ there is at most one positive pair $(x,p)$ per fixed $h$ and ratio $x/p\bmod N$: the cross determinant is divisible by $N$ and has magnitude at most $N/\sqrt{2h}<N$. Primitive proportional pairs at equal norm coincide, and primitivity is not needed. Possible ratios solve $u^2\equiv-2h\bmod N$, giving at most $2^{\omega(N)}\sqrt{\gcd(h,N)}$ classes by the elementary prime-power count. Sum over $h\le N^{0.4}$ using $\sqrt{\gcd(h,N)}\le\sum_{d\mid N,\,d\mid h}\sqrt d$. The cost for all offsets is $r N^{0.4+o(1)}$.

All three costs are $o(H\Lambda/L^2)$. The first two estimates crucially retain $\Lambda$ in the bulk terms: an unconditional $H/Y$ per mark need not be small compared with the filtered mass. The positive part of the weight is bounded by 6. On squarefree rough residuals the weight is at most $6-\Omega(F_0)$ by the height bound. Discard the possible single $F_0=1$ and the stated count follows.

No distribution of primality among the surviving packet members is inferred. The argument supplies neither a prime in every Euler input nor many simultaneous roots for one fixed Pocklington modulus.
