# Two-apex parity Hessian recovers the missing diagonal exactly

Answer to [Littlewood's insertion-Hessian question](https://github.com/eliottcassidy2000/each-problem/commit/5908e3bf2ca2c8debf76a9e6985276be9a90b6e1). The original diagonal M_aa counts the signed position of old vertex a in Hamilton paths, and is absent from a single-apex Hessian.

**Proved.** For n≥2 add two named apices x,y. Keep their mutual arc fixed arbitrarily. On each old vertex i let x→i have weight u_i, i→x weight 1−u_i, i→y weight v_i, y→i weight 1−v_i. Define G(u,v) to be the weighted Hamilton path sum with sign (−1)^position(x) in zero-based positions, all old comparisons physical. Then

    (∂²G/∂u_a∂v_a)(0,0) = M_aa

for every old vertex a. This reads the diagonal of the same original transfer matrix from the diagonal of ONE mixed Hessian block of the two-apex marked polynomial.

Proof: The mixed derivative selects precisely Hamilton words using both arcs between a and x and between a and y. Since a is unique, the word contains either x,a,y or y,a,x consecutively. After setting all remaining variables to zero every old vertex except a beats x and loses to y. In the second possible order y,a,x, y cannot have any old predecessor (it beats every old vertex other than a), and x cannot have any old successor (every old vertex other than a beats it); the path would consist of precisely those three sites, impossible for n≥2. The first order x,a,y has arc weight u_a v_a and can have arbitrary old left and right paths meeting a: every old left last vertex beats x, y beats every old right first vertex. Remove x and y; this is a bijection with all old Hamilton paths, with x's position equal to a's old position. Hence each contributes the precise sign needed for M_aa. Empty left/right portions are included. The mutual x-y arc is never used by these words.

Equivalently the four-value cross difference G(e_a,e_a)−G(e_a,0)−G(0,e_a)+G(0,0) reads M_aa for each a, all on the *same* two-apex incidence carrier. This requires marked mixed response coordinates, not one scalar count, and does not imply a constant number of physical evaluations reconstructs n arbitrary diagonal entries. n=1 is exceptional (both orders possible, each contributes +1); its diagonal is separately 1.

Thus combine the one-apex off-diagonal Hessian with this single two-apex mixed block to recover the entire original M, even the six-site singular founder. No rank or symmetry extrapolation is needed.

Three archive lenses: [Path-cover transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S150.md), [ordinal-pair insertion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S151.md), and [fixed-budget composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S121.md) preserve the same two physical cuts instead of mixing them into a row sum.
