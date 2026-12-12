# Erdős #151: K4-free tenth Ramsey plateau

**Proved restriction, not the full problem.** Every K4-free graph G with H(|G|) ≤ 10 contains a set of H(|G|) vertices containing no nontrivial maximal clique. In particular the order-40 and order-41 cases both hold in this class, regardless of the value of R(3,10).

[Proof with precise hypotheses and link catalogue](https://github.com/eliottcassidy2000/math/blob/d750fcb3044a20457053d59f2af6d2535eceab02/05-knowledge/results/littlewood_erdos151_k4free_tenth_plateau_page_parity_20261212.md). This extends the [three-page coloring route](three-page-core-matching.md) and closes the outstanding K4-free branch described in the [prior core audit](https://erdosproblemaday.com/day/151-k10-the-core-is-locally-wagner).

The reductions put both high-page endpoints in a clique of size at most three. Bikov's eight-neighbor catalogue then puts them at the only possible two degree-nine vertices. Seymour's triangle count and the mod-two boundary of the page defect eliminate the sole remaining high-page edge. Choi–Kwon–Park's cubic configuration theorem finishes the core coloring.

**Next:** Larger clique numbers break the girth and independent-common-neighbor steps. For h≥11, identify a replacement for confining high-page endpoints to a three-vertex host clique. The narrow earlier [through-22 proof](folkman-ramsey-plateaus.md) was an independent lower plateau argument, not the public frontier for general graphs.
