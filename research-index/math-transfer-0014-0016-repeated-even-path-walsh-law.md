# Math transfer 14–16: exact repeated-block coefficient

- [14 / S14b](https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1): the literature map separates the claw-free root criterion from Hamiltonian enumeration and unrestricted tournament inequalities.
- [15 / S15](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd): the perpendicular maximizer and the independent ultra-log-concavity question retain more than the scalar count.
- [16 / S16](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361): the degree-six root, perpendicular bell-curve, and Johnson-graph tests compare distinct combinatorial regimes. These are archival pointers, not claims that ultra-log-concavity is proved generally.

## Repeated blocks

Continue the fixed-apex model: the apex v has a unique in-neighbor y and all m other vertices are out-neighbors. Partition the m+1 vertices off the apex into r named path blocks of positive even edge length (so every block has odd order), and retain the product of all signed arcs in those blocks. Write N=m+1 for the total order off the apex. Then the coefficient in A−D is

    r! 2^(r−N)       if y is an endpoint of its path,
    2 r! 2^(r−N)     if y is internal to its path.

Every marked block is contiguous in a path or one packed cycle, and either orientation has product +1 because each block has even edge count.

If y is an endpoint, A counts all 2^r r! ordered, oriented block paths except the 2^(r−1)(r−1)! starting at y. Multiply by 2^(1−N), the probability of an interior Hamilton path. If y is internal no path starts at y, and D is zero because y must be last on the off-apex part of the apex cycle. This proves the internal formula and gives (2r−1)(r−1)! 2^(r−N) for A in the endpoint case.

For D in the endpoint case the apex cycle contains an even number s≥2 of blocks, including the y-block, which is last with its orientation prescribed. It contributes (s−1)! orderings, times one factor 2 per other block. Each complementary packed cycle contains an odd number j of blocks and contributes (j−1)! cyclic orders, all orientation choices, and packing weight 2. There are no unused vertices since every vertex is incident to a mark. After extracting the common factor 2^(r−N), the residual sum for a complementary set of t blocks has labeled generating function exp(2 sum_{j odd} z^j/j)=(1+z)/(1−z): its value is 2t! for t>0, 1 at t=0. To see the common factor, all packed cycles together use exactly N fair edges except for saving one at the root cycle (which has two fixed apex edges); all r blocks have two orientations except the y-block. Hence each even s<r contributes 2(r−1)! to the scaled sum, and s=r contributes (r−1)! when even. Total D is (r−1)(r−1)! 2^(r−N). Subtracting gives the formula.

Exact scaled recurrences and coefficient checks through r=30 agree. At r=2, N=6 this gives +1/8, the preceding literal two-block example. For r equal three-vertex blocks the expression is r!/4^r; growth as a raw coefficient does not contradict probabilities, since A,D count labeled objects. The compressed odd-cycle inventory is a conditioned counterpart of [KPS's bounded-packing run grammar](https://github.com/eliottcassidy2000/each-problem/commit/ed515d6c852a30eb0fe3190bb188589137f65467), but here r can grow because the observation fixes every block rather than bounding the packing number of the physical tournament.
