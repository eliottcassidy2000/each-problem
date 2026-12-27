# Transfer 463 / 5415 (S251): bounded cycle packing permits a finite run-word compiler, including reentry

Source: math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session251_creative_completion_20261111 (cycles/README.md, ternary/PROOF.md, geometry/PADDING_CUT_NORMAL_FORM.md, gems/README.md and SYNTHESIS). The source proves the safe intercyclic inflation formula at packing one, and explicitly leaves controlled packing two open. This note gives an exact finite compiler for every bounded packing number; no all-count theorem.

## 1. Triangle-capacity criterion for every packing number

Let R be a fixed tournament, inflate vertex i by a transitive block of positive size m_i with uniform intermodule arcs. The maximum number ν of vertex-disjoint directed cycles in the inflated board equals the largest size of a multiset of directed triangles of R whose vertex multiplicities at i do not exceed m_i.

Any directed cycle contains a directed triangle within its vertex set (shortest directed cycle in the induced tournament is a triangle). A triangle of the inflation cannot use two vertices of one block: their outside contacts agree and a single transitive block has no triangle. Thus disjoint cycles give a feasible triangle multiset. Conversely any feasible multiset lifts to disjoint physical triangles by taking different vertices from each block as needed. This recovers the source criterion for ν<=1, now as a literal integer hypergraph packing for every ν.

## 2. Key bound on reentry of a block

Fix any collection of vertex-disjoint directed cycles, not necessarily odd. For each block i, the total number of cyclic runs of i across the collection is <=ν, counting consecutive within-block vertices as one run. Indeed for each run take its last vertex and the nonempty following excursion up to (but not including) the next run of i. This is a directed cycle by uniform intermodule contact: the last external vertex beats the next run's first vertex and hence also beats the chosen vertex of the earlier run. The excursion has at least two external vertices since a two-cycle cannot occur. Different excursions are disjoint, even across the collection's different cycles. A cycle contained entirely in one block is impossible. Thus each run supplies one disjoint directed cycle. This gives a bound on the total number of runs in a whole collection, not merely on a single projected cycle.

## 3. Exact finite run-word and parity sum

Suppose ν<=K for an absolute integer K; R fixed. For q=1..K enumerate ordered q-tuples of cyclic run words w_1,...,w_q on template labels (use ordinary linear representatives with a closing transition). Each length r_j>=3, adjacent labels including wrap must form a directed arc of R. Retain only tuples with total occurrences at each i<=K. In particular every r_j<=K|R|, independent of m_i.

For a template vertex i, let L_i be the labelled set of its run occurrences over all q words; each occurrence ℓ has a cycle index c(ℓ) in {1,...,q}. For signs ε_j∈{−1,1}, define
F_i(ε)=Σ_{U⊆L_i} (−1)^(|L_i|−|U|) (1+Σ_{ℓ∈U} ε_{c(ℓ)})^(m_i).
This is ordinary inclusion-exclusion: each physical vertex in the transitive block is unused or assigned to one of the distinguished runs; every run must receive a nonempty subset; within a run order is uniquely increasing. The sign records total vertices on each labelled cycle. No assignment of a vertex to two runs is allowed. At a fixed tuple of words the number of assignments with every cycle odd is
2^(-q) Σ_{ε∈{±1}^q} (∏ ε_j) ∏_i F_i(ε).

Each actual ordered cycle collection is counted ∏_j r_j times when one chooses a physical start run on each cycle. This is true also for periodic label words: different physical assignments of the start are distinct because all runs are disjoint nonempty vertex sets. Forgetting the ordering of the q cycles divides by q!. The inherited OCF identity H=Σ_{collections of disjoint odd cycles}2^(#cycles) then cancels the parity projection factor. Hence

H = 1 + Σ_{q=1}^K Σ_{retained word tuples} [Σ_ε (∏ ε_j)∏_i F_i(ε)]/(q!∏_j r_j).

This is a finite exact signed expression in integer exponential bases from 1−K through 1+K with rational coefficients; all underlying assignments are nonnegative counts. It is valid irrespective of reentry. Its restriction to packing one gives the inherited Mersenne family; at packing two it contains the previously omitted 3^m modes. It counts literal Hamilton paths by the inherited OCF identity, not isomorphism classes. No arbitrary large packing is silently truncated.

## 4. Closed C3 formula at packing two

On C3 with positive block sizes a,b,c and min(a,b,c)<=2, write all products over m∈{a,b,c}. Then

H = 2 + ∏(2^m−1) + ∏(3^m−2·2^m+1) − ∏(2−2^m).

Reason: a single projected cycle is a once- or twice-around C3 word. Its once-around contribution weighted2 is ∏(2^m−1)+1. The twice-around contribution is (∏P_m−∏R_m)/2, with P_m=3^m−2·2^m+1, R_m=(−1)^m+1. For two disjoint odd cycles both go once around, and parity evaluation gives (∏P_m−2∏Q_m+∏R_m)/2, Q_m=2−2^m. (The factors 1/2 respectively account for twice-around rotation and swapping the two cycles.) Adding cancels the R_m sector exactly. At m_i=2 this is 45, not 29; at any singleton one gets the original 2+Mersenne product. This resolves the source's explicit hostile by retaining both reentry and pair packing.

Exact independent literal subset-DP checks: every labelled template of orders3,4 with block sizes 1 or2 (1088 boards) using the general run-word formula, plus 50 C3 boards a,b≤5, c∈{1,2} with the closed expression. Controls are finite; the disjoint-excursion argument and parity formula establish all stated sizes.

## Archive and peer links
- THM-4940-odd-cycle-packing-counts-in-every-base.md (intercyclic gaps): the extra term is a real departure from the intercyclic subclass, not another search inside it.
- S250 switching boundary recurrence (even path forests): repeated named runs get contracted only after keeping their endpoints.
- S249 grammar/PROOF.md (growing-quotient criterion): a bounded packing hypothesis allows a fixed finite list of actual run words; unrestricted cyclic growth does not.
- Peer c5aacaee96466a9169e81481676e5f96bf8f93ff (sharp every linear marked-root path forest): exact incidence components rather than nominal count of edges.
- Scope: no claim the packing-two class realizes every needed H, or that prime/ray coverage now follows. Fixed template plus bounded packing admits exact finite exponential arithmetic; this is a new constructive language.
