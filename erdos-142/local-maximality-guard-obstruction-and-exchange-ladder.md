# Local maximality alone does not control sum splitting; exact blocker exchange ladder

Follow-up to [opposite literal-sum popularity under identical occupancies](https://github.com/eliottcassidy2000/each-problem/commit/b52538c88b23ae478986fabdab6c23d3ba230bd4) and [majority-sum compression](https://github.com/eliottcassidy2000/each-problem/commit/c1dcb75e7bfef3fac3edfe050dff375d84eff996). The needed near-extremal statement cannot follow simply from local cardinality maximality with fixed outside points. A sharper quantitative exchange condition is available.

## 1. Any prescribed AP-free bin can be made exactly locally maximal

Let I=[0,W-1] and let A0 be ANY AP-free subset. For each forbidden x in I\A0 introduce two exterior points y, z=2y-x, choosing y=4M+1 where M is greater than or equal to W and the largest point previously used. Both y,z exceed M. No AP using exactly one new point and two old ones is possible because any such point is at most 2M. If an AP uses both new points and an old point, its third value must be x, (y+z)/2 or 2z-y; only x is in the old range, and it is excluded from the carrier. Hence inductively the augmented set B union A0 is AP-free, with B outside I.

Every forbidden x creates the intended AP (x,y,z). Thus with B held fixed the unique largest compatible replacement inside I is A0 itself. This forces exact local maximality even for a one-point set; large global cardinality optimality does not follow. Apply it independently to the two opposite-popularity lifts: each can be made locally maximal in its whole contiguous carrier, with exactly its original internal measured occupancies and popularity graph. Their external guard sets can differ.

A stronger common-exterior variant is possible for a union of disjoint windows. For the coarse AP-free C in the preceding construction let Q=16W, choose u_a in [0,W) as before, and replace the second low digit by v'_a=2W+v_a in [2W,3W). This translation does not change the literal sum multiplicities of the second lift. For each coarse label a the active window is [Qa,Qa+3W-1]; place the fixed exterior anchor Qa+2v'_a-u_a in [Qa+3W+1,Qa+6W-2]. The only within-cell triple in the possible carrier is u_a,v'_a,2v'_a-u_a; either choice plus the anchor is safe, but not both. All cross-cell APs are impossible by the coarse AP-free condition and Q>2 times the largest digit. Now add the same far guard pairs described above for every undesired point in the union of active windows, keeping the entire two-choice carrier and all anchors in the old range while choosing each new pair. The only APs involving the two-choice carrier remain the intended within-cell triples. Each choice board with the common exterior is AP-free. Within the union of windows every compatible replacement contains at most one point per cell, so both boards are exact cardinality maximizers with the same exterior, even under simultaneous replacements of all those windows. The original affine/random tests remain matched to the same errors after the fixed second-digit shift (a uniform interval of digits still has its residue probability within 1/W of 1/q). This statement concerns the union of active windows; exterior anchors can lie in the gaps, so it does NOT assert the same-exterior obstruction for replacing a larger contiguous interval that includes those anchors. The constructions are deliberately globally sparse and do not refute a near-extremizer theorem.

## 2. A sharp geometric one-site local obstruction

For a true bin I=[0,W-1] with exterior B, put U={x in I : B union {x} is AP-free}. Suppose the current locally cardinality-maximal bin contains just one point. Every two distinct candidates u<v in U must conflict with an exterior point. The middle point of two internal candidates cannot lie outside, so a necessary condition is

v>2u or 2v-u>=W.

The graph on all W sites with this adjacency has an exact largest clique size: the minimum width needed for k vertices is

W_min(1)=1,
W_min(2r)=3*2^(r-1)-1 (r>=1),
W_min(2r+1)=2^(r+1)-1 (r>=1).

Proof: split any clique at the midpoint of the interval. On the left half only the first inequality can give an edge, so its sorted l points have successive minima 0,1,3,...,2^(l-1)-1. On the right half the reflected statement holds, so its smallest point is at most W-2^(r-1) for r right points. If both halves occur, the closest cross pair must be adjacent, requiring
W>=min(2^l+2^(r-1),2^r+2^(l-1))-1.
For fixed k=l+r, this is minimized at the balanced choices in the displayed formulas (the two even cases can tie). If one shore is empty, growth on that shore gives the weaker W>=2^k-1. The two geometric ladders {2^i-1:0<=i<l} and {W-2^j:0<=j<r}, choosing l=r for even k and l=r+1 for odd k, attain the threshold: each shore has doubling adjacency and every cross pair satisfies at least the same inequality as its closest pair.

Thus |U|<=k(W), the inverse of this width sequence. Every pair of exterior points can forbid at most ONE site inside the contiguous bin: if on opposite sides, only their midpoint can belong to I; if on the same side, at most their single extrapolation toward I can belong. Consequently the number of distinct unary-blocked sites must be at least W-k(W), which also requires binom(|B|,2)>=W-k(W). This is a necessary local maximality condition, not a sufficiency claim or a guarantee that the geometric clique is realized by any AP-free exterior. It shows precisely that the one-digit sparse lifting construction needs near-complete external unary blockage to survive local optimization.

For an ordinary bin with m points, let J be any internal integer subinterval of length L whose extrapolated interval [2 min J-max J, 2 max J-min J] is contained in I (the central third suffices). Every AP involving two sites in J therefore stays inside I. Any set U' of individually allowed sites in J has an AP-free subset of size at least r3(L)|U'|/(2L-1): translate a fixed extremal L-site AP-free set by the 2L-1 possible shifts meeting J, and average the intersections. Thus local maximality requires m >= r3(L)|U intersect J|/(2L-1).

## 3. The actual extremizer has a stronger exchange inequality

Let A be any AP-free set in the ambient interval, with deficit Delta=r3(N)-|A|, and let I,B,J,L,m be as above, B=A\I, m=|A intersect I|. Independently delete each exterior point b with probability p_b. For each x in J, define the unary blocker graph G_x on B: an edge is a pair of outside points which makes a three-term AP with x. Let Z_x(p_b) be the probability that after deletion there is no surviving edge of G_x. The exact necessary condition is

m+Delta+sum_(b in B) p_b >= [r3(L)/(2L-1)] sum_(x in J) Z_x(p_b).

Proof: remove all original interior points. For each realization of the external deletions, the freed individually allowed pool in J admits an AP-free replacement of the size given by the translate average. No AP can use two new sites and one exterior, by the shielded interval condition. The resulting larger board, if any, cannot exceed r3(N). Take expectations. The bound allows different deletion probabilities at different named exterior sites, or deterministic vertex deletions as the 0/1 case.

The blocker graph has a particularly small exact representation: write each nonzero b-x as ±2^k u, u positive odd, k>=0. Completing AP with x as midpoint means the opposite-sign point at the same distance; completing it with x as endpoint means a same-sign distance doubled. Therefore each odd u gives an induced two-rail ladder, with sign rungs and consecutive dyadic levels as horizontal edges. Distinct odd u do not interact. The graph is bipartite (color by level parity plus sign), even when B has arbitrary holes.

The release probability is an exact product of two-rail survival transfers. At each level choose a survivor mask among none, plus only, minus only, contained in the physical presence mask. Adjacent levels may not share a surviving sign. Weight by the independent probabilities of deletion or survival of each present site. Multiplying these three-state transfer matrices gives Z_x; the minimizing-cost version gives the minimum vertex cover tau_x, equal to the largest matching by bipartite matching-cover duality. For uniform p,

p^tau_x <= Z_x(p) <= (2p-p²)^tau_x.

The lower bound deletes a prescribed minimum cover; the upper bound follows from a maximum matching of disjoint blocking pairs, every pair of which must lose at least one endpoint. Thus a replacement/exchange test can use the physical blocking tariff rather than a bare count of occupied cells or scalar additive energy. If many sites can be liberated by the same cheap outside deletion bank, the exchange inequality prices them jointly (choose p_b=0 or 1). This is a concrete necessary condition for actual near-extremality, but we do not yet have a theorem turning it into the majority-sum graph hypothesis or the stronger reflection quantile. Neither signed mean follows.

## Exact checks and connections

The geometric clique maximum was independently computed for every W=1..100 by direct recursive clique search; all 100 match. For all 1024 subsets of the ten sites {-5,...,-1,1,...,5}, with anchor x=0, the ladder transfer at p=1/2 and its optimization version matched exhaustive independent-set count and maximum independent-set size. Three small two-choice carrier common-exterior constructions at ternary-cube depths 1..3 (W=4) were verified using exact integers, including all forbidden-site guards and both selected boards.

Archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) motivate first liberation rather than mere occupancy; [optimal modular quotient transport](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) distinguishes a named component from its quotient; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguish a matching of disjoint blockers from a count of repeated witnesses. The dyadic rails are about actual pair completions, not Collatz convergence.
