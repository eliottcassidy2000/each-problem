# Almost-all-phase survival forces an absolute integer wall

This is an integer complement to the [all-pair residue law](https://github.com/eliottcassidy2000/each-problem/commit/6f7e4f4a32b9b1b0234b97b7ecd2090b72a680e4), the [active-cut proof](https://github.com/eliottcassidy2000/each-problem/commit/9106b4b8db569e1deaebc5b26183686e56eb1653), and [the distinct physical per-phase wall](https://github.com/eliottcassidy2000/math/commit/01fb0116d5b3689c51895a5e48a83a8dacf16e7e).

Use the same positive integer \(E,C\) gap model and mechanical slope \(\rho\), with \(L+1\) phase cells. If a positive integer \(u\) survives an interval of \(L+1-q\) phase cells, \(0\le q<L\), set
\[
r=\left\lceil\frac{L-q}{q+1}\right\rceil,\qquad
\eta=\log(9/8)-\rho\log(3/2),\qquad \eta_+=\max(\eta,0).
\]
Then
\[
u\ \ge\ \frac23e^{-L\eta_+}\,2^{(3-\rho)r-1}-\frac q4 .
\]
At the critical slope (and for larger slope), a fixed number \(q\) of omitted phase cells forces an exponential lower bound in \(L\) on every positive integer representative, not just a small residue count. For \(q=1\), the exponent comes from a run of at least \(\lceil(L-1)/2\rceil\) active cuts.

## Proof

A cut time is active if its phase lies between two retained cells. There are \(L-q\) active times and \(q\) inactive times. Thus some consecutive active run has length at least \(r\). In the run argument, its entrance is a positive common integer, and the transfers through its active positions are homogeneous on the whole interval. Along any retained factor, the total denominator exponent in those \(r\) steps is \(3r-c\) where \(c\le\rho r+1\). Its numerator is odd. So that common entrance is divisible by \(2^{3r-c}\), and its positivity makes it at least \(2^{(3-\rho)r-1}\).

A mechanical segment of length \(s\) has wrap count within one of \(\rho s\). Its homogenous slope is thus at most \((3/2)e^{s\eta}\). Along a retained path from \(u\), any nonzero additive carry occurs at an inactive cut; there are at most \(q\) such terms, each of absolute magnitude at most \(1/4\) before multiplication by its remaining slope product. Consequently the height at the entrance is at most \((3/2)e^{L\eta_+}(u+q/4)\). Combining the bounds gives the result. The stricter all-phase exact modulus is recovered from the original homogeneous argument when no cut is omitted.

It follows, for example, that at critical slope \(q=o(L/\log L)\) forces a superpolynomial smallest positive seed for the prescribed near-full interval. The assumption is still essential: there is no deduction here about a seed that serves one mechanical factor, and in a putative physical cycle the different phase contexts are usually carried by different rank gaps.

Archive lenses: [pair-block composition](https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8) gives the local-to-global viewpoint, [confined windows](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) keeps a physical contiguous run, and [values beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates charging the representative's absolute size instead of just the number of congruence classes. No unbounded Collatz cycle exclusion follows.
