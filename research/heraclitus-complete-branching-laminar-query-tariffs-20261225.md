# Exact named leaf-query tariffs on arbitrary complete branching trees

A pure mathematical transfer from the source [design scope table](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/designs.md#L151-L225), which keeps scoped list-level statements distinct from end-to-end claims. This does not analyze any protocol, implementation, signature, or security property.

Let a rooted complete layered tree have branching factors b_1,...,b_h≥2 (all vertices at a given depth have the same number of children). A hidden leaf is selected. A test of a named proper subtree asks whether that leaf belongs to it; no other tests are permitted. Every singleton leaf is a permitted subtree.

The three exact tariffs are
- hindsight, after choosing the test bank for the actual target: 1;
- adaptive worst case: Σ_j(b_j−1);
- nonadaptive fixed bank: Π_j b_j−1.

For the adaptive upper bound, at each level test the child subtrees in any order, omitting the last, which is inferred if all tested siblings are negative. The lower bound survives tests deeper than the current level. Maintain a completely untouched candidate subtree with all its leaves still consistent. Inside it answer no to tests in any of its children until b_j−1 distinct children have received a test, irrespective of how deep it was. At this time commit to the sole untouched child, which has no internal query history. Before this phase is over an untouched child remains and contains at least one consistent leaf. Queries outside the maintained subtree are answered no, queries containing it yes; neither reduces its uncertainty. Each committed level costs at least b_j−1 distinct queries. Repeating to a leaf forces the full sum. The adversary ignores wasted queries rather than assuming every test was at the current root.

For the nonadaptive lower bound, a family of m laminar subsets gives at most m+1 membership vectors: every leaf is classified by its minimal containing queried set, or by belonging to none. Inside each such class the remaining queried containing sets are exactly its ancestors. Distinguishing all L=Π b_j leaves needs m≥L−1. Query all but one singleton to attain this. Hindsight can use the one singleton of the specified target.

At ternary height h the gap is 1,2h,3^h−1. The mixed two-to-three transition has additive adaptive cost but multiplicative fixed cost. This extends the earlier binary tree query comparison to the user's ternary-tree theme, and is compatible with a marked tournament endpoint evaluator only if each query really is a laminar subtree-membership test; arbitrary full-board endpoint responses need not be laminar. It gives no Moore-57, Collatz or channel-security conclusion.
