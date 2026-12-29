# S79: unit-clock orbit count, stratified covariance, and a quantified generic witness theorem

Source [mac-mini S79, HYP-3795](https://github.com/eliottcassidy2000/math/commit/17edc7fc8bd3e0c14d8621d2cf88096eee216da7). The orbit reformulation is exact. Dilation by an integer of absolute value greater than one is a covering endomorphism, not a group automorphism of the circle; only unit residues give invertible finite clock actions. Runners are therefore a family of endomorphisms and the finite clock search is a group orbit.

## 1. Composite-modulus correction and the named gcd profile

Write \(B_q=\{x\in\mathbb Z/q:\|x/q\|\ge h\}\) and \(U_q=(\mathbb Z/q)^\times\). For fixed residues \(v_i\), the number of good reduced clocks is
\[
 X_q=\sum_{a\in U_q}\prod_i1_{B_q}(av_i).
\]
Expanding each factor by additive Fourier inversion gives the exact Ramanujan sum in the archive, with normalized additive coefficients. The constant-frequency term \(\varphi(q)(|B_q|/q)^k\) is an algebraic term, not generally the expected witness count of a fixed configuration's orbit, because the action does not mix the gcd strata.

To give an actual probability model, fix \(d_i=\gcd(v_i,q)\) and choose each \(v_i\) independently uniformly on its multiplicative orbit. Put \(m_i=q/d_i\). Identify that orbit with \(U_{m_i}\) via division by d_i (including the trivial singleton zero orbit if d_i=q). Let \(b_i=|B_{m_i}\cap U_{m_i}|/\varphi(m_i)\) and \(g_i\) be the indicator of that safe unit set. Define
\[
 C_i(u)=\frac1{\varphi(m_i)}\sum_{x\in U_{m_i}}g_i(x)g_i(ux).
\]
The means and second moments in this model are exactly
\[
 \mathbb E X_q=\varphi(q)\prod_i b_i,\qquad
 \mathbb E X_q^2=\varphi(q)\sum_{u\in U_q}\prod_i C_i(u\bmod m_i).
\]
This follows from transitivity in each stratum, surjectivity of unit reduction, and grouping ordered clock pairs by their ratio. The same clock ratio u appears in every orbit; the individual overlap factors cannot be averaged separately.

At h=14/183 and S={1,...,12,182}, the strata are nine units mod183 and four multiples of three, reduced to units mod61. The safe unit counts are 102/120 and 52/60. The expected number in this stratified model is \(120(102/120)^9(52/60)^4\approx15.6805\), rather than the all-residue main term \(120(156/183)^{13}\approx15.0639\). The actual count is two, 14 and 169, found by exact modular arithmetic. One cannot attribute the entire signed Fourier difference to a single Ramanujan coefficient without all the associated product coefficients.

The atom count at a fixed modulus q counts only extrema with that reduced denominator when h is the actual maximum. Total number of extremal phase atoms is the sum over their finitely many reduced denominators, not automatically the count at one q. The number of active speeds at each atom is yet another statistic. For example S={1,2,4} has maximum 1/3 at t=1/3,2/3, with three binding speeds at each of the two phases. The lower Fourier phase rank follows the atom count, not the binding-speed count.

## 2. Prime clock second moment with and without replacement

Let p be an odd prime, \(G=U_p/\{\pm1\}\), \(N=(p-1)/2\). Fold by signs since the good-band indicator is even. Let B be the nonempty safe subset of G, \(b=|B|\), \(\beta=b/N\), and for \(u\in G\) let \(\gamma(u)=|B\cap u^{-1}B|/N\).

For independent uniform folded speed classes \(x_1,\dots,x_k\), denote by Y the number of good folded clocks. Then exactly
\[
 \mathbb E Y=N\beta^k,\quad
 \mathbb E Y^2=N\sum_{u\in G}\gamma(u)^k,\quad
 {\rm Var}(Y)/N^2=\mathbb E_u\gamma(u)^k-\beta^{2k}.
\]
If instead the k classes are drawn uniformly without replacement, replace each \((c/N)^k\) by \((c)_k/(N)_k\), where \((c)_k\) is the falling factorial (zero for c<k). In particular an exact Cauchy–Schwarz lower bound on the proportion of k-subsets admitting a good clock is
\[
 \Pr(Y>0)\ge
 {N(b)_k^2\over (N)_k \sum_{u\in G}(|B\cap u^{-1}B|)_k}.
\]
Neither model is a deterministic lower bound for any particular covering list.

## 3. Generic witness theorem, including explicit error

On the finite multiplicative quotient G, use Fourier coefficients normalized by \(1/N\). For the real indicator \(g=1_B\), the autocorrelation has Fourier coefficients \(|\widehat g(\chi)|^2\), so
\[
 \mathbb E_u\gamma=\beta^2,\quad
 {\rm Var}_u(\gamma)=\sum_{\chi\ne1}|\widehat g(\chi)|^4
 \le \beta(1-\beta)\max_{\chi\ne1}|\widehat g(\chi)|^2.
\]
A nontrivial character of G lifts to an even nontrivial multiplicative character mod p. Since the un-folded band is one ordinary additive interval of residues, completing its Fourier sum gives
\[
 \left|\widehat g(\chi)\right|
 \le {\sqrt p\over p-1} H_N,
 \qquad H_N=\sum_{j=1}^N1/j.
\]
Indeed the unnormalized additive Fourier transform of an interval at nonzero frequency s has magnitude at most \(p/(2\min(s,p-s))\), by the finite geometric sum and \(\sin(\pi x)\ge2x\) for \(x\in[0,1/2]\). Nontrivial multiplicative characters have zero complete sum and Gauss sums of magnitude \(\sqrt p\); the latter follows by expanding the square and substituting the ratio of two nonzero indices. Divide by p for additive inversion and p−1 for normalization to obtain the bound.

On [0,\(\beta\)], \(x^k\) has second derivative bounded above by \(k(k-1)\beta^{k-2}\) for k≥2. Taylor around \(\beta^2\), followed by averaging, cancels the first derivative exactly. Chebyshev yields
\[
 \Pr(Y=0)\le\min\left(1,
 {k(k-1)\over2}\frac{1-\beta}{\beta^{k+1}}
 \frac{p H_N^2}{(p-1)^2}\right).
\]
For fixed k and h<1/2, this is \(O_{k,h}(\log^2 p/p)\) as p→∞. Conditioning on distinct folded classes gives the same bound divided by \(1-\binom{k}{2}/N\) when this denominator is positive, by the collision union bound. Thus a quantitative generic statement follows, rather than just a heuristic that most orbits should hit the band. It is not a uniform worst-case assertion, and it does not exclude the exceptional structured residue banks in prime filtering.

## 4. Exact small prime moment replays

At k=13 and h=1/14, the following lower bounds for the proportion of successful lists are rounded down at six decimals, using literal intersection histograms and integer falling factorials.

| prime | folded group N | safe b | iid lower | distinct-class lower |
|---:|---:|---:|---:|---:|
|199|99|85|0.943853|0.955324|
|503|251|216|0.977365|0.984082|
|1009|504|432|0.987551|0.991448|
|2003|1001|858|0.993758|0.995823|

~~~python
from collections import Counter
from math import prod
from fractions import Fraction
def fall(x,k): return prod(range(x-k+1,x+1)) if x>=k else 0
def replay(p,k=13):
    N=(p-1)//2
    B=[a for a in range(1,N+1) if 14*a>=p]
    b=len(B)
    hist=Counter(sum(14*min((u*x)%p,p-(u*x)%p)>=p for x in B)
                 for u in range(1,N+1))
    assert sum(hist.values())==N
    assert sum(c*m for c,m in hist.items())==b*b
    iid=Fraction(N*b**(2*k),N**k*sum(m*c**k for c,m in hist.items()))
    distinct=Fraction(N*fall(b,k)**2,fall(N,k)*sum(m*fall(c,k) for c,m in hist.items()))
    return iid,distinct
assert [tuple(int(x*10**6) for x in replay(p)) for p in [199,503,1009,2003]]==[(943853,955324),(977365,984082),(987551,991448),(993758,995823)]
~~~

There is a useful exact interpretation of the spectral input: \(\mathrm{Var}\,\gamma\) is the excess multiplicative energy of the band divided by the group normalization, not the usual additive energy of the speed list. That distinction is important for converting a random residue result to a deterministic cover-pruning tool.

## 5. Three archival links and proof scope

[The multiplicative-character anchor](https://github.com/eliottcassidy2000/math/commit/19e7954e9f166fbecac383a670fa2060e7834014) isolates an off-diagonal energy term. [The body-weighted Ramanujan expansion](https://github.com/eliottcassidy2000/math/commit/3b089550826c8d2045fdebccc593c6b3767d71fe) uses actual surviving torsion subsets, complementing the gcd-stratified model. [The worst-case Paley–Zygmund obstruction](https://github.com/eliottcassidy2000/math/commit/f849969ef24543684e022e03d71bdb28c855741a) explains the correct limitation: the probabilistic quantifier does not imply a worst-case witness. The earlier finite-height decoding and prime-depth replication likewise keep named phases, not just a number of binders. This theorem provides a certified density of successful random finite residue lists, not a new unconditional LRC proof or prime gate.
