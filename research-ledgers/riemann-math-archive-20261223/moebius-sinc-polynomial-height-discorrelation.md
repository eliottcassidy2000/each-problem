# The Möbius-sinc CRT lower scale disappears at every polynomial height

For $F_M(s)=\sum_{m\le M}\mu(m)\sin(s/m)$, [the unrestricted CRT construction](https://github.com/eliottcassidy2000/each-problem/commit/247c3408537ab831bf2a3fad700053b228ae7e3e) gives a lower bound of order $M/\log M$. At restricted height there is a contrasting unconditional result:
$$
\text{For every fixed }A,B>0,\qquad
\sup_{|s|\le M^B}|F_M(s)|\ll_{A,B}M(\log M)^{-A}.
$$
This is a deduction from the published short-interval Möbius estimate, not a new estimate for short intervals.

**Proof.** It suffices to take the imaginary part of the exponential sum. Omit $m\le\lceil M^{1/2}\rceil$, at cost $O(M^{1/2})$. Partition the remaining range consecutively into blocks $(X,X+\lfloor X^{3/4}\rfloor]$, discarding at most one terminal fragment of length $O(M^{3/4})$. On a full block put $u=(m-X)/X$. Approximate
$$
\frac{s}{m}=\frac{s}{X}(1-u+u^2-\cdots+(-u)^d)+R,\qquad
|R|\le |s|X^{-1}(H/X)^{d+1}.
$$
For fixed integer $d\ge\lceil8(B+1)\rceil$, the error is $O(M^{-1})$ uniformly, since $X\ge M^{1/2}$ and $H\le X^{3/4}$. The total error in the exponential sums is therefore $O(1)$. Divide the displayed polynomial by $2\pi$ to use the usual circle exponential. [Matomäki–Shao–Tao–Teräväinen, Corollary 1.3(i)](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/higher-uniformity-of-arithmetic-functions-in-short-intervals-i-all-intervals/6DF08E2A3EFABB2DD0DA6CDA38649B18#) applies uniformly in its coefficients: take $\varepsilon=1/16$ so the full blocks satisfy its interval restrictions for large $M$. The block errors sum to $O_{A,d}(M(\log M)^{-A})$, using $\log X\ge(\log M)/2$. The two endpoint omissions are smaller than this. The proof also works for $s/m^\rho$ at any fixed $\rho>0$, by a fixed-order Taylor expansion.

**An elementary check on the exact CRT dial.** When $s=2\pi t$ with integer $t$, the exact nearest-$3p/4$ choice of the original large-prime bank forces $p\mid(4t-1)(4t+1)$. Thus at most $\log |16t^2-1|/\log(M/2)$ primes above $M/2$ can match that choice (zero at $t=0$). Aligning a positive fraction of all those primes by this particular recipe forces exponential height, even without imposing zero residues at the small primes. This alone would not bound the actual sum since approximate and mixed alignments could also matter; the short-interval argument bounds the full sum for all real parameters of polynomial height.

**Application boundary.** In the [archived covering term](https://github.com/eliottcassidy2000/math/blob/13096ad51128fdcf24e8db1b13549a7e0e55f7e8/01-canon/theorems/THM-879-vgrid-moment-and-moebius-sinc.md), apply the result with $M=\lfloor k/d\rfloor$ and $s=2\pi hv\lambda/d$. It covers only blocks satisfying a fixed polynomial height condition on this rescaled argument. It does not establish that all geometrically required blocks satisfy the condition, handle many blocks with small $M$ automatically, or close the covering conjecture. It does rule out an $M/\log M$ obstruction anywhere in that fixed-polynomial window.

Three archive analogies: [resonant energy on the named lattice](https://github.com/eliottcassidy2000/math/commit/f69e7ba509c772892d1124ff398ed7a6c787a68b) keeps the actual admissible parameter bank; [palindromic path involution](https://github.com/eliottcassidy2000/math/commit/447a22411e0a9e0f6c61bc97c9dd6968dfb83621) reminds us cancellation at a named observer does not imply another observer's cancellation; [Euler–Zariski ramification obstruction](https://github.com/eliottcassidy2000/math/commit/51e6c58ad4f4e67b7334d33d595e204d0ebd44a8) distinguishes a local check from what escapes to infinity. Here the endpoint between the polynomial and exponential height regimes remains unlocated.
