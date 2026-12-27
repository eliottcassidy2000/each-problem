# A subpower rounding loss on typical endpoint moduli

2026-12-27. This sharpens the earlier [log-log improvement](https://github.com/eliottcassidy2000/each-problem/commit/fb23bec00e337a8ed508db128024eaf781140fbc) for the [opposite-endpoint degree-two blocker graph](https://github.com/eliottcassidy2000/each-problem/commit/774fc078a185725d81c5a6b3cef9c93cc4b5488e). Let \(T=\tau^*\) be the fractional cost of the *unweighted* repair, including any mandatory midpoint in both costs.

**Proposition.** There are absolute \(c,C>0\) such that for every \(U\to\infty\), \(U\le X\), all but at most \(CXe^{-c\sqrt{\log U}}\) integers \(N\in[X,2X)\) satisfy
\[
 0\le \tau-T \le CT e^{-c\sqrt{\log U}}
\]
simultaneously for all admissible blocker sets with \(T\ge U\). In particular a polynomial budget gives a stretched-exponential gain in \(\sqrt{\log X}\) on a density-one set of moduli, and the statement also applies to arbitrarily slowly growing budget thresholds. The sharp worst-case \(1/\log T\) remains different.

The proof counts two separate obstructions: a large prime with a short doubling period, or too much mass in the smooth part.

## Large primes with short periods

Choose \(Y=\exp(\sqrt{\log U})\), and \(L=\lfloor Y^{1/3}\rfloor\). Any prime \(p>Y\) occurring in \(2^j-1\) for some \(1\le j\le L\) divides the product of those \(L\) numbers. Its logarithm is at least \(\log Y\), and the product has logarithm \(O(L^2)\). So there are \(O(L^2/\log Y)\) such primes. A prime in \((Y,2X]\) divides \(O(X/p)\) sampled moduli. Hence only \(O(XL^2/(Y\log Y))=O(XY^{-1/3})\) moduli are divisible by any of them.

On every remaining modulus, if \(2^j u=u\bmod N\) for \(j\le L\), the additive order \(N/\gcd(u,N)\) divides \(2^j-1\) and has no prime factor exceeding \(Y\). Thus **all** sites of periods at most \(L\) lie in a single subgroup of \(\mathbb Z/N\) of size \(S(N)=\prod_{p\le Y}p^{v_p(N)}\). No union bound over short periods or over physical occupied sites is needed.

## The smooth part is small with high probability

Set \(\theta=1/\log Y\). At smooth primes define \(h(p^a)=p^{a\theta}-p^{(a-1)\theta}\) for \(a\ge1\), with \(h(1)=1\); set \(h(p^a)=0\) at other primes and extend multiplicatively. Then \(S(N)^\theta=\sum_{d\mid N}h(d)\). Since the count of multiples of \(d\le2X\) in the scan is \(O(X/d)\), positivity gives
\[
 \frac1X\sum_{X\le N<2X}S(N)^\theta
 \ll \prod_{p\le Y}\frac{1-1/p}{1-p^{\theta-1}}.
\]
This is absolutely bounded. Indeed for large \(Y\) we have \(\theta\le1/4\) and \(p^\theta\le e\); the log of each factor is bounded by \(C\theta\log p/p\) by differentiating in \(\theta\). The elementary estimate \(\sum_{p\le Y}\log p/p\le O(\log Y)\) follows by counting at least \(\lfloor Y/p\rfloor\) copies of \(\log p\) in \(\log(\lfloor Y\rfloor!)\) and using \(\lfloor Y/p\rfloor\ge Y/(2p)\). Therefore all but \(O(XU^{-\theta/2})=O(Xe^{-\sqrt{\log U}/2})\) moduli have \(S(N)\le\sqrt U\).

## The repair bound

Use the [exact peeling formula](https://github.com/eliottcassidy2000/each-problem/commit/c9bce4c76346fe3bae20cbf71e3e6b224635b17a): surviving odd cycles contribute exactly \(1/2\) each to the extra integral cost, and a length-\(j\) cycle already costs \(j/2\) fractionally. On a good modulus, cycles of length at most \(L\) all lie in the smooth subgroup, so their combined charge is \(O(\sqrt U)\); longer cycles charge at most \(T/L\). Thus for any \(T\ge U\),
\[
 (\tau-T)/T \ll U^{-1/2}+1/L\ll e^{-c\sqrt{\log U}}.
\]
The same ambient argument works whether or not a mandatory midpoint is removed first.

## Archive parallels

- [Ternary phase packing](https://github.com/eliottcassidy2000/math/commit/187cf94aabaa60c287ed26f45c0a320ec4fcad37) keeps an ambient phase register before imposing a particular physical word. Here one smooth subgroup contains every fast cycle, independent of occupancy.
- [Witness denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) tracks which divisor actually supports a witness instead of averaging labels. Here additive order supplies the literal divisor for a short doubling period.
- [Shadow-or-loose split](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) separates two escape routes instead of burying them in a global error. Here the rare large-prime period and large smooth part are handled independently.

This says nothing about the existence of cheap covers at actual extremizers, including bounded costs, or about either signed mean or the fixed-length asymptotic in Erdős #142.
