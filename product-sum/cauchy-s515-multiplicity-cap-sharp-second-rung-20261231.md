# S515: multiplicity-capped product-sum core minima and exact second rung

Actual [S515 Lean additions](https://github.com/eliottcassidy2000/math/commit/df9add1932e81ecff5896c60f432da60dea5f038) prove pairwise-distinct positive ternary uniqueness. The source's core-defect padding formula gives an elementary all-length strengthening with a sharp multiplicity cap and the next gap. No new Lean build is claimed.

A product-sum list of positive integers has m ones and a sorted nonunit core a_1≤…≤a_k, a_i≥2, with P=∏a_i and S=Σa_i. Equality iff m=P−S; total arity L=P−S+k. For k≥2, P−S≥0 (at all-2 core it is 2^k−2k≥0; increasing any coordinate by one raises P−S by P/a_i−1≥1). Thus every such core yields a unique padded list.

Impose a multiplicity cap r≥1 on the nonunit values only. The componentwise least feasible sorted core is c_i=2+floor((i−1)/r), i=1,…,k. Any feasible a_i≥c_i, by counting the capacity of the smaller integer values. Put P0=∏c_i, S0=Σc_i, M=c_k. Then the exact smallest achievable arity is L0=P0−S0+k, uniquely attained by the sorted core c. This is simultaneously a proof for arbitrary length and any multiplicity cap, not an empirical seed enumeration.

The **second distinct arity** among the capped cores is exactly L1=L0+P0/M−1. Increasing the last entry by one is feasible, retains the cap, and gives this arity. For any other core, at least one coordinate needs an increment from c; every initial coordinate increment costs P0/c_i−1≥P0/M−1. Subsequent increments are strictly positive (monotonicity holds without needing the intermediate list to obey the cap). Equality in the bound requires exactly one increment in a largest entry, hence the sorted second core is uniquely (c_1,…,c_(k−1),M+1). Thus no other arity fits strictly between L0 and L1.

Special cases:
* No cap (r≥k): L0=2^k−k, L1=L0+2^(k−1)−1.
* Distinct nonunit core (r=1): L0=(k+1)!−k(k+1)/2, L1=L0+k!−1. The maximum number of distinct nonunits at a specified total arity is constrained by this exact factorial frontier (and the minimum is attained).
* For total pairwise-distinct positive lists, m≤1. At k≥3, P0−S0≥24−9=15, so impossible. For k=2, the minimum distinct core (2,3) requires exactly one one; every larger core requires ≥2 ones; hence [1,2,3] is the sole nonsingleton pairwise-distinct positive product-sum list, at arbitrary arity. At k=1 equality requires m=0, and any singleton is trivial; at k=0 no positive-length all-ones list except [1] works.
* If the whole list has multiplicity cap r (including ones), necessary and sufficient existence of a k-nonunit core with the minimum construction is P0−S0≤r. For k≥2 this also decides whether ANY such capped product-sum list with k nonunits exists: larger cores require strictly more ones.

This closes the ordinary mathematical arbitrary-length distinct uniqueness via a stronger sharp finite frontier. A machine-checked list/multiset formalization beyond the archived ternary Lean proof remains separate.
