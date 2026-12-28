# Exact defect at every cyclic rainbow seam

Let d≤N and label a circle of N sites using d labels. A length-d window is good if all labels are distinct. The minimum number of bad windows is **0 when d divides N, and d−1 otherwise**. In particular the earlier permutation-length lower bound d−gcd(d,N) can be strict.

The construction is a length-N truncation of a repeated permutation of the d labels, read cyclically. All N−d+1 nonwrapping windows are good. When d|N all windows are good.

For the lower bound take any good window as the origin (if none, the bound is immediate). Number the abstract register slots by physical index mod d. For a good window with start i, let W_i map each slot to the label in that window at the corresponding site. List consecutive good starts from 0 through its repeated occurrence N. For successive good starts i,j, put s=j−i so there are s−1 bad windows between. If s≥d, the required bound is already paid. Otherwise their overlap leaves all but the contiguous s departing slots untouched, so W_i⁻¹W_j permutes only those s slots. Mark the s−1 edges of their arc in the slot cycle. The total number of marked edges with multiplicity is exactly the number of bad windows.

The successive slot permutations compose to W₀⁻¹W_N, which translates slot indices by −N mod d, because the physical labels repeat every N positions. If fewer than d−1 distinct slot edges were marked, the marked graph would have multiple connected components, each a proper contiguous slot interval. Every repair preserves each component, so the final translation would preserve each of those intervals. But no nonzero translation of a finite cycle preserves a nonempty proper contiguous interval: it would have to fix its unique entering edge. This proves the bound and, in an optimal defective clock, each of exactly d−1 slot edges is marked once and a single edge goes unmarked.

In the [exterior-clock rank identity](https://github.com/eliottcassidy2000/each-problem/commit/b0a5e67076ebe985ec8913066f67b7c5a6974706), the top potentially nonzero rank rank(D^d) counts exactly the good d-windows. Its maximum is therefore N when d|N and N−d+1 otherwise. This does not optimize the whole vector of lower ranks jointly or identify a Bott class.

Exact tests fixed one good window, canonically relabeled it, and checked all 138,508 suffixes for 2≤d≤9 and d+1≤N≤d+5. All matched the theorem. The mechanism strengthens the transposition budget by keeping the **physical adjacency** of the moved slot set rather than its abstract permutation length.
