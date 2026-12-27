# Density-one improvement in unweighted opposite-endpoint rounding

2026-12-27. For the [opposite-endpoint blocker graph](https://github.com/eliottcassidy2000/each-problem/commit/774fc078a185725d81c5a6b3cef9c93cc4b5488e), let \(T=\tau^*\) be fractional vertex-cover cost and \(\tau\) integral cost, including any mandatory endpoint midpoint in both budgets. The [sharp worst-case constant](https://github.com/eliottcassidy2000/each-problem/commit/7f73c934457968e1013c827deb274b90f7167893) gives a relative gap of order \(1/\log T\). It is not typical in the seam modulus.

**Proposition.** Fix \(0<\eta<1\). Except for \(O_\eta(X^{1-\eta/5})\) integers \(N\in[X,2X)\), uniformly for every admissible remainder set in that interval,
\[
 0\le\tau-T\le X^{\eta/2}+O_\eta\!\left(\frac{T}{\log X\log\log X}\right).
\]
In particular for \(T\ge X^\eta\) the relative gap is \(O_\eta(1/(\log X\log\log X))\) on a density-one set of moduli. This is uniform in the physical set: no distribution assumption on extremizers or on the vertices occupied by blockers is used.

## Count the short periods before looking at the set

The doubling map \(u\mapsto2u\bmod N\) has exactly \(\gcd(N,2^j-1)\) fixed sites after \(j\) iterations. For any positive integer \(M\) the divisor identity for the gcd gives
\[
 \sum_{X\le N<2X}\gcd(N,M)
 \le\sum_{\substack{d\mid M\\d\le2X}}\varphi(d)(X/d+1)
 \le3X\,\tau_{\rm div}(M).
\]
The cutoff \(d\le2X\) is important: it keeps the bound even if \(M\) is much larger than the seam modulus. Here \(\tau_{\rm div}\) denotes the divisor-counting function, not vertex cover.

For \(j\ge2\), \(\tau_{\rm div}(2^j-1)\le\exp(Cj/\log(j+2))\) for an absolute constant \(C\). An elementary proof: for a number \(M\) split its prime divisors at \(Y=\sqrt{\log M}\). Small primes give log divisor count at most \(Y\log(1+\log_2 M)=o(\log M/\log\log M)\). For larger primes use \(\log(e+1)\le e\log 2\) for exponent \(e\), and \(\sum e\le\log M/\log Y\). Bounded small \(M\) can be absorbed in the constant.

Take \(L=\lfloor c_\eta\log X\log\log X\rfloor\) with \(c_\eta>0\) sufficiently small. The mean over \(N\in[X,2X)\) of \(\sum_{j\le L}\gcd(N,2^j-1)\) is \(O(L X^{\eta/4})\). Markov shows that the number of moduli where this sum exceeds \(X^{\eta/2}\) is \(O(L X^{1-\eta/4})=O_\eta(X^{1-\eta/5})\). For every other modulus the ambient number of sites on doubling cycles of length at most \(L\) is at most \(X^{\eta/2}\).

## Carry the result into the actual repair graph

The [leaf-peeling identity](https://github.com/eliottcassidy2000/each-problem/commit/c9bce4c76346fe3bae20cbf71e3e6b224635b17a) says that only surviving odd cycles charge, exactly half a unit each. The short-cycle charge is bounded by the ambient site count just estimated. Each longer odd cycle costs more than \(L/2\) fractionally, so their aggregate charge is at most \(T/L\). Any mandatory midpoint is charged on both sides equally and deleting it cannot create a cycle. This proves the uniform bound. The exceptional estimates sum over dyadic blocks to give density one of the moduli with the stated relative bound at polynomial-sized budgets.

Three archive parallels:

- [Sampling boundary](https://github.com/eliottcassidy2000/math/commit/744cf457a0f67795dc0e0bd81ea5d208645cde84): a sharp worst-case observation does not automatically describe most sampled carriers. Here the denominator scan controls them separately.
- [Fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70): retain a named phase before counting repeats. Here the phase is the exact modulus \(N\), and short periods are charged only when they can occur on it.
- [Superlacunary phase exceptions](https://github.com/eliottcassidy2000/math/commit/a293e9547568cac0b96d8698822bb684da544c2b): a thin exceptional family can have much stronger arithmetic structure than typical sites. Here the Mersenne spheres showing sharpness are compatible with the density-one improvement.

This does not make a polynomial cover budget cheap in absolute terms, prove cheap covers on extremizers, or settle either signed mean or the fixed-length asymptotic in Erdős #142.
