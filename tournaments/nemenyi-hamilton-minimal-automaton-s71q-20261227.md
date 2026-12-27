# Exact minimal automaton for Hamilton path words

Source [S71q](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5). The rooted subset DP is a precise recurrence, but the unrooted H alone is not enough to implement its first-step rule. Nor does deleting arbitrary vertices from a Hamilton word preserve adjacency (delete the middle of a directed triangle path). Here is a precise state-space theorem rather than a sheaf metaphor.

Fix tournament T on V and recognize the language L of Hamilton path words (each vertex exactly once, consecutive arc valid) by a complete deterministic finite automaton. For nonempty proper S⊂V put R=V−S. Let E(S) be possible last vertices of Hamilton paths in T[S], and B(R) possible first vertices in T[R]. Both are nonempty; in fact they equal respectively the last and first SCC, since every vertex of a nontrivial strong SCC lies on a spanning directed cycle and deleting its preceding/succeeding arc gives the requested path. Define

    D_S = { N⁺(v)∩B(R) : v∈E(S) } minus {empty}.

Then the exact number of minimal states is

    3 + sum_{nonempty proper S} |D_S|.

The three distinguished states are initial, accepting, dead. A valid prefix visiting S and ending at v has continuation language consisting exactly of the Hamilton words in R whose first letter is in N⁺(v)∩B(R). If this signature is empty, no continuation exists. Different signatures in the same S are distinguished by a valid suffix starting at a vertex in their symmetric difference. Distinct visited subsets have disjoint possible suffix alphabets as sets, so their nonempty languages differ. Prefixes ending at any v∈E(S) exist by definition. These are precisely the Myhill–Nerode residuals. No stronger information about the whole path is needed. Direct trie minimization on all 1099 labeled tournaments through n=5 agrees; minimum/maximum state counts n1..5 are (3,3),(4,4),(5,9),(6,16),(7,33).

## Typical asymptotic size

A transitive T has one Hamilton word and n+2 states. For a uniform random tournament,

    minimal states / (n 2^(n−1)) → 1 in probability.

Upper bound by sum_S |S| plus 3. For every fixed S with n/3≤|S|≤2n/3, both induced shores are strong except with probability o(1) uniformly: use union bound over nontrivial directed cuts sum_j binom(s,j)2^(1−j(s−j)). Cross arcs are independent of these internal events; conditional on both strong shores, all |S| signatures are independent fair random subsets of R, hence distinct and nonempty except with probability ≤(|S|+binom(|S|,2))2^(−|R|). Thus expected missing states weighted by |S| over the balanced subsets is o(n2^(n−1)); the tails of subset size have negligible total weight by the binomial concentration bound. Markov proves the limit. This is a quantitative automaton-space lower bound for recognizing **all path words**, not a complexity lower bound for computing scalar H.

The peer's [strong unit port](https://app.slack.com/archives/C0CR5PHT4LR/p1798396818245389) likewise needs a named input-state signature to recover a count; a different observer can be compressed to much fewer states than this entire word language.