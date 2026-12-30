# GLn PlanarCrossing.Division: boundary histories determine the entire piece

2026-12-30. Source-pinned audit extension, not a Lean kernel replay or an independent proof of RH.

## Actual source

constantterm/gln at 9924a353b78b2920c20fdf585ae0e302d6206451:
- [Division/Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Defs.lean): literal mass, pull, Choice, Step, Passes, Par and labelledPorts.
- [Division/Ranks](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Ranks.lean): Steps.unique and Solves.unique.
- [Division/Pieces](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Pieces.lean): Labels, actual pieces, Labels.only.
- [Division/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Main.lean): piecesClaim, divisionClaim.
- [Cut/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Main.lean): downstream counting use of DivisionClaim.

The source encodes each vertex as five base H=2^hb fields: three neighbor histories, its own history, and original vertex index. In Division.Main it counts *all* subsets of size <=Q from a bank of H^5 labels, then filters for valid pieces. There is a substantially smaller exact dictionary using the same gluing and same true pieces.

## Local deterministic lemma

Fix a set V of q distinct original vertex indices, with original degree <=3 lists, no repeated signed ports across V. At each internal port mate, impose that the recorded neighbor history is the opposite owner's history; at idle slots (leg or missing port) take own history, as Passes.idle requires. Fix one full external neighbor history for each remaining unmatched **internal-type** port (not each leg). Require Passes.

There is at most one assignment of own histories. At t=0 their residues mod N=2^a are the original indices. Suppose their current residues are known. For every vertex, Step's first equation gives its current full rank from that residue and the class mass, because internal neighboring residues and external histories are known. Thus all neighbor current ranks are known too. For the second equation of Step the maximal Choice B is at least the vertex's own rank R, since R itself is always a Choice. For any B>R, its pull depends only on a neighbor at rank B: for an internal neighbor its next residue is determined earlier when processing ranks in descending order; for an external neighbor the next residue was supplied in the boundary history. Candidate B>R must occur as a neighbor current rank (mass is positive). Consequently the maximal B and next residue are determined by descending rank, with ties harmless (B=R automatically allowed). Iterate to s; the final rank is its residue since Passes.last requires <N. Every own history, every internal and idle field, and ultimately each full label is therefore uniquely determined. This is the relative version of the source's Steps.unique proof. Invalid boundary data need not produce a passing piece; uniqueness only is needed.

## Smaller DivisionClaim exponent

Use the original Ok filter, additionally requiring injective projected vertex indices, distinct projected signed ports, and consistency of internal mate histories. All true pieces constructed by piecesClaim satisfy these extra filters by Labels.vert, Labels.nb, IsDisc.nodup, and Paired. The old Labels.only implication still applies to the smaller dictionary, and the true decomposition remains in it, so the uniqueness iff, Linked property and cut bound are unchanged.

For a fixed q-element projected vertex set V, Linked of the enriched piece implies connectedness of the original internal mate graph: with no repeated signed ports, distinct vertices sharing any original wire label must be opposite mates, and external legs occur at most once. Connectedness requires at least q-1 internal edges. Since at most 3q ports exist, at most q+2 are unmatched, even counting the external legs and allowing loops. Hence there are at most H^(q+2) possible external histories, many fewer if there are legs. The preceding lemma proves these determine the whole labeled subset, so the number of dictionary entries is bounded by

  sum_(1<=q<=min(n,Q)) binom(n,q) H^(q+2) <= (n+1)^Q H^(Q+2),

where n=N.card from Division.Main, and padding the increasing list of selected indices with a sentinel injects the <=Q subsets into (n+1)^Q strings. n=0 is trivial. As in the source take k=g+1, a=floor(log2(n+2))+1, Q=2^(69(g+3)), s=17(g+3), and D=(s+1)(69(g+3)+3)=hb at a=2. Then H=2^hb <= (n+2)^D (same source linear-log estimate without the factor five). Thus the same DivisionClaim holds with bound exponent

  Q_new = Q + D(Q+2),

rather than Q_old = Q + 5 D Q. In particular the leading dictionary-label budget decreases by a factor tending to five as Q grows; no alteration to the cut or uniqueness theorem is necessary. The common final-root constraint, admissible histories and planarity can only decrease the count further.

## Exact check of local step

A small independent integer replay tested 400 sampled local instances (q=1..4, N=5, g=2, three neighbor slots), including arbitrary external current ranks and next residues. Enumerating all 78,000 candidate next-residue assignments gave exactly one Step solution per instance, matching descending-rank recursion. This is a local test of the lemma, not a formal replay of the source.

## Historical lenses

- [marked corolla / common witness](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-2315-marked-target-gain-corolla-and-pairwise-composition-boundary.md): conjunction requires a shared witness, here the *same* boundary histories at internal and external mates.
- [spanning-tree sign certificates](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/erdos600_hall_spanning_tree_sign_lp_parallel_gain_blocks.md): connectivity saves independent registers, here two port records per internal tree edge.
- [odd-unicycle erased elliptic trace rows](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/weil-paley-elliptic-three-erased-trace-rows-and-odd-unicycles.md): actual named graph determines reconstructibility; counts alone do not.
- Heraclitus's fixed-root inverse renewal keeps the original deterministic state; similarly the source's full internal history is determined by the real boundary input, not an independent choice at each port. No inference of positive Collatz descent.

## Scope

This is a paper-level sharpening of the exact existing DivisionClaim witness construction. No Lean patch has been compiled. It does not establish the source's CrossingBuilt exclusion independently or verify the entire GLn repository. The remaining audit includes Cut.Count, the embedding/contraction step and Draw.
