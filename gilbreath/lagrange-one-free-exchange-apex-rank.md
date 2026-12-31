# A single free prime-gap exchange makes the local apex as hard as the source

Take the [two-boundary setting](https://github.com/eliottcassidy2000/each-problem/commit/d60e8af6b984c5c3c4063f82676e502841e68295): W=log X, w=log W, m→∞ with m² log w=o(w), 1≤D≤W^(1−ε). The m consecutive prime half-gaps are ≤W and divisible by D. Fix two distinct positions i,j in 0,…,m−1. Suppose

    binom(m−1,i) and binom(m−1,j) have opposite parity.

Report every comparison sign in the absolute-difference triangle, every cell's parity and least dyadic upper bucket (zero separate), every source value except these two, and the total span. This already fixes every cell supported away from both sites.

**The maximum number of different local apex values on one report is (W/D)^(1−o(1)).** Each can even have a support window occurring X^(1−o(1)) times in [X,2X]. The same one-parameter family varies *every* cell where the two corresponding Pascal bits differ, simultaneously and injectively. This is about the interior apex on m half-gaps, not the global left edge starting at 2.

To see that many literal inputs survive, use the previous proof before boundary pigeonholing: there are at least exp(m log(W/D)−O(m²+m log w)) distinct frequent source vectors. All signs and coarse cells cost O(m² log w) nats. Pinning m−2 named source entries and the sum costs at most (m−2) log(W/D)+log(1+mW/D). Thus some report retains exp(log(W/D)−O(m² log w)) choices, with the matching upper bound W/D from either free coordinate.

On this common sign list every cell is an integer linear form in the sources: take the chosen signed adjacent difference at every step. Its coefficient row reduces modulo 2 to the corresponding ordinary Pascal row, since each sign disappears. This also holds on ties, using a fixed tie convention. Between two realizations the gap vectors differ by t(e_i−e_j) for nonzero integer t. The apex difference is therefore t times an **odd** integer. Its 2-adic valuation is exactly v₂(t), regardless of the intermediate signs. The same computation for any cell uses the two shifted binomial entries with out-of-support entries zero. In particular all the claimed apex values are distinct, even without using the size of the odd coefficient.

For a central exchange take m=2^a−1, i=⌊m/2⌋, j=i+1 (a≥2). Modulo 2 the polynomial (1+z)^(m−1) has exactly the even powers through m−1, by the binary expansion of m−1. Thus either adjacent pair works, and for the central pair even both boundary tapes of length (m−3)/2 are fixed. With m=2^a instead all apex coefficients are odd, so this **unit-slope test** for a span-preserving exchange is silent; it does not imply the integer slope vanishes.

The worst-case number of extra yes/no answers for exact local apex recovery on this promise is (1+o(1)) log₂(W/D): the fiber gives the lower bound and encoding one remaining gap gives the upper. This does not price a yes/no threshold at the leading wall. The unknown global location is not supplied.
