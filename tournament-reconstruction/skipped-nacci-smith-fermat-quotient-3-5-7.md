# A single Frobenius defect gives the 3-, 5- and 7-primary skipped-nacci groups

Let \(S_j=1+x+\cdots+x^{j-1}\), \(g_r=2x^r-S_{r+1}\), \(1\le r<d\). The [skipped-rung CRT lattice](https://github.com/eliottcassidy2000/each-problem/commit/6c3b395beeb4f694856c9f94f0373819b2cee145) is \(G=\mathbb Z[x]/(S_d,g_r)\). No result here concerns cryptographic applications.

For an odd prime \(p\), write \(d=p^a m\) with \((p,m)=1\). Put \(q_p=\deg\gcd_{\mathbb F_p[x]}(S_m,g_r)\), and let \(\epsilon\) mark a double root among the nontrivial common roots. It can only be \(x_0=2r/(r+1)\ne0,1\) when the expression is defined: the derivative of \(F=(x-1)g_r=x^r(x-2)+1\) is \(x^{r-1}((r+1)x-2r)\). At such a critical root the second derivative is nonzero; at 1 the division by \(x-1\) leaves at most a simple root. Set \(e=[r\equiv1\bmod p]+\epsilon\).

For \(p=3,5,7\) the entire primary group is
\[
 (\mathbb Z/p^a)^e\ \oplus\
 (\mathbb Z/p^{a+1})^{q_p-h}\ \oplus\
 (\mathbb Z/p^{a+2})^h
\]
where unit factors are omitted and
\[
\begin{array}{c|l}
p & h\\\hline
3 &0\\
5 & 2[24\mid m,\ r\equiv19\bmod24]\\
7 & 4[600\mid m,\ r\equiv551\bmod600].
\end{array}
\]
In particular for fixed \(m\) the \(r\)-dependence is periodic modulo \(pm\), with no higher-precision dependence on \(r\).

## Why the defect is independent of the admissible rung

Work in an unramified extension containing all Teichmüller lifts of the tame roots of \(x^m-1\); Smith exponents can be read there, then grouped by Frobenius orbits. For a nontrivial common residue root \(\xi\), let \(\zeta\) be its lift and \(o\) its order. The condition \(g_r(\xi)=0\) amounts to \(\xi^r(2-\xi)=1\); either there is no such residue or a single class modulo \(o\). Once this condition holds,
\[
 w=v_p(g_r(\zeta))
   =v_p\big((2-\zeta)^o-1\big)
   =v_p(Q_p(\zeta))+1,\qquad
 Q_p(X)=\frac{(2-X)^p-(2-X^p)}p.
\]
Indeed \(2-\zeta\) is a unit, and writing it as a Teichmüller factor times \(1+p^w u\) shows that raising to the prime-to-\(p\) power \(o\) preserves the first principal-unit valuation. For the final equality use its unramified Frobenius conjugate \(\sigma(2-\zeta)=2-\zeta^p\). The difference \((2-\zeta)^p-\sigma(2-\zeta)\) has valuation \(w\): the first expression's principal-unit part is 1 modulo \(p^{w+1}\), the second has a nonzero term at \(p^w\). No root of \(g_r\) itself needs to be lifted. The weight is finite: a nontrivial root of unity cannot satisfy \(2-\zeta\) also being a root of unity, by the complex triangle equality.

For completeness, in a simple lift slot the \(S_d\) valuation is \(a+w\) by factoring \(x^m-1\) at \(\zeta\) and binomial lifting. At the one double slot \(N=x-\zeta\) has multiplication Smith \((1,p^w)\) because it has rank one modulo \(p\) and determinant a unit times \(g_r(\zeta)\). Also \(N^2\in pR\). In this algebra the factor from increasing \(m\) by \(p\) is \(p\) times a unit: write \(x^m=1+B\) with \(B=N\cdot\text{unit}\), expand \(S_p(1+B)\), and use \(B^{p-1}/p\in pR\) for \(p\ge5\). Subsequent factors obey the same assertion. So the double slot contributes exponents \(a,a+w\). There is no nontrivial double at 3, since when \(r\) and \(r+1\) are units the critical root is 1. Finally the slot at 1 exists exactly when \(r\equiv1\bmod p\); its derivative is a unit and \(S_d\) evaluates with valuation \(a\), including the exact root 1.

## Three closed primes

Modulo 3, \(Q_3=2(x-1)^2\). Modulo 5, it is \(2(x-1)^2(x^2-2x+3)\). The roots of the other factor are \(1\pm\sqrt3\) in \(\mathbb F_{25}\), order 24; \(2-\xi=\xi^5\), hence the admitted rungs are \(r\equiv-5\bmod24\). In \((\mathbb Z/125)[s]/(s^2-3)\), the Teich lift of \(1+s\) is \(26+6s\), and \((2-\zeta)^{24}\equiv101+100s\), giving weight exactly 2.

Modulo 7 the factorization is \(2(x-1)^2(x^4+3x^3+4x^2+2)\). For a class \(\xi\) of \(x\) modulo the quartic, repeated squaring gives \(\xi^{49}=2-\xi\), so \(\gcd(x^{49}-x,x^4+3x^3+4x^2+2)=1\) and the quartic is irreducible. The powers \(600,300,200,120\) respectively give \(1,6,4,2+x+6x^2+x^3\), proving order 600 and rung \(-49\bmod600\). In the integral polynomial lift of this algebra modulo \(343\), the Teich lift is \(98+288x+112x^2+84x^3\), and \((2-\zeta)^{600}\equiv1+294x+294x^2+196x^3\), giving weight exactly 2. These lift checks can be reproduced by iterating \(u\mapsto u^{p^f}\) three times from the residue representative. Neither exceptional factor is linear, so all double slots at these primes have weight 1.

As controls, 1,729 independent modular Smith eliminations at 3 and 5 agree (all \(1\le r<d\le42\), plus seven larger/special controls). For instance the 5-exponents at \((d,r)=(24,19),(120,19),(600,43)\) are \((1,1,2,2),(2,2,3,3),(3,3,4,4)\). The 7-primary assertion is the exact quartic reduction above, not an additional large-matrix census.

Archive comparisons: [scale-native sheets versus bounded observers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11111-L11118) motivates separating the tame slot from the ramification step; [zero-mass versus range sidecars](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39321-L39328) parallels retaining valuation, not just rank; [order-seven tiling restrictions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62413-L62420) warns that the prime appearing in a count does not identify its causal combinatorial slot.
