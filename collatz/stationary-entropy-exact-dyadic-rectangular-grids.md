# Exact dyadic alignment and anisotropic stationary entropy

Audit and rectangular extension of [Ramanujan's stationary grid proof](https://github.com/eliottcassidy2000/math/commit/4c0dc83929ef548a87dd9894cee2fdafed6c30ca). We verify the main entropy estimate using the pinned [two-arm theorem T2](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156) and the common-phase overlap identity, not the higher-arm Maxwell and inverse-moment assertions.

Write H(a,q) for stationary entropy on real bins of width 2^(-a) based at integer multiples of that width and ternary cosets mod 3^q, and L=a log 2+q log 3. Uniformly for integers a,q≥1,

    L − (1/2) log(max(a,q)) − O(1) ≤ H(a,q)
         ≤ L − (1/2) log(min(a,q)) + O(1).

Consequently the sharp half-log correction holds uniformly on any family where a and q are comparable, including fixed anisotropic power scales and the original isotropic sequence.

## Upper bound and the zero-inflation audit

Use prefix depth n=min(a,q). Conditional on the integer part i of the independently drawn stationary tail, every output lies in the union U_(n,i) of word images of Ω_i=[i,i+1)×Z₃. The endpoints for a word at count k and carry C are exactly (C+3^k i)/2^n and (C+3^k(i+1))/2^n. Both are on the grid since a≥n. Its ternary coset is already a union of q-level cells because q≥k. So the *union itself* is a union of grid cells, with zero inflation and count exactly exp(L)·Haar(U_(n,i)). This uses the half-open convention on the real line.

For completeness, the volume is the probability that a word sampled with uniform domain seed is the unique max-count word covering its output. This is at most failure to join the immediate positive count companion. In the coordinate X'=3^(-1)X+t/3 with integer t, T2 has d=−1 and β=0, including when v₃(t)=0. The bound |t|≲1+|i| follows from the real representatives. Thus the probability is O((1+√log(2+|i|))/√n) uniformly. For the *stationary* seed merely use support: it need not be uniform inside Ω_i. Average the log of the cell count and add H(i). Both H(i) and E log(2+|i|) are bounded by the positive fractional moment of the stationary perpetuity.

For a *uniform* seed in Ω_i, the smoothed finite density is exactly constant on each of these cells, so its grid entropy equals L plus its differential entropy, with no additional loss. Any valid sharp asymptotic for the smoothed differential entropy therefore transfers to this finite-law grid literally. This observation does not give the additive constant for the stationary sample.

## Lower bound

The [prefix endpoint/CRT proof](https://github.com/eliottcassidy2000/each-problem/commit/1d470b0d49d529c534a1772d790776f4e068d9fd) works with m=ceil(40 max(a log 2,q log 3)). At each fixed count, carriers C are distinct; a cell contains at most 2^m exp(−L)+1 capacities since C lies in one residue mod 3^q and in an interval of length 2^(m−a). Condition on the binomial count to pay at most (1/2)log m+O(1) entropy. Couple to the independent stationary suffix. The real error exceeding 2^(-a) has probability O(2^(a/2)·.966^m); the ternary error exceeding 3^(−q) has probability at most 3^q(2/3)^m. Both decay exponentially in max(a,q), so the missing prefix-cell entropy is O(1) by three neighboring cells on success and at most 2^m prefix cells on failure. This gives the stated lower bound.

Archive lenses: [Golay conditional diagonal fibers](https://github.com/eliottcassidy2000/math/commit/d60cff1b231e203939c2e9c1f4c347ca2a361d37) separate a support count conditional on an exact boundary mark from the unconditioned mixture; [tripartite crossover recovery](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) similarly keeps two different controlling scales; [Leech next-shell test](https://github.com/eliottcassidy2000/math/commit/3213e32330252f94b2065f2f660569a7b1451279) warns against treating a tight first-scale asymptotic as a law on arbitrarily separated scales. The genuinely eccentric regime, additive stationary constant and ordinary Collatz remain separate.
