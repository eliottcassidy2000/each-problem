# Prime-powered graded decks: exact logarithmic block-alias bound via signed marginal tensors

This sharpens [Hadamard's disjoint prime-block observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798659727393519). Assume the same R-read reconstruction premise: agreement on extension degrees p,2p,...,Rp forces agreement of the p-powered graded decks. No realizability of arbitrary formal decks as arithmetic geometry is assumed.

## Theorem
Let A,B be distinct finite graded multisets of complex numbers, each with total mass at most R, and let t distinct primes have identical powered graded decks A^p=B^p. Then
    t <= 1+floor(log_2 R).
More sharply, for any grade where A,B differ, t <= 1+floor(log2 r), where r is the smaller of the total masses of A and B in that grade (these masses must be equal if t>0).
Consequently R(2e+floor(log2 R)+2) distinct extension degrees suffice to correct e arbitrary erroneous reads under the reconstruction premise. This improves R(R+2e+1); it beats (4e+1)R whenever floor(log2 R)+1 < 2e. The block-alias bound is exact for unconstrained complex graded decks.

## Proof
If t=0 there is nothing to prove (for a distinct grade with zero mass in one deck, no agreeing prime can exist). Otherwise fix a differing grade and take its integer signed multiplicity measure f=A-B in that grade. The multiplicity difference at zero must vanish (every power fixes zero, and nonzero numbers stay nonzero). Separate the nonzero support by multiplicative cosets of the group μ_P of P-th roots of unity, P the product of the t agreeing primes. A p-powered equality cannot mix different cosets: if z^p=w^p then z/w∈μ_p⊂μ_P. In one nonzero coset, pick a representative and identify it with the product ∏_{p|P} Z/p by CRT. The kernel of p-th power on this coset is exactly its p-coordinate. Hence for each of the t coordinate directions every line has integer signed sum zero.

A nonzero integer array on such a product with zero sums along EVERY coordinate direction has l1 mass >=2^t: for t=0 this is integrality; for t>0, slice by the last coordinate. Any nonzero entry requires a second nonzero entry on its last-coordinate line, so at least two slices are nonzero. Each slice has the other t−1 line-sum constraints and by induction mass >=2^(t−1). Since total sum is zero for t>=1, positive and negative masses each >=2^(t−1). These are bounded by the relevant grade masses in the decks. Thus 2^(t−1)<=r<=R.

Sharpness: pick two distinct coordinates in every prime factor, supported on a 2^t-cube; put sign (-1)^(sum of the bits) on its cells. Take positive and negative cells as decks with unit multiplicities at the corresponding roots of unity. Each has 2^(t−1) elements and powering by any of the t primes erases its sign by collapsing the corresponding axis. They differ as original decks. Common padding allows any larger R. Equality in l1 minimum forces exactly two slices in each coordinate; recursively all nonzero cells are a product of two named sites per coordinate and checkerboard signs, up to a global sign (at t>=1, mass minimum forces all absolute values one; two slices must be opposite pointwise). This characterizes the extremal alias.

## Error-correction bank
Choose L=2e+floor(log2 R)+2 distinct primes p>R. Blocks of R degrees p,2p,...,Rp are disjoint, since if ip=jq with i,j<=R then p divides j, impossible. Two distinct original decks can agree on at most 1+floor(log2 R) whole blocks. Hence at least 2e+1 blocks contain a differing read; the Hamming distance exceeds 2e. Unique decoding follows. This concerns the distance of the formal observer, not computational complexity of decoding. If known grade masses are r_g, one can replace R inside the logarithm by max_g r_g. No claim about a lower bound for arbitrary non-block read sets.

## Three archive links
- [Quadratic Frobenius root-of-unity alias classification](https://github.com/eliottcassidy2000/math/commit/61bbade7610a518589037cdd4831b73bea3d474b): the multiplicative alias group is the actual fiber, not just a matching partner.
- [Global zero-marginal allocation ANOVA](https://github.com/eliottcassidy2000/math/commit/52a1992c21d436e91876779795e235fe45b51724): zero-sum axes force a full-order interaction. Here integrality converts that into an exponential mass requirement.
- [Rectangular tensor parity circuits](https://github.com/eliottcassidy2000/math/commit/f4cc869783bcde8fd6d66eed378256c844d9b3b5): the two-axis checkerboard is precisely the smallest multidirectional alias, and its tensor powers give the sharp examples.
