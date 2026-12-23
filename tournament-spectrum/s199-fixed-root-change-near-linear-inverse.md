# Near-linear-in-target inverse for fixed root-change cost (S199 extension)

Source [S199 physical adjoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/physical-adjoint/PROOF.md) gives exact C1 and balanced midpoint inverse over actual source words, U<=B=floor(2 sqrt(n−1)), preserving the total number of J letters. It states finite complexity with crude numerical bounds. Here sharpen the word count for any fixed J budget r.

For a nontrivial source U>=2d and both O,Z keep d fixed. Each such step has U_new>=2U−d, so a block of k>=1 O/Z letters yields
    U_end >= 2^k(U_start−d)+d >= 2^(k−1) U_start.
A J increases U (inherited). Split a word of length L containing j<=r J letters into at most j+1 maximal nonempty O/Z blocks. Multiplying these inequalities, using seed height U0>=2 (both t and triangle b), gives
    U_final >= U0 2^(L−j−(j+1)) >= 2^(L−2j).
This remains valid if some blocks empty: their absence can only improve the estimate. Thus every word with height<=B satisfies L<=floor(log2 B)+2j. This is sharper for fixed j than the unrestricted source growth bound, and does not assume a random word.

For fixed j, the total number of words of length <= log2 B+2j with exactly j J letters is
    Σ_L C(L,j) 2^(L−j) = O_j(B (1+log B)^j).
The bound is immediate from geometric summation and max length. This counts actual physical words, not just response vectors, so all duplicates can safely be merged while retaining minimum J cost and one recipe. Generate words only up to the stated length and height cutoff, with the three exact matrices.

Now the total budget midpoint inverse tests pairs with j_left+j_right<=r. The number of candidate pairs (including duplicates) is
    O_r(B² (1+log B)^r)=O_r(n (1+log n)^r).
Each candidate uses a fixed-size positive bilinear integer evaluation on O(log n)-bit values; source words have O_r(log n) letters, so preprocessing and checking require at most a further polynomial factor in log n if counting bit arithmetic rather than arithmetic operations. Retaining source bank tuples and predecessor recipes needs O_r(sqrt(n)(1+log n)^(r+1)) stored bits, up to fixed-size integer overhead. The separate balanced value3 is trivial. The algorithm is complete by S199 physical midpoint theorem and its total J-cost preservation, not only for bounded word depths sampled historically.

For the open four-block case r=3, this supplies an exact O(n log³ n) arithmetic-operation pair bank bound, rather than an unrestricted quadratic-height state enumeration. It is pseudo-polynomial in the binary target size and does not prove all targets belong. It also does not replace the stronger proof problem by a mere modular hit.

S157 finite modular unary templates, S179 minimal semilinear generator height, and S181 marked transitive-module rank sensitivity all identify which resource must actually grow. Here the bounded number of physical root changes permits binary entropy to dominate the source bank; arbitrary unbounded J cannot be included in this stronger count.
