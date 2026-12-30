# Strong one-apex tournaments: exact Hamilton extremizers and a Ferrers order

Source [S615, HYP-2183](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68992-L68997), partition-function and strong-component H-monoid. We focus on a concrete family of strong indecomposables: a transitive chain v_1→...→v_m with one extra vertex x, and m≥2. Define word w_i=0 when x→v_i, w_i=1 when v_i→x. It is strong iff w_1=0,w_m=1 (necessity: otherwise first or last chain vertex is source or sink; sufficiency: the cycle x→v_1→...→v_m→x spans the vertices).

The Hamilton-path count of a strong word is exactly
[
H(w)=2+\#\{i:w_i=1,w_{i+1}=0\}
+\sum_{i<j,\ w_i=0,w_j=1}2^{j-i-1}.
]
Proof: split a path at x. Its vertices before and after x must occur in chain order. Two endpoint cases (x first or last) give2. Otherwise let i be the least index after x, j the greatest before x. If i>j, then i=j+1 and the unique prefix/suffix path requires w_j=1,w_i=0. If i<j, indices<i are forced before and >j forced after; all j−i−1 intermediate indices are independently assigned to either side, and w_j=1,w_i=0. This gives the sum. The two cases exhaust and are disjoint.

## Exact local Ferrers move

Inside the word (neither endpoint), change adjacent 01 to10. Let
[
L=\sum_{i<j,w_i=0}2^{j-i-1},\qquad
R=\sum_{k>j+1,w_k=1}2^{k-j-2}.
]
The weighted sum decreases by L+R+1: the moving 1 halves every older zero contribution, the moving 0 halves every later one contribution, and the adjacent pair disappears. The 10-count changes by 1−1[w_{j−1}=1]−1[w_{j+2}=0], between −1 and1. As both endpoints guarantee L,R≥1, the total H strictly decreases, by at least2. The reverse move strictly increases it. Thus each fixed interior binary composition has a **strict Ferrers/Young order** under adjacent boxes; a common H-fiber is an antichain in that order, not a free linear statistic. Its minimum is attained uniquely at all interior ones followed by all interior zeros, maximum uniquely at all zeros then all ones, because all other words admit a strict improving adjacent swap. This gives constructive signed-box monotonicity.

Write r=#interior ones, s=#interior zeros (r+s=m−2). Exact fixed-composition minimum:
* if r,s≥1, word 0 1^r 0^s 1 gives H=2^(m−2)+2^r+2^s+1;
* if either r or s is zero, H=2^(m−1)+1.

To see first expression: initial zero to final one contributes2^(m−2); to interior ones gives2^r−1; later zeros to final one gives2^s−1; exactly one 10; and the2 endpoint cases. The homogeneous-interior case has no 10 transition, giving the second expression.

Write u=#zeros, v=#ones, u+v=m (both positive). For the maximum word 0^u1^v the weighted sum factors (2^u−1)(2^v−1), and there is no 10. So H_max=2^m−2^u−2^v+3.

## Global extremizers inside this family

For m≥5, minimizing r,s balances them as closely as possible (strict convexity of 2^r); this beats the edge-compositions because 2^r+2^s<2^{r+s} for r,s≥1 with one at least2. Thus min=2^(m−2)+2^floor((m−2)/2)+2^ceil((m−2)/2)+1. For m=4 the balanced and edge compositions all tie at9; m2,3 minima3,5. All global maximizers balance u,v, giving max=2^m−2^floor(m/2)−2^ceil(m/2)+3. The two balanced orientations in the odd-length case are converses; every asserted extremizer is an actual tournament.

In particular **at m=2t+2 (t≥1), minimum=(2^t+1)^2**, exact square of the one-backward-arc Hamilton count, while maximum at m=2u is (2^u−1)^2+2. If t=2^j this minimum is the square of Fermat number F_j, independently of primality. This is a literal square/Ferrers/strong-tournament bridge; it does not settle Fermat primality.

These extrema and the word formula show H=7 and21 cannot arise in the strong one-apex family (m2,3 values3,5; m4 values9,11; m5 values15,17,19,23; m≥6 minimum≥25). The complete m7 word scan realizes H=63 in exactly 0011001 and0110011, a converse-reversal pair. This complements the prior general H63 fiber result but does not imply H21 impossible in all strong tournaments or prove Chan–Pak. In particular non-apex strong tournaments must be allowed for other H values.

The archive's partition function analogy gives H multiplicative over actual ordered SCC joins, but not a disjunctive Go-game functor. This theorem is a constructive monotonicity in a strong component family and respects the user’s Ferrers diagram, square-sum and Fermat directions.