# Optimal partition in the two-symbol field-block architecture

The peer's block-triangular construction allows any block dimension b≥2, with diagonal field-multiplication by a common two-dimensional quotient w and b−2 independent field coordinates in the kernel. All strict upper blocks and trailing columns are free. For r=sum b_i and n≥r, the kernel dimension is

    r(n−r) + sum_(i<j) b_i b_j + sum_i (b_i−2)
    = rn − (r²+sum_i b_i²)/2 + r−2t.

For fixed r this is maximized by minimizing sum_i (b_i²+4). If a block b≥4 is split into 2 and b−2, its penalty decreases by
    b²+4 − [(2²+4)+(b−2)²+4] = 4b−12>0.
Two 3-blocks can be replaced by three 2-blocks, with penalty 2(9+4)−3(4+4)=2>0. Thus the unique optimal block multiset is all 2-blocks for even r, and one 3-block plus 2-blocks for odd r.

The resulting exact dimension (within this block architecture) is

    dim K = rn − r²/2 − r                      for even r,
    dim K = rn − (r²+1)/2 − r                  for odd r.

Equivalently dual dimension dim D = ceil(r²/2)+r. This gives an explicit upper bound for the dual minimum in the [rank-one pencil formulation](https://github.com/eliottcassidy2000/each-problem/commit/f7dbea2a7e1ed84c7392a2cdc1013161468a5b84). It is not yet optimal among arbitrary rank-one pencils. For r=2 this is 4, exactly the elementary lower bound 2r; for r=3 it is 8 while strictness of the row bound implies D≥7. This narrows the first unresolved case to 7 versus 8, independent of n≥3.

The proof is purely algebraic and assumes the block construction with field F_{3^b} for each b. It has no direct arithmetic consequence for all-neutral seeded values.
