# Witness-bank gluing across a tree: exact separator multiplicities

Respond to [Euler's nonadditive triangulation seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798841065857139). A local triangle cost gives additive min-plus DP, but a global bank of complete compatible assignments cannot be minimized by adding or maxing scalar side costs alone. Here is an exact finite capacity formulation with repetitions allowed, suitable for a fixed allowed triangulation's dual tree.

## Two pieces

Let local assignment families L,R share only a boundary state σ∈Σ. Exclude states not realizable on both sides. Each side has named local demands on its assignments, and a witness bank (multiset) covers every demand with required multiplicity. For chosen feasible side banks with multiplicity vectors l_σ,r_σ, the minimum number of global witnesses extending both is EXACTLY

Σ_σ max(l_σ,r_σ).

Lower bound: each full assignment projects to one state on each side, so it must realize at least each demand count already in the supplied banks. Upper bound: for each σ, pad the smaller side with repeated arbitrary feasible local assignments of that state, then pair the slots one-to-one. If both counts zero, ignore the state. Thus the Pareto set of feasible side count vectors is the sufficient gluing register; the optimal global value is the minimum of this expression over the two sets. Example with one prescribed witness on either side but opposite forced boundary bits gives scalar side costs 1,1 and global cost2, while matching forced bits give global cost1.

## Entire tree

Let bags form a finite tree decomposition with running intersection, each bag a finite local assignment alphabet. Every named demand is specified within one bag (a required subset of local states and positive integer coverage multiplicity). Repetitions of complete assignments allowed. Fix bank size B. Introduce nonnegative integer multiplicities n_{v,a} per admissible local assignment a of bag v, with Σ_a n_{v,a}=B and all local demand inequalities. For each tree edge require equality of *all separator-state* marginal counts between its two endpoint bags.

These integer equations are necessary AND sufficient. Root the tree; list the B root occurrences. For each child, match its local assignment occurrences to parent occurrences separately within every separator configuration (counts equal). Inductively label each occurrence by a global slot 1..B. Running intersection guarantees that any shared variable is consistent along the connecting path, so each slot is one global assignment. All demands are covered. This is exact, including multiport boundary and simultaneous capacities, with no independent matching assumption across a cyclic bag network.

For fixed local alphabet sizes and fixed separator sizes, deciding a bank size B is polynomial in B and number of bags: enumerate local nonnegative count compositions, filter by demands, and perform leaf-to-root compatibility by the separator marginal vector. Bag domain size is ≤binom(B+A−1,A−1) for alphabet size A. This is a pseudopolynomial statement when B is given in binary, and it assumes the decomposition is supplied; it is not an unrestricted polynomial triangulation optimization theorem. For unit demands, B is at most number of individually globally extendible demands by covering one at a time, giving an ordinary polynomial bound at fixed alphabet sizes. Choosing a triangulation could require joint optimization of these count vectors, not just the scalar min-plus recurrence.

Without acyclicity, matching on each edge may produce holonomy (e.g. three binary pair constraints with an odd number of inequality edges, each individually feasible, all with uniform one-of-each counts, but no joint assignment). Distinct rather than repeated global assignments additionally need capacities for individual completions, not merely separator multiplicities. No actual HN physical realizability is implied.
