# Erdős #151: Folkman defects and Ramsey plateaus

[Exact problem](https://www.erdosproblems.com/151): every n-vertex graph should have a set of at least H(n) vertices containing no ambient nontrivial maximal clique, with H(n) the minimum independence number among triangle-free n-vertex graphs. **Open globally.**

[Current reduction](https://github.com/eliottcassidy2000/math/blob/4867e99d6ac1dfb8fbe307d37e26bfaa13ce609d/05-knowledge/results/littlewood_erdos151_folkman_ramsey_plateau_transfer_20261212.md) proves the inequality through 17 for all graphs and through 22 in the K₄-free case, through edge-Folkman results, induced-subgraph monotonicity and exact Ramsey plateaus. A first failure must be at a Ramsey jump. At order 18, the remaining case has clique number 4 or 5, maximum degree at most 5, and independence number at most 5. These restrictions are not a proof that the finite case is closed.

**Next test:** examine the order-18 remaining class with those constraints, or prove that the transversal deficit under deletion is bounded by the available Ramsey plateau slack. Keep passing a selector test separate from the existence of a clique-safe set.
