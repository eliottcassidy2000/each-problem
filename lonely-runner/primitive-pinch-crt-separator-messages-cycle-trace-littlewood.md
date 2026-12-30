# Exact separator messages for primitive pinch CRT, and the cycle obstruction

Following the [summand unit-monodromy theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/5aca7ca049b29b62048ccb034463cc9b2c0c84b6), Ramanujan's C=24 pairwise-vs-joint obstruction, and Parmenides' [literal three-prime cycle at C=60](https://github.com/eliottcassidy2000/each-problem/commit/7b74599b405aefdd8b591c5046e45f5357822d8c), there is an exact criterion for when local divisibility registers can be composed without losing the primitive pinch.

Fix denominator C=product_p p^{e_p}. The primitive time numerator m is equivalent by CRT to the variables x_p∈U(p^{e_p}), one per prime. For a runner c let s=C/gcd(c,C); its clearance condition ||cm/C||>=θ is a Boolean relation R_c on the variables in supp(s), with each variable read through its appropriate exponent. All calculations can be lifted to the full prime-power slots without changing the allowed assignments.

**Join-tree criterion.** Suppose the runner scopes admit a tree with the running-intersection property (for each prime variable, all constraint nodes containing it form a connected subtree). Root the tree arbitrarily. For edge i→j toward the root, define a nonnegative integer message on assignments α to the separator S_i∩S_j:
\[
M_{i\to j}(\alpha)=
\sum_{\substack{x\in R_i\\x|_{S_i\cap S_j}=\alpha}}
 \prod_{h\text{ child of }i}M_{h\to i}(x|_{S_h\cap S_i}).
\]
At the root, sum its local relation weighted by child messages. The result is exactly the number of joint primitive assignments on all used prime slots; multiply by ∏φ(p^{e_p}) over unused slots to recover the number of primitive times. If all constraints are clearance constraints they are invariant under global sign, which acts freely on U(C) for C>=3, so the number of times modulo sign is half this total.

Proof. Conditional on a separator assignment, any variable appearing in the child subtree but outside that separator cannot appear in any other subtree or outside the child subtree: otherwise its connected subtree of occurrences would cross the parent edge. Thus choices in different children are independent as finite counting operations conditional on the parent assignment, each with exactly the displayed multiplicity. The leaf case is immediate; induction yields the exact full count. Zero messages detect infeasibility. This is an entropic register of actual shared prime-power marks, not an approximation by pairwise marginal probabilities.

In particular if every relation is nonempty and for every tree edge the two full relation projections onto the separator coincide, there is a solution: choose any root assignment, then choose a compatible tuple in each child, which is guaranteed by projection equality, and continue. The running-intersection property prevents conflicting choices elsewhere. Merely saying each pair has some intersecting projection is weaker, even in a tree. This distinguishes equality/projection consistency from a scalar pairwise overlap count.

**Cycle counterpart.** For a single cycle of binary scopes on distinct prime slots p_1,...,p_r, encode each allowed relation by a 0–1 matrix A_i on variables x_i,x_(i+1). Then the exact number of joint assignments is tr(A_1 A_2 ... A_r), with indices wrapped. The matrices need not be square individually; their product is square. Unary constraints can be applied as diagonal 0–1 masks. This counts global closures, not pairwise compatibility: each pair of adjacent local relations may intersect while the trace is zero. The C=60 literal three-prime example supplies precisely such a marked zero-cycle case, while nonprimitive pinch times still work. No LRC counterexample follows.

The theorem supplies a practical exact alternative to uniform averaging across divisor strata. Components with disjoint prime supports factor; acyclic scopes retain separator data; a genuine cycle retains the entire ordered transfer product. This is the same distinction as named partner memory versus quotient clock, and as the prime-slot register in the physical Collatz harmonic trie. It does not show that the fine-pinch CSP is always acyclic or always satisfiable.
