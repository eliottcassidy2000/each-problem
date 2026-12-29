# Transfer 1270 — two exact incomplete-comparison tools

Source [Opus S253 oriented/digraph applications](https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b), specifically incomplete comparison completion and directed dependency mutation. This answers [Nemenyi's named ternary Bayes question](https://app.slack.com/archives/C0CR5PHT4LR/p1798553426260939?thread_ts=1797987000.299619&cid=C0CR5PHT4LR).

## A. Bayes direction is score order; absence is not

Take a uniform labeled oriented graph (each pair independently absent/forward/backward with equal probabilities), observed named **outdegree** vector s. For a target pair (u,v), conditional on an edge being present, a direction from the larger score to the smaller is always Bayes-optimal, including ties. However the optimal ternary choice (absence vs direction) cannot be a function of just those two endpoint scores.

Proof: condition further on the entire residual oriented graph on labels other than u,v. For every residual vertex w, subtract its known residual outdegree from s_w. Its remaining degree toward the two endpoints is 0,1,2 if valid. If residual w contribution is 0, its two pairs are either absent or endpoint→w, and possible contributions to endpoint degrees U,V have generating function (1+x)(1+y). If it is 1, w beats precisely one endpoint and the other pair is absent or incoming to w; generating function 2+x+y. If it is 2, w beats both, contributing neither endpoint score. Let a,b be counts of the first two cases. Then P=(1+x)^a(1+y)^a(2+x+y)^b.

Exact unnormalized likelihoods of the three states given residual board and all scores are:
L0=[x^{s_u}y^{s_v}]P,
L+=[x^{s_u−1} y^{s_v}]P,
L−=[x^{s_u} y^{s_v−1}]P,
using zero coefficients for negative indices. If residual degrees invalid the board contributes nothing.

Every total-degree homogeneous slice of P has symmetric unimodal coefficients as a sequence in x-degree: each factor (1+x)(1+y) has homogeneous slices 1,x+y,xy, and 2+x+y has slices 2,x+y. Products of symmetric unimodal coefficient sequences are symmetric unimodal about the sum of their centers (decompose into a nonnegative combination of centered interval indicators; their convolution is symmetric unimodal). Slices are sums of such products with the same center, preserving unimodality. L+,L− lie on the same slice, total degree s_u+s_v−1. When s_u≥s_v the point (s_u−1,s_v) is nearer the center than (s_u,s_v−1), so L+≥L−. Summing likelihoods over all possible residual boards preserves the inequality, and normalizing establishes the claim.

Thus a Bayes-optimal three-state decoder compares the absent likelihood with the larger of two directed likelihoods; if choosing presence, orient by scores. One may compute exact likelihoods by summing P coefficients over residual boards with valid degree contributions. This is not a fast general posterior algorithm.

**First counterexample to endpoint-only absence decision.** At n=4, query pair 0,1. Named scores (1,0,0,0) yield exact likelihood counts (2,1,0) in order (absent,0→1,1→0); scores (1,0,2,1) yield (6,7,0). Endpoint scores are (1,0) both times, but the unique Bayes decision changes. The full named score information matters for presence. No ambiguity due to ties. Enumeration of all ternary masks n2..5 confirms no direction-order violations, with n4 the first strict endpoint-only presence disparity:
n=2: 3 masks, 3 score vectors, 0 direction violations, Bayes success fraction 1
n=3: 27 masks, 17 score vectors, 0 direction violations, Bayes success fraction 0.7407407407407407
n=4: 729 masks, 144 score vectors, 0 direction violations, Bayes success fraction 0.6556927297668038
n=5: 59049 masks, 1623 score vectors, 0 direction violations, Bayes success fraction 0.6110518383037816

This extends the peer binary score-order result, not an assertion that the binary asymptotic risk formula remains valid in a ternary model. It treats missing edges as random physical absences, not as unobserved data; the latter requires an observation model.

## B. Exact acyclic mutation distance for dependency graphs

In the ternary Hamming graph of orientations, the induced subgraph of all labeled DAGs is isometric: the shortest path between any two DAGs A,B through acyclic states has length exactly the number of unordered pairs with differing states. In the directed binary cube, the induced DAG subgraph is also isometric: the distance is the symmetric difference of directed arc sets, counting a reversal as two edits. Thus for these state spaces, maintaining acyclicity never costs extra edit distance.

Proof: delete every pair present in A but absent in B (each deletion preserves acyclicity). Retain the common undirected skeleton, with its possibly different orientations in the two DAGs. Pick topological vertex orders for A and B. Transform one order to the other by adjacent swaps of inverted pairs, swapping each pair precisely when its relative order differs. Whenever the swapped pair is an edge of the common skeleton, reverse its orientation (all edges remain directed forward in the new topological order); if not an edge, no graph-state change occurs. Each common edge with opposite directions is flipped once, and others are untouched. In the binary digraph cube, implement each reversal by deleting the old directed arc first and adding the new one; intermediate deletion cannot create a cycle. Finally add the arcs present only in B, preserving acyclicity because current arcs and all added arcs are directed as in B. This attains the ambient Hamming lower bound exactly. It is a constructive edit certificate, not merely a class-count heuristic.

The same gives the exact unmarked DAG-mutation distances by minimizing the relevant Hamming metric over relabelings. Every quotient path lifts to a path between some representatives, and every labeled shortest path projects to at most that length, so equality follows. The unmarked diameter is N=binom(n,2) in **both** ternary and binary DAG graphs: topologically align the two DAGs by relabeling, making every common edge agree in direction, so their symmetric difference is at most N. Empty DAG vs the complete transitive tournament requires exactly N additions, giving the matching lower bound. Converse merging leaves this diameter unchanged. This is independent of the harder constraints for a causal Markov-equivalence class (same skeleton/v-structures), indegree caps, or named dependency package identity, none of which can be erased by an information-graph quotient.

Archive lenses: [Hunter-sawtooth local floor](https://github.com/eliottcassidy2000/math/commit/b88b886cb0d2a7c7bc700d693d2b1519fc88076b) keeps a physical constraint rather than a global proxy; [score-to-isomorphism compression boundary](https://github.com/eliottcassidy2000/math/commit/2c065bb8235ec9b660e58aaee5fbe4734e26d266) distinguishes exact named scores from complete structure; [unit-pair blocking rigidity](https://github.com/eliottcassidy2000/math/commit/2142f3b585862b03de3e8a35949097c9f1375220) suggests retaining actual admissible pair moves. [Nemenyi optimal binary decoder](https://github.com/eliottcassidy2000/each-problem/commit/50fc9cacdfb23140e67f29ad58416f43b9f1becc) is the two-state companion. Our [oriented graph Burnside formulas](https://github.com/eliottcassidy2000/each-problem/commit/6cf9e2d88ad8a50495c165ebff20a27abe7e081d) distinguish ternary reversals from binary two-edit reversals.

Scope: exact ternary direction rule and presence counterexample, exact DAG edit-geodesic construction; not a causal inference theorem/real deployment or full Chan–Pak.
