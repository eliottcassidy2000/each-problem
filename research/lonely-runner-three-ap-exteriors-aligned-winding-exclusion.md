# Three aligned AP exteriors cannot carry two winding marks

Let \(N\ge13\), old core \(1,\ldots,N-4\), and three distinct exterior speeds \(v_i=k_i(N-i)\) for \(i=1,2,3\), with \(k_i\) positive integers and \(3\max_i k_i\le N-2\). This is the aligned sector, not the arbitrary-height three-tail theorem. Write \(P(x)=\prod_{p\le x}p\). In this sector, the board has lonely-runner maximum \(1/N\) **exactly** in one of these cases:

- \(k_1=k_2=k_3=1\);
- \(k_1=k_3=1,\ k_2\ge2\), and \(P(2k_2)\mid N-2\);
- \(k_1=k_2=1,\ k_3\ge2\), and \(P(3k_3)\mid N-3\).

Thus the two possible winding marks are mutually exclusive even before imposing global chamber conditions. The alternatives are in different parities of \(N\). The classification uses the [one-hole maximum theorem](https://github.com/eliottcassidy2000/each-problem/commit/761a644408dc22e6e19c12bd43ccc402ed8898b8) after a new two-contact exclusion, and extends the [winding count on the two-tail family](https://github.com/eliottcassidy2000/each-problem/commit/2c0c989381a1893151131d99320772f2f22df31c) to this three-tail sector. It does not replace the [arbitrary-speed all-height finite census](https://github.com/eliottcassidy2000/each-problem/commit/dc18b5f08dffc4f6498ebb3f891485679e2e902a).

## Both contacts must be made at the origin gap

All retained core speeds are strictly safe on \(I=(1/N,(N-1)/(N(N-4)))\). Use \(u=N^2(t-1/N)\), so the interval is \((0,3N/(N-4))\). On this interval
\[
 v_i t-k_i=\frac{k_i}{N}\big((1-i/N)u-i\big).
\]
For \(N\ge13\) the bracket in absolute value is at most 3 on the closed interval. (Its right-hand value is largest at \(i=1\), where it is \(2+9/(N-4)\le3\).) The multiplier bound therefore prevents this difference reaching within \(1/N\) of any integer other than zero. The sole bad tooth of \(v_i\), in \(u\)-coordinates, is
\[
 J_i=\left[\frac{i-1/k_i}{1-i/N},\frac{i+1/k_i}{1-i/N}\right].
\]
If no strict witness exists, these three closed teeth must cover \(I\). The left endpoint forces \(k_1=1\). \(J_1\) cannot touch \(J_3\), since its right endpoint \(2/(1-1/N)\) is smaller than even the lowest possible left endpoint \(2/(1-3/N)\) of \(J_3\). And \(J_3\) is necessary at the right end: even the largest possible endpoint \(3/(1-2/N)\) of \(J_2\) is smaller than \(3/(1-4/N)\). Therefore \(J_2\) and \(J_3\) must touch. If \(k_2,k_3\ge2\), their adjacent endpoints obey
\[
 \sup J_2\le 2.5/(1-2/N)<2.5/(1-3/N)\le\inf J_3 ,
\]
a contradiction. At \(1/N\) all actual speeds are nonzero modulo \(N\) by the multiplier bound, so there is a floor witness. This proves the asserted necessity of at most one replacement.

For a single remaining replacement \(j=N-i\mapsto k_i j\) the cited theorem says tightness iff every integer from \(i\) through \(ik_i-1\) has a common prime divisor with \(j\). At \(i=2\) this is exactly the condition that every prime at most \(2k_i\) divides \(j\) (the endpoint \(2k_i\) is composite). At \(i=3\) the same reasoning handles all odd primes and the integer 4 forces the factor 2; conversely if every prime at most \(3k_i\) divides \(j\), all listed integers are blocked. This also supplies the sufficiency in both branches.

## Counting

Up to order \(X\) the number of tight boards in this aligned sector is
\[
 X\left(1+\sum_{k\ge2}P(2k)^{-1}+\sum_{k\ge2}P(3k)^{-1}\right)+O(\log X)
 =1.2485889982706\ldots X+O(\log X).
\]
For either winding, primorial growth bounds the admitted \(k\) by \(O(\log N)\), so the sector multiplier constraint is eventually automatic on the listed congruence classes. Counting each residue class costs \(O(1)\) rounding error, and the omitted primorial tail is \(O(1)\) after taking a sufficiently large multiple of \(\log X\). The density of orders admitting at least one non-AP aligned board is \(1/6+1/30=1/5\) (take \(k=2\) in either family; the classes are disjoint). Larger multipliers or an exterior that supplies two distinct rational denominator tests are not classified here.

Archive comparisons: [range zero versus prime absence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8932-L8938) distinguishes requiring prime divisors from a universal cutoff; [essential versus bounded observer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36001-L36007) separates the contact test from the condition making it the only contact; [arc-flip induction versus global path-homology rank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67444-L67450) mirrors the difference between one local obstruction and a global all-height theorem.
