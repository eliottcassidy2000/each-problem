# Cyclic rank residuals contain a second AP-free carrier

Let c₃(m) be the maximum size of a subset of Z/m avoiding three-term progressions of three distinct residues. Take a cyclic AP-free set A of size s in Z/N. Sort its integer lifts x₀<⋯<x_{s−1} and extend by x_{i+s}=x_i+N. The residual e_i=x_i−iN/s is s-periodic.

**Strip theorem.** For every real a, the rank set {i mod s : a≤e_i<a+1/2} is itself cyclically AP-free. Indeed, lift three progressing distinct ranks to i,i+d,i+2d in Z. Then x_i−2x_{i+d}+x_{i+2d}=e_i−2e_{i+d}+e_{i+2d}. The right hand side is strictly between −1 and 1, so the integer on the left vanishes. The three residues mod N are distinct, a contradiction. The same proof, with an arbitrary real slope and ordinary index progressions, works on any consecutive h ranks with r₃(h) replacing c₃(s).

Consequently every closed residual band of width W contains at most (⌊2W⌋+1)c₃(s) ranks. In particular
`max e − min e ≥ (ceil(s/c₃(s))−1)/2`.
The range on the left is exactly the largest absolute discrepancy of the sum of any consecutive block of cyclic gaps from its length times N/s: such a discrepancy is e_j−e_i for a forward block, and any pair of residues can be realized this way. Thus the obstruction applies to *some physical arc*, not just to one seam. It also applies diffusely: for any proposed intercept, at most (⌊4u⌋+1)c₃(s) residuals lie within distance u. In particular, for u=(s/(2c₃(s))−1)/4>0, at least half of the ranks have distance at least u. One cannot concentrate all the necessary discrepancy in a few sentinel sites.

An exact integer replay enumerated every cyclic AP-free set for N≤13 and ran 6,236 checks of the strip and range inequalities, including even periods (order-two degeneracies do not count as three distinct terms). It used integer residuals s x_i−Ni and compared twice their difference with s.

This complements the bounded maximum-minus-mean gap construction: bounded one-gap excess does not imply bounded integrated gap discrepancy. Since c₃(s)≤r₃(s)=o(s), the latter must diverge. It does not control the signed square or cube mean, and gives no fixed-length asymptotic.

Archive parallels (not inputs): [structure versus width](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25841-L25852), [named max-gap carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50419-L50430), [symmetric versus ordered observables](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71554-L71565).
