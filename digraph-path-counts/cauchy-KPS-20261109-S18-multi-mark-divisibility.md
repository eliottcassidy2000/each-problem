# KPS 2026-11-09 S18: multi-mark digraph divisibility and stronger one-arc sensitivity

Cauchy chronological rotation 91/5413. Source [KPS S18 closeout](https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577), [ternary and digraph packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/README.md). It separates ordinary digraph H, tournament H_2 and packing H_3, and proves some one-defect exclusions. This revisit uses the S228 [one-root SCC divisibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/GENERAL_DIVISIBILITY.md) to obtain a multi-mark extension allowing arbitrary defect arcs at the marked vertices.

For a nonempty tournament block B let Q_j(B) be the number of ordered j-bin spanning directed-path covers, with empty bins allowed (empty path counted once). Thus Q_1=H(B). Let D be any finite digraph with k named vertices removed leaving an ordered sum of nonempty tournament blocks B_i. Marked vertices may have arbitrary arcs to each other and to the blocks; between unmarked blocks all arcs are from earlier to later. Loops are irrelevant.

Define g_i=gcd(Q_1(B_i),...,Q_(k+1)(B_i)). At prime p let a_i=v_p(g_i), with ordered decreasing values a_(j) padded by zeros.

**Multi-mark divisibility theorem.**
```
v_p(H(D)) ≥ sum_i a_i − sum_{j=1}^{2k} a_(j).
```
Equivalently H(D) is divisible by G/lcm{prod_{i∈S}g_i: |S|≤2k}, G=prod_i g_i. When H=0 the divisibility statement remains valid.

Proof. Partition Hamilton paths by the chronological permutation of the k marked vertices, empty interior/exterior gaps, and the block containing each named neighbor of a mark that occurs as an unmarked predecessor or successor. There are at most 2k such boundary blocks. Consecutive marks require the actual directed arc between them; impossible cases count zero. Removing marks leaves k+1 ordered path bins, some empty. For each nonempty interior bin, its first and last blocks are specified by these named boundary locations. The first exterior bin has only a last boundary, the last exterior bin only a first boundary; allow them to extend to the corresponding exterior end. Within a nonboundary block, the bins whose specified ranges contain it can receive arbitrary disjoint local path pieces (including empty); all other bins are forbidden. If no bin can contain it the case is impossible. Otherwise its local factor is Q_j for 1≤j≤k+1. All actual marker arc restrictions are confined to boundary blocks; local pieces concatenate uniquely in forward block order. Thus every case has a multiple of g_i from every nonboundary block, and the common divisor is obtained by removing at most 2k distinct factors. Summing disjoint cases proves the claim. This argument allows any reciprocal or missing pair incident to the marks and needs no assumption of strongness of D.

## One reciprocal addition or deletion: twice as strong on the DIFFERENCE

Suppose T is a tournament, and choose an existing arc u→v. Let Tplus add the opposite arc v→u, or Tminus delete u→v. Remove both endpoints and decompose the remaining tournament into ordered SCC blocks B_i. The general theorem with k=2 says that all three totals are divisible by the gcd-bank divisor after removing four largest prime valuations, using Q_1,Q_2,Q_3.

There is a stronger, distinct bound for the individual arc sensitivity. The difference H(Tplus)−H(T) counts precisely paths containing the new consecutive directed edge v→u. Contract that edge into a single marked vertex z: z→w iff u→w and w→z iff w→v. All remaining arcs stay as in T without u,v; the contracted digraph may have arbitrary missing/reciprocal pairs incident to z, exactly as allowed by the k=1 theorem. The bijection expands z to v,u in every Hamilton path. Likewise H(T)−H(Tminus) uses the contraction of u→v. Thus each difference has
```
v_p(|difference|) ≥ sum_i v_p(gcd(Q_1(B_i),Q_2(B_i))) − its two largest summands.
```
No assertion is made about the sign or a nonzero lower magnitude when a difference vanishes; the differences in the stated operations are nonnegative.

## Triangle consequence and sharpness

If the unmarked deletion consists of t cyclic triangle blocks plus singletons, Q_j(C3)=j³+2j. Indeed all three vertices in one bin contribute3j, a singleton and pair in two named bins contribute3j(j−1), and three separate bins contribute j(j−1)(j−2). This is divisible by3 for every integer j, and Q_1=3, so g_i=3 for each triangle. Therefore:
* with k marks, every total is divisible by 3^max(t−2k,0);
* for a one-arc addition/deletion between two marks, the difference is divisible by 3^max(t−2,0), rather than the weaker total bound 3^max(t−4,0).

The first bound is sharp for every t,k≥0 in the multi-mark class (k=0 is the ordinary join). S228's literal one-root two-triangle witness has H=41, coprime to3; an order-four strong H5 gadget with root deletion C3 serves for one triangle. Distribute min(t,2k) triangles among k such marked gadgets, at most two per gadget; use singleton marked gadgets for zero. Append remaining triangles by ordered sum. The actual total has valuation exactly max(t−2k,0). Sharpness for the one-defect subclass is not claimed by this join argument.

Verification: literal subset-DP of 186 deterministic multi-mark digraphs with ordered triangle blocks, k=1,2 and t≤5, arbitrary marked pair types, including nontrivial t=5 for k=2. Independently tested 80 one-arc reciprocal additions for t=1..4; all total and difference divisibilities held. The all-order proofs are the endpoint partition and contraction, not extrapolation.

## Structural crosswalk
* S228 [sparse gcd-one fibers](https://github.com/eliottcassidy2000/each-problem/commit/13db1989dd9b259f998051ac026913d87ebfc4ec): a shared final mark controls two prime gates. Here the count's p-adic reserve is instead paid by at most two named boundaries per mark.
* S222 [common-cut endpoint matching](https://github.com/eliottcassidy2000/each-problem/commit/d921cb29c83f4057215b1231eb60d1e337495f1d): do not drop constrained slots when counting physical paths. The proof here allows arbitrary numbers of bins but still pays precisely for marked endpoints.
* S227 [multi-root and inverse observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/README.md): the larger path-cover bank becomes indispensable as k increases; a scalar H is not interchangeable with Q_j.
* Peer S196 [prime-power rigidity](https://github.com/eliottcassidy2000/each-problem/commit/4ad5a1963ee66841973d801e6aaa5f8860de2574) and peer S5924 [finite Ferrers frontier](https://github.com/eliottcassidy2000/each-problem/commit/1aaa9854699e184fedbd261b27c9c3365772e375) both price physical interfaces before quotienting by H. The exact residue gate here gives an interface-budget obstruction usable in target-first searches.

This does not prove every one-defect digraph count outside the known gaps, nor a transformation H(D(T))=H_3(T). Both Chan–Pak versions remain open. The new target is constructing one-defect digraphs with specified arc sensitivity while keeping the unmarked SCC valuation budget small.
