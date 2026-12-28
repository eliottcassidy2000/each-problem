# Global Hamilton-spine flip: exact triangle difference is an endpoint read

Transfer S25h (kind-pasteur, 2026-03-06), [archive](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d). The source verified bipartiteness of the GS skeleton at odd order and left the nonconsecutive-triple cancellation proof open. We prove a stronger all-order integer identity, with no GS constraint initially.

Take any tournament T with a fixed directed Hamilton spine 0→1→...→n−1. Let T' keep these n−1 edges and reverse every other arc. Let x_ij for i<j be 1 if i→j is reversed relative to the transitive order, 0 otherwise; x_(i,i+1)=0. Then

**c3(T)−c3(T') = n − d_T^+(0) − d_T^−(n−1).**

Proof by literal triangle types. For a triple i<j<k, with flip coordinates a=x_ij,b=x_jk,c=x_ik, its directed-cycle indicator is c(1−a)(1−b)+(1−c)ab. If neither gap is 1 all three bits flip, leaving the indicator unchanged. If both gaps are 1, the difference is 2x_(i,i+2)−1. If just the first gap is 1, difference is x_ik−x_(i+1,k); if only the second is 1, difference is x_ik−x_(i,k−1). These last two sums telescope:

sum_(k=3)^(n−1) sum_(i=0)^(k−3) (x_ik−x_(i+1,k)) = sum_(k=3)^(n−1)(x_(0,k)−x_(k−2,k)),
sum_(i=0)^(n−4) sum_(k=i+3)^(n−1) (x_ik−x_(i,k−1)) = sum_(i=0)^(n−4)(x_(i,n−1)−x_(i,i+2)).

Adding the consecutive triples cancels every interior gap-two term and leaves
c3(T)−c3(T')=−(n−2)+Σ_(k=2)^(n−1)x_(0,k)+Σ_(i=0)^(n−3)x_(i,n−1).
The two sums are respectively n−1−d^+(0) and n−1−d^−(n−1), proving the endpoint formula (n=3 also follows immediately).

**GS corollary.** In the grid-symmetric sector x_ij=x_(n−1−j,n−1−i), reversal of the spine is a reversing involution and the two endpoint degrees are equal. Thus the exact difference is 2B−(n−2) where B is the first-row sum, a sum of n−2 independent free GS bits (each reflected partner lies in the last column, and the corner is fixed). This proves the archived binomial law but identifies its actual independent bank: boundary tiles, not the consecutive triples. At odd n the difference is odd and no two antipodal GS boards can be isomorphic, so the quotient skeleton is bipartite by directed triangle parity at all orders. At even n the parity is unchanged (no implication that every such skeleton contains an odd cycle). For unrestricted tilings the endpoint imbalance tells exactly when the parity argument fails.

**Conditional read distribution.** Fix the first row of a GS tiling; the triangle difference is then completely determined no matter how every remaining free bit is filled. Each of the 2^(n−2) boundary words has the same number of completions. This yields a literal optimal read: to distinguish all possible signed differences, only the boundary popcount is required, but in a named bit-query model every bit of that row can affect it.

No claim is made about Hamilton extrema or general Chan–Pak coverage.

Replay: 11098 exact boards (exhaustive at n≤5, then sampled), all pass.
