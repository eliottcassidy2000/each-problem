# Transfer 624 — parity-split reflected spine observer and exact signed second moment

Source [KPS S86](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e). Its Fibonacci analogy needs a sign correction: F_(-j)=(-1)^(j+1)F_j, so the even-indexed strand is antisymmetric, odd-indexed symmetric. Here is a literal reflected Hamilton-spine parity law using the exact [second moment of transfer 616](https://github.com/eliottcassidy2000/each-problem/commit/7d0617bf67783dca420fb1ea3de8a1abf6d117e8).

Take a specified anti-involution θ reversing the natural labels, n=2m+e, e=0 or 1. On a uniform θ-compatible tournament let F be the number of Hamilton paths fixed by reversed θ and let K be their signed count, each path weighted by (-1)^(number of descending steps). Paired steps of a reflected path have identical ascent/descent status: reverse the order and complement the labels. Thus for odd n all steps are paired, K=F. For even n only the central seam remains, so the sign of that path equals the chosen side of its terminal pair (positive for the lower-numbered endpoint). This gives an exact parity split, not a metaphor comparing Fibonacci values and Fourier levels.

## Even-order signed variance

For n=2m write F_j for the fixed paths with terminal pair j. The signed contribution of these is c_j F_j, where c_j is the oriented central seam sign from the lower member to the higher member. Swapping members of pair j is a symmetry of the uniform θ-compatible law; it preserves all F_i and reverses c_j alone among the central signs. Hence E K=0, cross terms vanish, and E K²=Σ E F_j².

Write E_(2k)(t) for the normalized ordinary Hamilton Fourier energy of degree 2k at order t, with no nonconstant terms for t=0,1,2. Then the exact formula is
`E K²/(m!)² = (1/m) Σ_(L=0)^(m−1) [2^(−L)/(m−1)_L] [1+Σ_(k≥1)4^(−k) E_(2k)(m−1−L)].`

Proof: fix the first uniform candidate half path by permutation of pair names and swaps of their members. The cross-terminal-pair part of the signed second moment vanishes by the symmetry just proved. The second candidate has the same terminal pair with probability 1/m. Its central orientation requirement agrees only when it chooses the same side; the relative planted weight is 2 then and 0 otherwise, giving mean-one for that side. Conditional on this agreement, both path signs multiply to +1. Expand the relative planted likelihood over subsets of shared internal constraints. A selected terminal run of L internal edges is forced to occur at the end in forward pair order with all L predecessor sides matching. Its probability/weight is exactly 2^(−L)/(m−1)_L and it has no evenness restriction because its terminal side and direction are fixed. Every other selected run has independent side/direction reversal, giving zero if its length is odd and the usual even-block contribution otherwise. Among the remaining t=m−1−L pair names, the degree-2k even-block sum is exactly 4^(−k) E_(2k)(t), by the same contraction and spacing count as transfer 616. Sum the disjoint choices of the terminal run length, including L=0, and all other runs. This proves the formula.

The known ordinary Hamilton variance is 2/t+O(t^−2) with level-two dominating and higher energies O(t^−2). Thus the L=0 bracket is 1+1/(2m)+O(m^−2); the L=1 summand is 1/(2m)+O(m^−2). The remaining terms sum to O(m^−2) because the brackets are uniformly bounded and (m−1)_L≥(m−1)(m−2) for L≥2. Therefore
`E K²/(m!)² = m^−1(1+m^−1+O(m^−2)).`
The leading unsigned relative variance is 1/(2m), but the signed mean is zero and its normalized second moment is ~1/m. At odd order K=F instead. No signed Gaussian limit is inferred from the variance alone.

## Archive lenses
* [Two-gap race route](https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434) keeps the terminal and interior comparisons separate.
* [Coverage-variance resonance](https://github.com/eliottcassidy2000/math/commit/909ac5456b0c8dd407de7cb54c17adab44bbca32) highlights a variance identity that needs actual correlated terms.
* [Z/2 Buffon synthesis](https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b) separates an involution's fixed space from its anti-invariant signs.
Our [reflected-spine Gaussian law](https://github.com/eliottcassidy2000/each-problem/commit/69606278d653541376dc7c665a6b38a208fde8be) is for the unsigned register, whereas this is the literal central-seam parity observer. Both use specified anti-involution boards, not uniform self-converse classes or unrestricted Hamilton coverage.