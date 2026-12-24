# No-universal even graphs: a subexponential top-band construction

Transfer Opus S89, [HYP-9610(A)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9610-even-graph-domination-no-universal-and-dictionary.md), whose full containment is finite-exact through n=13. This proves an unbounded band of admissible deficits by an explicit sparse complement, reaching width exp(O(sqrt n)) rather than only a linear top band. The full no-universal spectrum remains open.

For H with no isolated vertices write e(H)=D(H)-1-|H|, the number of subsets of size>=2 inside an open neighborhood. For C4-free H the source's Brown–Nowakowski formula gives e=sum(2^deg-1-deg). Excess is additive over disjoint components. By the source's parity facts, comp H is even iff H is co-even (edge-sign character equals vertex-sign character). A disjoint union of co-even components remains co-even if no odd-order component is repeated up to isomorphism: a swap of equal-size components s preserves every internal edge direction when labeled compatibly, and has vertex sign (-1)^s. All our even components can therefore be repeated. K2 is co-even and has e=0, so it pads order by two without changing excess or introducing isolated vertices.

## 1. A co-even coin bank

For each d>=3 take the spider S_d with one leg of length 1 and d-1 legs of length 2, i.e. degree-d hub, total order 2d. The hub is unique; any automorphism permutes the equal length-two legs. Relative to the reference orientation away from the hub, all edge directions are preserved, and each transposition of legs swaps two pairs of vertices, hence is an even permutation. Thus S_d is co-even. Its C4-free excess is
    (2^d-1-d)+(d-1)=2^d-2.
The other even-order coin is P6, co-even because reversing its path has edge and vertex sign both -1; e(P6)=4. The odd-order coin is K3, co-even because it is complete; e(K3)=3. All these graphs have no isolated vertices.

## 2. Greedy excess representation

For even target e>=4 divide by 2 to obtain integer m>=2. Available coins are 2 (P6) and q_d=2^(d-1)-1 (S_d), d>=3. Greedily take largest q_d<=remainder until remainder <3, and when it is 2 use P6. No denomination occurs more than twice at this stage, since q_(d+1)=2q_d+1. If remainder=1, at least one q_d was taken: replace one previously taken q_d plus the leftover 1 by:
- two 2-coins if d=3, since q_3+1=4;
- two q_(d-1) plus one 2-coin if d>=4, since q_d+1=2q_(d-1)+2.
Thus every admissible even e is reached. If e=0 use a matching. For an odd target e>=3 except 5, use one K3 and the above construction for e-3 (zero or even >=4). This avoids repeated odd components.

Let D=floor(log_2(e+2)). The greedy spider order is at most 4 sum_{d=3}^D d, plus one P6 and the final replacement's overhead at most 2D+2 (or two P6 for the smallest coin), plus at most 3 for K3. A conservative universal bound for the resulting graph's order is 2(D+2)^2+10, even at the small bases e=3,4. Its order is congruent to e modulo 2. Pad by K2's to any n of this parity above the bound.

Consequently for n>=5 and every e>=0 with e≡n mod2, excluding e in {1,2,5}, whenever
    n >= 2(floor(log_2(e+2))+2)^2+10
(and e=0 uses any even n), there is a co-even H of order n without isolated vertices and with excess e. Its complement is an even graph without universal vertices and has
    d=2^n-n-1-e.
In particular all admissible deficits e up through 2^(sqrt((n-10)/2)-2)-2 occur. This includes every fixed admissible offset at all sufficiently large correct-parity orders, and realizes a band of width 2^Omega(sqrt n). No implication about deficits proportional to 2^n is asserted. This is an explicit progression from sparse trees and triangle symmetry, not further finite census.

## Archive connections
- [Sharp even-graph proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5040-sharp-even-graph-chan-pak.md), complement deficit and multi-join signs.
- [Mersenne multiplicative inheritance](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5), here Mersenne coins have a literal degree-hub source.
- [Binary/ternary digit seam](https://github.com/eliottcassidy2000/math/commit/2f558a21b9534c69772b239ab3033d97995bf6be), exact repair of one unrepresentable remainder.
- [Shannon's physical guard interval theorem](https://github.com/eliottcassidy2000/each-problem/commit/3602356fa5dcf0bdc5d428fb9d92c7e05b1e2d7d) similarly converts sparse banks into full intervals only after a physical capacity certificate. Here cost is number of vertices and sign preservation, not just a numerical coin identity.
