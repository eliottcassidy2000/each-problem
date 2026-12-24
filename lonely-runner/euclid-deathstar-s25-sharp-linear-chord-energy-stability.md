# Death-star S25: sharp linear parallel-chord extremum and defect stability

Source [S25, THM-906 and parallel-chord law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2324-from-death-star-2026-07-16-death-star-2026-07-16-s25-thm.md). Pass153 final-index3864. The archive compares AP13's 125 disjoint equal-sum pair quadruples to nearby cores. We give an exact extremal theorem for every finite ordered set and a quantitative local rigidity bound.

Let x_1<...<x_n be real numbers (integers are a special case). Let Q be the count of unordered pairs of disjoint unordered pairs with equal sums. Each equality on four sorted indices i<j<k<l must be x_i+x_l=x_j+x_k; the other two pairings have strictly different sums. Fix outer indices i,l. On the l−i−1 inner points the complement t -> x_i+x_l−t is an involution, so at most floor((l−i−1)/2) disjoint complementary pairs exist. APs attain that cap for every endpoint pair. Therefore
    Q <= Q_n^* = sum_{d=1}^{n−1}(n−d) floor((d−1)/2).
For n=2m this is m(m−1)(4m−5)/6; for n=2m+1 it is m(m−1)(4m+1)/6. This is AP13=125 and exactly the archive's quarter-square sums.

The extremizer is unique up to translation and positive dilation for n>=5. If every endpoint cap is saturated, each span of three gaps forces g_i=g_{i+2}, with g_i=x_{i+1}−x_i. This leaves possibly alternating gaps A,B. On any four-gap span, inner offsets are A,A+B,2A+B, target 2A+2B. The only possible complementary pair is first plus third, forcing A=B. Thus all gaps equal. At n=4 equality merely requires equal outer gaps and the middle gap arbitrary. No uniqueness claim for smaller n.

## Defect stability
Write D=Q_n^*−Q>=0. It is the sum of nonnegative **integer** endpoint deficits. Every five consecutive vertices which are not an AP have at least one defective endpoint pair among (i,i+3),(i+1,i+4),(i,i+4), by the same two-step proof. Each span-three defect witnesses at most two such windows; each span-four defect at most one. Hence at most 2D five-windows fail. Among the n−4 five-windows there are at least max(0,n−4−2D) good; they split into at most 2D+1 contiguous good runs. When n−4>2D, there exists a contiguous AP segment of length at least
    4 + ceil((n−4−2D)/(2D+1)).
Overlapping five-term AP windows agree on their shared gaps, so the run is one AP. Also every gap transition belongs to some five-window (n>=5); a bad window contains at most three transitions, so there are at most 6D gap changes. This bound is not claimed sharp. Both statements are entirely independent of the numerical sizes of the x_i. In particular D=0 recovers the unique AP.

This gives a precise integer-defect fence for the S25 near-AP ladder, not an upper bound on the signed Bernoulli-B4 kernel: equal-sum counts forget coefficient sign and corner phase. The exact source c_B(k) formula is retained as a separate observer.

## Replay
The proof is by endpoints and does not require computation. At n=13 the formula gives125; at n=12 it gives 95 (the latter coincidence with the source deep-well count is not a family identity). Distinct sorted sets are handled directly with no modular wrap. 

Cross archive roots: THM-906 quartic corner law, HYP-7063 residue-6 kernel, THM-730 AP extremality and Guy/Zarankiewicz quarter-square atoms. Peer S5981's exact dyadic plus real exclusion also combines two independent constraints: the local three-gap equalities leave an alternating family, while the length-five constraint eliminates it. This is a structural analogy, not a power-sum inference.
