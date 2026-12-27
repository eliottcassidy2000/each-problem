# Lane tensors cannot alone eliminate rotating carry bottlenecks; injectivity improves the actual seam budget

The [mean named carry profile](https://github.com/eliottcassidy2000/each-problem/commit/fe833967ce8f1751ebe7752e93e60e92592c0b90) and [pooled seam matching theorem](https://github.com/eliottcassidy2000/each-problem/commit/993a38c1b287edea7a5e3c369254814923681e97) give a linear total matching using many seams. The additional three-lane tensor retains more physical marks. Here are a stronger actual bound using injectivity, and a precise obstruction to deducing single-seam concentration from lane counts alone.

## 1. The actual injective fold removes the factor q from max degree

In the cleaned single-lift set B_M the residues mod the odd modulus M are all distinct. For any two distinct physical vertices x,y there are at most three possible cyclic AP events containing both: center is x, center is y, or both are endpoints (center is (x+y)/2 mod M). In each case the third residue is uniquely determined; injectivity gives at most one physical lift of it. This holds even if one three-residue set admits multiple midpoint events, because each role is counted separately.

Consequently with R parent points the maximum event-degree at a vertex is at most 3(R-1)/2, or the weaker 3R without double-counting. In particular it is O(R), **not O(qR)**. This sharper bound is valid precisely after the minimum collision cleanup; it would be false in general for multiple actual lifts of the same residue.

The pooled selection lemma in the linked proof is applicable with mean edge count ebar asymptotic to (2q-1)R³/(4N), mean max degree D=O(qR²/N), and the improved individual U=O(R). Thus at most s distinct seams now suffice for a matching of size
```
Omega(R min(1,s q d)),   d=R/N,
```
on the same physical vertex parent. In particular only O(1/(q d)) seams suffice for a linear matching in the regime where q grows slowly and the good-shell assumptions continue to hold. This improves the previous O(1/d) bound by q (for fixed q it is just a constant factor). The mean degree upper bound is uniform in parent vertices by the clipped progression argument; the injective degree improvement does not require new discrepancy estimates. Nothing here gives the matching on one specified seam.

## 2. Exact lane-level rotating bottleneck survives any rational tensor

Take any prescribed nonnegative rational array T_{i,j,l,k}, with lanes i,j,l in {0,...,q-1} and a finite carry-label set k. It can in particular be the mean lane tensor for actual carry events, with weights proportional to the clipped triangle factors for the named nonzero carries. Scale to integer entries. We build an abstract family of 3-partite linear hypergraphs with:
- the exact same lane-and-carry histogram on **every** seam;
- constant averaged degree within each lane and role (or each lane alone after role symmetrization);
- pair codegree at most one per seam;
- a rotating physical vertex cover forcing a small matching in every few seams.

This is not an integer AP-free set construction. Its purpose is to decide what the lane tensor alone logically implies.

Base graph: for each of three role shores and each lane choose L named vertices, with L an odd prime larger than twice the sum of integer tensor entries. For each one unit of T_{i,j,l,k}, assign a distinct index a, and include the matching
```
{ (A_i(x), B_j(x+a), C_l(x+2a)) : x in Z/L },
```
labeling its edges by k. For a given pair of roles, if two edges share their lane pair, their cyclic shifts are a, 2a, or a respectively. These are distinct for distinct a since L is odd prime. Thus every pair codegree is at most one across the full base graph. Every vertex in a fixed lane-role belongs to exactly as many base edges as the corresponding tensor marginal; the edge histogram is exactly L times T.

Blow up every base vertex into n copies indexed by Z/n, and replace a base edge by the Latin triples on its three fibers (x,y,x+y). Pair-linearity survives. Choose b dividing n. For each role and each group index g, make a seam containing all Latin triples whose vertex in the chosen role lies in the gth interval group of size b inside its own base-vertex fiber. Every base edge contributes **exactly bn triples in each seam**, regardless of the selected role or group. Therefore every seam has exactly the same lane/carry tensor Lbn T. The mean degree of any fiber vertex equals b times its base degree: in its selected-role seam it has degree n once, zero in the other n/b-1 groups, and in both other roles it has degree b in every group. If roles are to be averaged out, include the three cyclic permutations of the parent role-shores; then each lane has mean degree independent of the original physical shore. The label of the midpoint is retained in each seam.

Yet every seam is covered by the selected b vertices in each of qL base fibers of one role: cover size qLb. For any choice of s seams the union is covered by at most s qLb physical vertices. With parent size R=3qLn and d=b/n,
```
maximum matching in union of s seams <= s d R/3.
```
In particular the exact per-seam lane tensor and named role-average degrees, even with pair-linearity, do not rule out the rotating bottleneck construction. A fortiori an averaged tensor alone cannot do so. This is a synthetic information obstruction, not a claim that the tensor is realizable by actual AP-free near-extremizers.

The actual injective q-shore calculation differs in that its physical triple relations arise from specific integers and moduli; the synthetic construction does not preserve those simultaneous equations or the parent discrepancy/energy law. Any proof of single-seam linear matching must exploit additional joint arithmetic, such as a second moment of the true named degree or mixed progression correlations. The lane tensor is valuable for controlling role marginals but does not by itself prevent high degrees from rotating *within* a lane.
