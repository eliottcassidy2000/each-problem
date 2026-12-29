# All one-excess regular carousel repairs retain full vertex connectivity
2026-12-29 Shannon. The [sharp Ferrers repair theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/99dc8c1cafedc56cb2549ddb59c540ccd46c4f4e) gives the unique optimum at n=2k+1. [Peer's one-excess regular classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798578778634509) identifies the complete layer via a single directed carousel cycle of cost one; [peer's marked deletion register](https://github.com/eliottcassidy2000/each-problem/commit/118dc2519402b53881a0a157c2f87dd1d46bc0a9) counts broken sorted cycle cards and handles maximal winding. We now close the vertex-connectivity filter for **every winding**.

## Theorem

In the standard clockwise carousel C on n=2k+1 sites, arcs point clockwise steps 1,…,k. Let Γ be any directed cycle of odd length 2w+1 and winding w, 1≤w≤k, with successive step lengths k−d_i, where d_i≥0 and Σd_i=k−w. Reverse every arc of Γ. The resulting regular tournament is k-vertex-connected. Its k-arc connectivity follows from regularity. These are precisely the one-excess regular boards in the fixed transitive chart (by the cited peer classification), so their connectivity-filtered count at winding w is exactly
```
(2k+1)/(2w+1) · binom(k+w,2w).
```
No other deletion test or asymptotic assumption is needed.

## Proof: one broken seam forces all available deletions and then contradicts itself

Suppose deleting S, |S|≤k−1, leaves a directed cut A→B, both sides nonempty. The original carousel minus S is strongly connected: clockwise consecutive survivors, with gaps≤k, form a Hamilton cycle. Thus at least one **original** arc u→v, u∈B, v∈A, is now reversed. It belongs to Γ. Rotate coordinates so u=0, v=g=k−d_0, with the changed arc first in the Γ traversal.

Every site in (0,g) is deleted. Such a site z cannot be A because original u→z is unchanged (u's only changed outgoing edge is to v), and cannot be B because z→v is unchanged (v's only changed incoming edge is from u). This costs g−1 deletions.

Every surviving site in the first forced strip [g+1,k] belongs to B, because u beats it on an unchanged arc. Every surviving site in the opposite forced strip [k+g+1,2k] belongs to A, because it beats v on an unchanged arc. These strips each have d_0=k−g sites.

**The first forced strip contains no Γ vertex.** Indeed the Γ position after 2r+1 steps (0≤r≤w−1) has clockwise residue
```
k−r−Σ_(i=0)^(2r)d_i ∈ [w−r,g],
```
since the full deficit sum is k−w. At even positions 2r (1≤r≤w) the residue is
```
n−r−Σ_(i=0)^(2r−1)d_i ≥ k+1.
```
The initial vertex is 0. This proves the strip exclusion.

For each i=1,…,d_0, pair a first-strip site b_i=g+i with the opposite-strip site a_i=k+g+i. Their gap exactly k makes b_i→a_i in the carousel. Since b_i is outside Γ, this arc is unchanged. Both surviving would be a forbidden B→A arc. Delete at least one site from each of these disjoint pairs. The deletion count is at least
```
(g−1)+d_0=k−1.
```
All available deletions are therefore spent on those exact locations. In particular the whole neutral strip [k+1,k+g] survives.

Let z_hi be the successor of v along Γ and z_lo the predecessor of u along Γ. Their residues are respectively
```
z_hi=2k−d_0−d_1=k+g−d_1,
z_lo=n−(k−d_(2w))=k+1+d_(2w).
```
Both lie in the neutral strip by Σd_i≤k−w. Hence both survive. Reversal sends z_hi→v and u→z_lo, forcing z_hi∈A and z_lo∈B in the cut. For w=1 these are the SAME vertex, contradiction. For w≥2, their difference is
```
z_hi−z_lo=g−1−d_1−d_(2w) ≥ w−1>0,
```
and ≤g−1≤k−1. Thus z_lo→z_hi was a carousel edge. It is not on Γ: their Γ positions are 2w and 2, not adjacent (successor of 2w is 0). It remains a B→A arc, contradiction. This establishes strong connectivity of every <k deletion, for every winding.

This proof explicitly uses the marked gap and matching strips rather than assuming equal degree forces vertex connectivity. The literal finite replay below counts 1+6+22+67+188+508+1349=2141 near-optimal boards through k=7 (all survived), consistent with the all-order argument. The theorem guarantees a replacement Hamilton cycle by Camion, but not a single universal ordering for every damaged card.

## Finite check
For each k≤7 and w≤k, enumerate the weak compositions of k−w into 2w+1 parts, start the cycle at each vertex, and flip its arcs. Deduplicate labeled boards. For every board, for every subset A with 3≤|A|<k, form the external in-neighbor union S. If |S|<k it is a directed-cut witness. Other sizes cannot witness a cut in a regular tournament of order 2k+1: if A→B after deleting S, sum outdegrees on A and indegrees on B give |B|≤|S|, |A|≤|S|; since |A|+|B|≥k+2 and |S|≤k−1 both have ≥3. Counts by k are 1,6,22,67,188,508,1349, no failure.

Three archive lenses: [single apex bridge](https://github.com/eliottcassidy2000/math/commit/b2a6f575f4e1efcdb28b9fb667794fec5791b218), [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [rooted carousel span repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a). The two paired strips spend the deletion budget exactly; the two surviving Γ-neighbors retain contradictory shore marks. This is a finite graph extremal theorem, not a resolution of unrestricted Chan–Pak, Collatz, or degree-57 Moore existence.
