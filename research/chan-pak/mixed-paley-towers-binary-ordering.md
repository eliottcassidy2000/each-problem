# Mixed doubly regular towers: exact binary ordering law

Let T_1,...,T_s be doubly regular tournament founders of odd orders q_i≥3, outermost first in their lexicographic product. Set N=∏q_i, P_i=∏_{j<i}q_j. For the binary row-zero adjacency D and Φ=t²+t+1, the whole binary operator is semisimple. Put
```
K = Σ_(i: q_i≡3 mod8) P_i(q_i−1).
```
The characteristic and elementary-divisor data are exactly
`t^(1+(N−1−K)/2) (t+1)^((N−1−K)/2) Φ^(K/2)`, every elementary divisor to the first power. In particular nullity Φ(D)^j=K for every j≥1.

## Founder and tower calculation

For a doubly regular q-site founder, A is its zero-diagonal adjacency, k=(q−1)/2 is odd and λ=(q−3)/4 is the common-outneighbor count. Over F2,
`AA^T=(k−λ)I+λJ`, `A^T=I+J+A`, and `AJ=J`.
Thus `A²+A=((q+1)/4)(I+J)`. The same identity holds for D=A+I. On the zero-sum space E of dimension q−1, q≡3 mod8 gives Φ(D)=0, and q≡7 gives D²+D=0. The roots of both polynomials are simple. In the q≡7 case the 0 and 1 dimensions on E agree: the dot product restricts nondegenerately to E, and D^*=I+D there, so the 0 and 1 multiplicities are interchanged by taking the adjoint. The single constant outside E has eigenvalue zero.

For uniform odd substitution T[V], decompose each V fiber into its constant plus its zero-sum part. The fiber constants carry D(T); on the zero-sum part of fiber i all cross terms vanish, leaving D(V)+k_T I, where k_T is the parity of the outdegree of the founder vertex. These parity shifts preserve Φ and interchange the equally sized base 0/1 pieces on augmentation spaces, so that iterating adds P_i local augmentations of type i and one overall constant. This is the odd regular specialization of [the all-module primary split](https://github.com/eliottcassidy2000/each-problem/commit/e7f83c5938b2016fda29a6d11569269c5a481719), with the base-field eigenvalues tracked as well.

## Exact adjacent exchange and extremizers

Before two levels let the prefix product be P. If q is 3 mod 8 and r is 7 mod 8, then the order (q,r) contributes P(q−1) to K and (r,q) contributes Pr(q−1); spinning the two therefore changes K by P(q−1)(r−1). Later levels see the same prefix either way. Same-type adjacent swaps leave the register unchanged. If A is the product of all 3-mod-8 orders and B the product of all 7-mod-8 orders, the smallest K is A−1, attained by putting all 3-mod-8 levels first; the largest is B(A−1), attained by putting all 7-mod-8 levels first. This includes empty types. The smallest mixed example is C3[Paley7] versus Paley7[C3], with K=2 versus 14.

The [hierarchical real determinant comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798666665865939) sorts Paley branches by their numerical orders, whereas this binary register sorts by their mod-8 types. They are not interchangeable: for example, numerical increasing order gives the binary minimum for (3,7) but the binary maximum for (7,11). No claim about maximizing actual Hamilton paths or number-theoretic BSD descent follows.

Archive lenses: [the order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) motivates treating the first contrasting order as a named site; [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) suggests not identifying two different spectra; [CRT placement versus coarse covering](https://github.com/eliottcassidy2000/math/commit/c10693a9478f93df9940661cb998d8f290fba791) is a parallel case where retaining the order of placements can matter beyond a residue inventory.