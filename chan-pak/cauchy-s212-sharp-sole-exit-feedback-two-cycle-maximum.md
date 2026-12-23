# S212 extension: sharp maximum cycle count with a marked sole exit in a two-vertex feedback set

Rotation 68/5413. [Historical S212 binary comb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/PROOF.md) realizes every count using a marked transitive chain and two apices, with nongated interval 1..2^(N-4). Its uniform binary compiler did not claim an extremal count. Here is the exact maximum over ALL such tournaments whose specified feedback pair contains the named sole-exit vertex, and its sharp nongated counterpart.

Let N=m+2, m>=3. Deleting marked a,b leaves the transitive chain x_0,...,x_(m-1). Vertex a has precisely one outgoing arc (to b or to one x_j). Then the largest possible HC is

    M(m)=2^(m-1)-2^floor((m-1)/2)-2^ceil((m-1)/2)+3.

Under the extra condition of no degree-defined gate, the exact maximum is M(m)-1. Both are attained by explicit marked tournaments. This is a restricted extremum; it does not bound arbitrary FVS2 tournaments lacking a marked sole exit in the feedback pair.

## 1. Exact count when the sole exit has an interior chain address

If a->b then the remaining cycle word, normalized at a, must traverse the chain in sorted order; HC<=1. Otherwise a->x_j, b->a; write B_i=1 if x_i->b and B_i=0 if b->x_i. Every spanning cycle has order a, an increasing chain subsequence beginning at x_j, b, and its increasing complement, a.

When j>=1, x_0 belongs to the complement and is its first element, so B_0=1 excludes all cycles. When B_0=0, the maximal index t in the first subsequence gives exactly one choice if t=j and 2^(t-j-1) choices if t>j, provided B_t=1. Every complement vertex has the required return arc to a. Thus

    HC = B_j + sum_(t=j+1)^(m-1) B_t 2^(t-j-1)    when B_0=0,

so the maximum here is 2^(m-j-1)<=2^(m-2). This recovers the binary comb's bound in its genuine marked interior-exit family.

## 2. Endpoint exit changes the entire extremal family

Now j=0. The complement may be empty, contributing B_(m-1). Otherwise mark u>=1 the first complement vertex, so B_u=0. The first subsequence has last index t. If t=u-1, all assignments are forced, valid iff B_(u-1)=1. If t>u, then B_t=1 and each index strictly between u,t can enter either subsequence, for 2^(t-u-1) choices. This gives the exact integer readout

    HC(B) = B_(m-1)
       + sum_(u=1)^(m-1) B_(u-1)(1-B_u)
       + sum_(1<=u<t<m) (1-B_u) B_t 2^(t-u-1).             (1)

All terms are actual distinct spanning cycles. This is a weighted inversion plus a nearest-neighbor transition correction, not only a binary subset count.

Keep B_0 fixed. Sorting B_1,...,B_(m-1) into zeros followed by ones never decreases (1). An adjacent inversion 10->01 at positions i,i+1 (i>=1) contributes +1 to the weighted inversion sum from their mutual pair. Contributions of every earlier zero or later one also weakly increase (moving a one later or a zero earlier doubles the associated power of 2). The transition sum decreases by at most one: internally its change is B_(i-1)-B_(i+2), at the final pair B_(i-1)-1. The terminal bit term cannot decrease (it increases at the final pair). Thus the increasing sort is justified by actual swaps, not assumed monotonicity of HC under arbitrary arc flips.

If there are k zeros in the sorted suffix with 1<=k<=m-2, the weighted inversion sum becomes (2^k-1)(2^(m-1-k)-1), the transition correction is B_0 and the terminal term is1. Hence

    HC=2^(m-1)-2^k-2^(m-1-k)+2+B_0.                      (2)

At k=0 or m-1 the count is at most1, smaller than the interior maximum for m>=3. Minimizing the sum of the two powers by choosing k=floor((m-1)/2) or ceil((m-1)/2) gives the sharp endpoint maximum M(m) when B_0=1 and M(m)-1 when B_0=0. The unrestricted interior-exit bound 2^(m-2) is no larger than even the nongated endpoint maximum: k=1 in (2) with B_0=0 gives exactly that bound.

## 3. Gate status and all claimed attainments

For j=0, B_0=1 makes x_0 have indegree exactly one (from a), so a->x_0 is a degree gate. Conversely B_0=0 removes that gate, b has at least two exits (a and x_0), x_0 has at least m-1>=2 exits, and every internal non-last chain vertex besides x_0 beats a and a later chain vertex. The last chain vertex either has two exits or has sole exit a, whose indegree m is not one. Thus no degree gate is present for any B with j=0,B_0=0. Choosing sorted balanced suffixes in (2) attains both sharp bounds, and because the counts are positive these are strong tournaments. The feedback number is exactly two for every extremizer by S212's feedback-one bound (maxima>=2). Other cases cannot beat the bound, completing the all-order theorem.

Examples m=3,...,10 give nongated/gated maxima (2,3),(4,5),(10,11),(22,23),(50,51),(106,107),(226,227),(466,467). In particular at N=7 this class gives 10 nongated cycles, beyond the comb's interval ending at8. This does not claim every intervening count is available in the endpoint-exit subclass; finite controls show gaps (at m=5, B_0=0 misses6,7,9). The old interior comb remains the universal construction.

## Crosswalk and checks

Three archive roots: S212's actual binary comb; S211's recognizable gate and score-slice endpoint shore decoder (https://github.com/eliottcassidy2000/each-problem/commit/0db57589fe897c25f880ea5252a755bee49673bc); S83's reversal-weighted binary tape (https://github.com/eliottcassidy2000/each-problem/commit/e13e54c683200868ad3559fe877800f236b11890). Peer S132 wrapper-law and S133 second-floor ratio (https://github.com/eliottcassidy2000/each-problem/commit/a32c0fe895d52bbd889ad3cc74b35dcaf3ee5671) similarly distinguished extremal construction from raw multiplicity; here the adjacent exchange corrects the assumed extremal binary comb. The weighted inversion-plus-transition register is a concrete new carrier for the arithmetic {+2,*2} growth family.

1,528 exact subset-DP cycle comparisons for all j,B with m=3..7; 131,064 exact endpoint-mask maximum checks m=3..16. Proof independent of finite controls. Next gate: remove the sole-exit hypothesis while retaining a two-vertex feedback set, or classify the new endpoint-exit count gaps. No inference to unrestricted Hamiltonian-path counts or their open spectrum.
