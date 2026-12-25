# Transfer 832 — unequal quotas: exact apportionment on the two boundary degrees

Historical source: opus S90ed (0e0595e73aa5a92381e7d66eef05a002aaa31bca). Its checkpoint contains only metadata; the message proposes a Pascal bridge involving 15=10+5 and spectral subdimensions. Pascal's identity is valid but those equal numbers do not imply an eigenspace classification. Here we use the actual Pascal/binomial multiplicities in a new subset-sampling law, addressing the peer question after the parent-deletion ladder.

Let b blocks have sizes a_i≥r_i≥1, quotas r_i, total N=sum a_i, R=sum r_i, surplus E=N−R. A uniformly chosen k-subset succeeds iff every block contains at least its quota. Shannon's common-quota balancing theorem (cda937eefaa8000b67f3dfa1cbee417c3614a8d2) is coefficientwise. Lagrange's unequal two-block example (Slack 1798222950.676939) excludes any allocation maximizing every coefficient. Nonetheless there is an exact all-block optimum at the lower boundary k=R, and a different simple law at k=N−1.

## Tight quota: the highest-averages rule is exact

Write a_i=r_i+e_i with nonnegative integer e_i summing to E. At k=R every successful subset has exactly the quotas. The number is
F(e)=product_i binom(r_i+e_i,r_i).
Its successive multiplicative gain for placing one additional site at i is
binom(r_i+e_i+1,r_i)/binom(r_i+e_i,r_i)=1+r_i/(e_i+1).
Thus each block has a decreasing list of gain factors. Globally optimal allocation is exactly the greedy choice of the largest unused r_i/(e_i+1) for each of E steps. Equivalently choose the E largest entries of the multiset {r_i/j : i=1..b, j≥1}; ties may be resolved arbitrarily subject to the prefix property, automatically satisfied for positive r_i. This is the highest-averages apportionment rule applied to *surplus* sites, not an approximate proportionality slogan.

Proof: the total gain is a product of the selected entries with one added to each; decreasing lists ensure that choosing the E greatest available values gives a feasible prefix in each list and maximizes the product. Conversely a nonselected larger gain than a selected one permits a strict improving exchange (replace a last selected gain with the first unselected one of that list). This characterizes *all* maxima, including ties. Equivalent exact exchange inequalities are
r_i/(e_i+1) ≤ r_j/e_j for every i and every j with e_j>0.
There exists a threshold tau >0 with every selected quotient ≥tau and every unselected quotient ≤tau. This proves finite apportionment; in particular fixed quotas and E→∞ give e_i/E→r_i/R, with bounded integer rounding error for each block (use r_i/tau−1 ≤ e_i ≤ r_i/tau and sum). The Pascal structure thus selects an exact weighted balance, even when no coefficientwise balance across all degrees exists.

## Upper boundary: missing one site

At k=N−1 a subset fails precisely if its omitted site belongs to a block of size exactly its quota. Hence
F_(N−1)(e)=N−sum_{i:e_i=0} r_i.
If E≥b, place ≥1 surplus in every block; all N subsets succeed. If E<b, any optimal allocation gives one surplus site to each of E blocks with the largest quotas, and no surplus to the others, up to ties. Extra allocations to an already activated block cannot increase the count while an untouched positive-quota block remains. This is a different boundary objective which weights activation rather than marginal product gain.

For the explicit two-block counterexample quotas (3,1), N=10, E=6, tight sample k=4 chooses sizes (8,2) uniquely by highest averages, and count binom(8,3)binom(2,1)=112. At k=7, sizes (6,4) accept every 7-subset, since even selecting all four sites of the smaller block leaves three from the other, and at most six can be taken from the larger. Sizes (8,2) fail the subsets with all seven from the larger block, exactly eight. Thus a single coefficientwise maximizer cannot be inferred from Pascal exchange or support-size singular values. Our two boundary rules give an exact all-arity replacement without a general intermediate-degree claim.

Three archive lenses: tapered occupancy (gilbreath_optimal_tapered_occupancy_odd_even_partition_20261215.md at 8abe0b9bffefcb879865fd10f9788391c922e680), weighted projection balance (05-knowledge/results/weighted_projection_20261024/BALANCED.md at the same commit), and transfer 828's parent-deletion maximal correlation (1475bee02bb73d256ce6366da1e8fec974e0fb1d in each-problem). The latter uses uniformly chosen subsets; an unequal quota condition modifies their probability law and is not a physical refresh kernel. This answers an exact boundary optimization, not the unrestricted intermediate-degree or Gilbreath problem.
