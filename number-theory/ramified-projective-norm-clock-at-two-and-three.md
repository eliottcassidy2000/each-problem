# The wild-prime projective norm clock

Extends [the ramified/parabolic clock at p≥5](https://github.com/eliottcassidy2000/each-problem/commit/017fb7b504f6a690df1f1bcf87b42ac69d96f167). This is an elementary orbit census, not a result about prime adjacency.

Let $p=2$ or 3, $p\mid D$, and let $g=1+u\delta$ in $\mathbb Z_p[\delta]/(\delta^2-D)$ with $u$ a unit. For a primitive class $[A:B]\bmod p^k$, put $r=k-v_p(A^2-DB^2)$, with valuation infinity for zero.
- For $p=2$, the period is $2^{\max(r,0)}$.
- For $p=3$, write $c=v_3(3+u^2D)$. The period is one for $r\le0$, and $3^{1+\max(r-c,0)}$ otherwise. In particular $c=\infty$ means all nonfixed points have period 3, not that the entire action is trivial.

## Proof
If $g^n=a_n+b_n\delta$, then $a_n$ is a unit since reduction modulo $(p,\delta)$ is 1. At a primitive projective class the equality after n steps is precisely $v_p(b_n)+v_p(A^2-DB^2)\ge k$, by taking the two-column determinant and using a unit projective coordinate. An exponent prime to $p$ preserves the valuation of the normalized $\delta$ slope: for $s\ne0$ the coefficient of $\delta$ in $(1+s\delta)^m$ equals $ms$ plus terms divisible by $ps$ when $p\nmid m$. A zero slope stays zero.

At 2, the normalized squaring map is $s\mapsto 2s/(1+s^2D)$, increasing finite valuation by one. At 3 the normalized cube map is $s\mapsto s(3+s^2D)/(1+3s^2D)$. The first cube sends the unit slope $u$ to valuation $c\ge1$ (or scalar if infinite); every subsequent cube increases finite valuation by exactly one, because $v_3(s^2D)\ge3$. Taking the least exponent satisfying the determinant test proves the period formulas.

## Histogram and contrasting examples
For $1\le j\le k$, let $K_j$ count norm valuations at least $j$, and set $K_0=p^k+p^{k-1}$ and $K_{k+1}=0$. Only the $B=1$ chart matters for positive $j$. If $j\le d=v_p(D)$, $K_j=p^{k-\lceil j/2\rceil}$. If $j>d$ and d is odd then $K_j=0$. If $d=2w<j$, put $D_0=D/p^{2w}$ and $s=j-2w$. Then $K_j=p^{k-j+w}\rho_p(s,D_0)$, where $\rho_p$ counts unit square roots of $D_0$ modulo $p^s$. At 3, $\rho_3$ is two or zero according as $D_0\equiv1$ or 2 modulo 3. At 2, $\rho_2=1$ for $s=1$, is two iff $D_0\equiv1\bmod4$ for $s=2$, and is four iff $D_0\equiv1\bmod8$ for $s\ge3$, and zero otherwise. For $s\ge3$ the kernel of squaring on units has four elements (count $v_2(z-1)+v_2(z+1)$); its image is exactly the $1\bmod8$ subgroup by cardinality. The count follows by writing $A=p^wz$ and counting the free digits. For each $j$ divide $K_j-K_{j+1}$ by the period for $r=k-j$.

At 3 with $D=6$, both $u=1$ and $u=2$ give precisely the same norm histogram, but give $c=2$ and $c=3$. On $[1:0]$ at $k=4$ the periods are 27 and 9 respectively. For $D=-3,u=1$, the first cube is scalar, so all remaining periods are at most 3. At 2, $D=4$ and $D=20$ agree on odd-unit squareclass modulo four after division by four, but disagree modulo eight; at $k=5$, the latter has no fixed points.

Independent orbit replay: 34,899 classes in 2,771 complete orbits, both primes, $1\le k\le5$, all eligible $-21\le D\le21$ and $1\le u\le5$. Canonicalize into either $A=1$ or $B=1$ with $p\mid A$, iterate $(A,B)\mapsto(A+DuB,B+uA)$, and compare with the formula.

## Historical cross-checks
- [Named relation-lattice fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13090-L13094): a common carrier does not collapse a marked residue class; here equal norm histograms need not give equal period histograms.
- [Height-completed contact collar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39941-L39953): the first residue level that repairs the quotient changes at 2, from square information mod 4 to mod 8.
- [Two-root recurrence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64122-L64130): distinguish a special seed or entrance step from the regular recurrence after entrance. Here the literal projective cube, not the norm alone, sets the entrance height.