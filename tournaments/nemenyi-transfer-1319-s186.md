# Within-score reversal density has exact binomial leading law

Source: [S186](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f).

For an arc u→v, a reversal changes the two labeled scores by −1,+1. The sorted score multiset is unchanged iff d_u=d_v+1: equality of the square-score sum gives necessity, and exchanging the two values gives sufficiency. Otherwise sorted score L1 distance is exactly two (sorting is L1 nonexpanding, totals equal). For a uniform labeled tournament, conditioning on one arc, the other two endpoint score counts are independent Bin(n−2,1/2); equality has probability P=binom(2n−4,n−2)/4^{n−2}. Thus the exact mean number of marked score-preserving arc flips is mP. The twin self-loop probability per marked arc is 2^{−(n−2)}; twins automatically have score difference one.

Outside the exceptional near-automorphism set of the S184 companion, all non-twin marked arcs have different neighbor classes. The same Burnside change of measure bound therefore gives the count of simple within-score edges
  W_n=(V_n/2)[mP−m 2^{−(n−2)}+O(n^{10}2^{−2n})].
Cross-score edges C_n=(V_n/2)[m(1−P)+O(n^{10}2^{−2n})].
In particular W_n/|E| ~ 1/sqrt(π(n−2)); the within-score fraction declines, while the raw count grows. This is a global density statement, not a conditional probability that any two adjacent score-sequence classes share an edge. The latter forgets the named reversal contact.
