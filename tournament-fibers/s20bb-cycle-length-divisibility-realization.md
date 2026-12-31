# S20bb: a literal carrier for the fractional binomial coefficients

Source: [S20bb](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d), actual code, output and broadcast read. Its asserted generic b-ary comparison interpretation is not established. Here is an exact alternative finite realization.

For positive integer q and k, take a uniform permutation of qk letters. Its probability of having every cycle length divisible by q is
[
 [x^k](1-x)^{-1/q}=(1/q)_k/k!.
]
Proof: for multiplicities m_j of cycles of length qj, with sum j m_j=k, the probability is product_j 1/((qj)^{m_j}m_j!). Summing over multiplicities gives exp(sum_{j>=1} x^j/(qj))=(1-x)^(-1/q). The q=1 case includes all permutations. More generally the rising-factorial coefficient (r/q)_k/k! counts these permutations with each cycle independently assigned one of r colors, divided by (qk)!. It is a probability only for r=1 without further normalization.

There is a literal prefix operation: adding a disjoint labeled permutation sector with arbitrary cycle lengths on a multiple-of-q number of sites, with arbitrary cardinality qj among the qk sites, contributes exactly one to the coefficient at each j after normalization. Multiplication by (1-x)^(-1) implements the archived contiguous identity. This is a combinatorial convolution, not a generic probability of lying within k tournament flips.

The archived regular tournament polynomial at n=5 is palindromic because global reversal preserves regularity and complements every edge relative to the reference. This does not imply MacWilliams formal self-duality: a binary linear self-dual length-10 code would have 32 words, not 24. The earlier session's monodromy statement describes the distinguished solution, not the full two-dimensional ODE (see S20ba correction).

The transfer is exact for permutations, not an equivalence between arbitrary q-ary comparison systems and tournament score fibers. Gilbreath comparison information has a separate actual carrier in [Berggren XOR](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-berggren-xor.md); a shared generating function cannot identify the named comparisons.
