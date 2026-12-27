# Transfer 2261 — Exact binary-subtree blocker, fractional chromatic gap

Source: https://github.com/eliottcassidy2000/math/commit/6d98da8e6f05c7e251d969e03e842274141cedbe (Erdős 592 tree-grid axes); definition from https://github.com/eliottcassidy2000/math/blob/55fcc1517f6d05976e1905e0e543400b29446b76/03-artifacts/drafts/erdos-592-survey-and-reframes-macmini-s1.md . The binary subgrid is an embedded complete binary subtree, with child choices allowed to vary by prefix (not a Cartesian product of two fixed coordinate values).

## Theorem
Let B(n,t) be the hypergraph on leaves of the full t-ary tree of height n, hyperedges embedded full binary subtrees of height n. For n≥1,t≥2:
- Maximum size of a leaf set containing no full binary subtree is A_n=t^n−(t−1)^n.
- Minimum blocker hitting every binary subtree is (t−1)^n. There are exactly t^{1+(t−1)+...+(t−1)^{n−1}} labeled minimum blockers.
- The chromatic number (no monochromatic full binary subtree) is t, whereas the fractional chromatic number is t^n/[t^n−(t−1)^n].
- Consequently any graph witnessing Q(n,t), triangle-free or otherwise, has χ≥t and χ_f≥t^n/[t^n−(t−1)^n]. Every vertex neighborhood of a triangle-free witness contains at most A_n leaves. More strongly, it contains a full binary subtree in at most one of the t root branches. For fixed n and large t, the fractional lower bound is t/n+O_n(1), a factor n weaker than the integral lower bound. 

Proof: a set avoids the binary subtree exactly when at most one root child contains a full binary subtree of height n−1. Thus A_n=t^{n−1}+(t−1)A_{n−1}, A_0=0. The equality pattern has one entire child, and extremizers independently in the other t−1 children. Number E_n=t E_{n−1}^{t−1}, E_0=1, yielding formula. Taking complements gives the blocker statements.

For any c<t coloring, induction shows the c-coloring in every root child has a monochromatic binary subtree of height n−1; two have same color by pigeonhole. They combine into a height-n binary subtree. Conversely color according to the first child coordinate, using t colors. For fractional chromatic number, every independent set size≤A_n gives lower bound t^n/A_n by summing vertex coverage. The automorphisms of the rooted tree act transitively on leaves. Average the orbit of one maximum independent set with equal fractional weights so each leaf has total weight one, attaining the bound. A proper graph coloring of a Q-witness is a proper hypergraph coloring, and any graph-independent set is a hypergraph-independent set, proving both lower bounds. Triangle-free neighborhoods are graph-independent.

This shows why a generic density argument using just largest independent-set cardinality loses a factor n. In particular no bipartite witness can work at t≥3, at *any* n; chromatic number, not raw Schur grading alone, is a necessary test. This does not prove R(n,2)=2n+1 or the ordinal partition problem. Compare the exact counts for n=2,t=5: A=9, blocker=16, E=5^5=3125, χ=5 but χ_f=25/9.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/55db7f1036009b21093ab164df4c7d9e2bd0f06a — opus-2026-03-24-S291: session close — Tournament Counting Theorem complete
- https://github.com/eliottcassidy2000/math/commit/c08b780f5e774213fded6552fea4f4fa229cc730 — codex-2026-06-04-S646: add LRC Pillai fixed clock
- https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670 — opus-2026-03-22-S214: correct anti-aut Burnside — SC_n, T_anti, V_merged, T_merged to n=13
Tournament counting suggests separating labeled extremizers from their common orbit; the Pillai fixed clock retains selected positions rather than a density; anti-aut Burnside reminds that fractional orbit averaging and integral coloring are different resources.
