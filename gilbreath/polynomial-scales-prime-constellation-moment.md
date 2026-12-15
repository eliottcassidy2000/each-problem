# Polynomial scales whose base carries a fixed prime constellation

Extend the [thin power-scale sieve](https://github.com/eliottcassidy2000/math/blob/5fe613474870932fcc37dcddcf233a803b2ca4e6/research/nemenyi_gilbreath_consecutive_tents_prime_and_power_scale_sieve.md) from one prime base to a whole fixed constellation. Let \(P(t)\) be an integral polynomial of fixed degree \(d\ge1\) with positive leading coefficient, and count actual consecutive-prime packets ending by \(X\) with \(n\) half-gaps of shape \(m+P(t)z_i\), where \(1\le m\le C(1+P(t))^\beta\), \(0\le\beta\le1\). The shapes are from a fixed finite dictionary, nonnegative with positive sums, and \(P(t)>0\). Require \(t+b_1,\ldots,t+b_h\) all prime for fixed distinct integer shifts, which need not include zero. For \(a=1+\beta+1/d\), the count is
\[
\ll \frac{X}{(\log X)^{(n+1)/a}(\log\log X)^{h/a}}.
\]
If \(t\) is a twin-prime base, even just \(P(t)=t^2\) improves the bounded-excess mod-five and mod-seven denominator log-log exponents from \(2/3\) to \(4/3\). This is an upper bound, requiring no infinitude of the base constellation and no independence between the prime conditions.

## Uniform residue count

Write \(f(u)=u/\varphi(u)\). For \(q\le\sqrt T\), an arbitrary class \(t\equiv r\pmod q\) contains at most
\[
O_h\left( \frac{T f(q)^h}{q(\log T)^h} + T^{1/4}+1\right)
\]
bases \(1\le t\le T\) carrying the constellation. Here and below constants may depend on the fixed shifts. To see this, parameterize the class by an interval of length \(N\asymp T/q\). Remove from the sieve the primes dividing \(q\), the finitely many prime divisors of nonzero \(b_i-b_j\), and primes at most \(2h\). Each remaining prime forbids exactly \(h\) residues of the interval variable. Use the [interval form of the Selberg upper-bound sieve, Theorem 12](https://kam.mff.cuni.cz/~klazar/ACNT24lec3.pdf#page=4) with support \(D=\lfloor N^{1/2}\rfloor\) and sift to \(z=D^\epsilon\) for a sufficiently small fixed \(\epsilon\le 1/4\). Its denominator is the sum over squarefree \(d'\le D\) supported on these primes up to \(z\), with weights \(\prod_{p\mid d'}h/(p-h)\).

The unrestricted product mass of these weights is \(\gg_h (\log z)^h/f(q)^h\): compare each retained Euler factor with \((1-1/p)^{-h}\) and use Mertens. If the product weights are normalized to probability, the mean of \(\log d'\) is \(\sum_{p\le z} (h/p)\log p\) with some primes omitted, hence \(O_h(\log z)\). Taking \(\epsilon\) small gives at least half the mass on \(d'\le D\) by Markov. This proves the main term uniformly even if the shifts are not jointly admissible at omitted primes. A prime tuple removed by sifting has at least one \(t+b_i\le z\), accounting for \(O_h(z+1)\) exceptions. In particular there is no hidden restriction that \(r+b_i\) be reduced modulo \(q\).

## Pair moments, then the span cut

For \(B_j>B_i\), a difference between two prime labels is \(L(t)=c m+eP(t)\) for fixed \(c,e>0\). Expand \(f(L)^A=\sum_{q\mid L} g_A(q)\), where \(g_A\) is squarefree-supported with prime weights \(O_A(1/p)\). Finitely many primes dividing the leading coefficient of \(eP\) cost a constant; elsewhere the number of roots is at most \(d^{\omega(q)}\). For \(q\le\sqrt T\), the per-class estimate just proved gives the main term \(O(T/(\log T)^h)\), since \(\sum_q g_A(q)d^{\omega(q)} f(q)^h/q<\infty\). The additive term is \(O_\eta(T^{1/4+\eta})\) because \(g_A(q)d^{\omega(q)}\ll_\eta q^{-1+\eta}\). For larger divisors use \(L(t)\ll T^d\) (uniformly for \(m\ll T^d\)), the fixed-degree divisor bound and \(g_A(q)\ll_\eta q^{-1+\eta}\), making the contribution per base \(O(T^{-1/4})\) with sufficiently small \(\eta\). Thus the whole moment is \(O(T/(\log T)^h)\) uniformly in translation. Pairs with \(B_j=B_i\) instead use the elementary average of \(f(cm)^A\) over \(m\) together with the unweighted base count (the residue estimate at \(q=1\)). Hölder across pairs is over the same marked base set, so it does not dilute the factor \((\log T)^{-h}\).

For span at most \(Y\), take \(T\asymp Y^{1/d}\) and \(m\ll Y^\beta\). Apply the [uniform upper-bound prime tuple sieve, Chojecki Lemma 2](https://www.ulam.ai/research/erdos852.pdf#page=2) to each distinct-offset pattern. This gives \(O(Y^{a-1} + X Y^{a-1}/((\log X)^{n+1}(\log Y)^h))\). Longer consecutive windows cost at most \(nX/Y\) because their actual gaps overlap with multiplicity at most \(n\). The choice \(Y=(\log X)^{(n+1)/a}(\log\log X)^{h/a}\) proves the bound. All constants may depend on the fixed dictionary, shifts, polynomial, \(C\), and \(\beta\).
