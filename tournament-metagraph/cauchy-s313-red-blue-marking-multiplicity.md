# S313: exact red-blue physical marking multiplicity and a ternary-digit factorial law

Sources [S313 physical marks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PHYSICAL_MARKS.md), [weighted prefix selection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PREFIX_SELECTION.md). In a monochromatic rigid-leaf C3 tower of height d, the archive realizes the pointwise stabilizer of any fixed support S of touched leaves by two distinct physical exterior probes colored red or blue. We count exactly how many choices realize that group, and find the sharp worst-support success probability for every mark budget.

Let Γ be the full recursive rotation group. Write b(S)=log_3(|Γ_{setwise S}|/|Γ_{pointwise S}|); this is the number of occupied internal nodes at which all three child support classes coincide. The quotient acts faithfully on S; this will be the exact symmetry penalty. Let R(S) be the number of labelled red/blue color assignments on S having no rotations at any occupied node, precisely the good two-probe implementations of the pointwise stabilizer. Let K(S) be their number of orbits under the setwise support stabilizer. Since every good coloring has stabilizer exactly the pointwise subgroup, every good color orbit has size 3^b(S), hence R(S)=3^b(S)K(S).

## Exact recursion on every actual support
An empty support has b=0,R=K=1. A marked terminal leaf has b=0,R=K=2. At an internal node with child supports S_0,S_1,S_2:
- if their support classes are not all equal, the root is already blocked, so b is the sum of child b's, and R and K are the respective products;
- if all three are empty, use the empty rule;
- if all three support classes are isomorphic and nonempty, denote their common parameters b,R,K. Then
  b_parent=3b+1,
  R_parent=R³−R·3^(2b),
  K_parent=(K³−K)/3.
The forbidden root triples are exactly the choices with all three colored classes equal. There are K such classes, each with 3^b named colorings, so K·3^(3b)=R·3^(2b) forbidden triples. (An isomorphism of supports transports their named assignments canonically up to the setwise stabilizer.) No other restriction is needed because child colorings already attain the intended stabilizers. In particular K≥2 at every nonempty support, inductively, so there is always at least one valid implementation.

For a uniform random red/blue choice on the fixed support, the exact success probability is the product over the b occupied symmetric nodes of (1−K_child^(−2)). Every factor is at least 3/4.

## Sharp worst-support law, every budget
For |S|=k, b(S)≤v3(k!) because the faithful quotient Γ_setwise/Γ_pointwise is a 3-subgroup of the permutation group on the k marked leaves. Legendre's exact digit identity gives v3(k!)=(k−s_3(k))/2, where s_3 is the sum of ternary digits. Therefore
  R(S) ≥ 2^k (3/4)^b(S) ≥ 2^(s_3(k)) 3^((k−s_3(k))/2).
This is sharp for EVERY 0≤k≤3^d. Take the first k leaves in lexicographic order. The full occupied maximal subtrees decompose according to the base-three digit expansion of k; each digit a_j contributes a_j disjoint full subtrees of height j. Every symmetric occupied node is inside one of these full pieces (at a partial prefix boundary a tuple of three child supports cannot be constant). Its child good-color class count is two, by K→(K³−K)/3 on full subtrees. Thus each corresponding factor is exactly3/4, and the exponent b=Σ a_j(3^j−1)/2=(k−s_3(k))/2. Equality follows.

Consequently the exact minimum number of valid physical red/blue choices for a given mark count is
  **R_min(k)=2^(s_3(k))·3^v3(k!)**,
and the worst-support success probability is exactly (3/4)^v3(k!), independent of tower depth once the capacity admits k. This is a precise link between the ternary-prefix geography of marked tournament leaves and the factorial valuation, not merely equal numeric counts. For k=3^t, R_min=2·3^((k−1)/2); for k=1,2 all two-color choices work; as k grows, the ternary digit sum is the irregular factor.

## Count of optimal pointwise marking locations
There is a separate explicit multiplicity for the greedy-dispersed positions that minimize the pointwise stabilizer. For 1≤k≤3^d take t=min(floor(log_3 k),d−1). All 3^t depth-t nodes must be occupied, and exactly k depth-(t+1) nodes are occupied, each holding one marked leaf. The count of such named supports is
 [z^k] (3z+3z²+z³)^(3^t) · (3^(d−t−1))^k.
The coefficient chooses nonempty sets of children in each occupied node, and the final factor chooses a leaf per chosen child. At all other levels the occupancy is then automatically optimal. This counts support placements, while the red/blue recursion counts implementations of a fixed placement; they are different observables.

## Checks and archive bridges
Exact direct color replay on every one of the 512 supports at height2, all 19,683 total three-symbol presentations (empty/red/blue), matched the support recursion. The minimum R by k=0,...,9 is ["1","2","4","6","12","24","36","72","144","162"]. Lexicographic prefix equality checked for every k at depths1,...,5: [[1,4],[2,10],[3,28],[4,82],[5,244]]. The proof does not depend on these bounds.

S311 two sampling measures and recursive rotation atlas, S303 physical ordinary run rigidity, S297 named prime-power observation supply archive-cycle roots. The marked ternary digit sum is the natural counterpart of the archive's Zeckendorf constrained prefix weights. Shannon's signed C3 constraints and Hardy's factorial orbit ladder show the same requirement: preserve actual stabilizer action, not only a total color count.

The physical probe theorem applies here exactly as in S313, and each counted good color assignment is a literal exterior implementation. No claim that all these marked extensions have the same H, or that a chosen numeric Hamilton target is attained.
