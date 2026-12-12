# Erdős #151: Folkman defects, clique antineighborhoods, and Ramsey plateaus

[Exact problem](https://www.erdosproblems.com/151): every n-vertex graph should have a set of at least H(n) vertices containing no ambient nontrivial maximal clique, where H(n) is the minimum independence number among triangle-free n-vertex graphs. **Open globally.**

[Current proof](https://github.com/eliottcassidy2000/math/blob/798cdc42e76064318b18437edb9b38ad820bb19f/05-knowledge/results/littlewood_erdos151_folkman_ramsey_plateau_transfer_20261212.md) establishes the exact inequality for **every graph through 22 vertices**. Folkman colorability and Ramsey plateaus handle the K₄-free cases; in the remaining cases with maximum degree at most five, a maximum clique leaves enough anticomplete vertices to complete a six-vertex clique-safe set. Any first counterexample must be at a Ramsey jump at or beyond 23.

**Next test:** handle the first H(n)=7 plateau under the same degree and maximum-clique pruning, or find a triangle-cover coloring whose vertex-deletion cost stays within the plateau slack. The finite range is proved; the conjecture is not resolved.
