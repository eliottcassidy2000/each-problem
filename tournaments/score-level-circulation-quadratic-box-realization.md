# Score-level circulation rank is realized by a quadratic integer box

The [third-moment score register](https://github.com/eliottcassidy2000/each-problem/commit/bdcb9937885776697d729920dfd376cfd48d1095) distinguishes directed class flow from its gap histogram. The linear rank of that gap projection by itself need not say what happens in one actual score fiber. Here near-regular fibers with any prescribed integer score-level differences realize a full-size box, not just individual basis perturbations.

## The statement

Fix k≥3 distinct integer levels a₀<…<a_(k−1). For arbitrarily large n there is one named-score fiber of strong tournaments, with exactly these differences between its k score levels, such that the following holds. Write W_ij for the number of arcs from class i to class j, i<j, so the variable part of W at fixed scores is an integral circulation. In the standard root-triangle basis (0,i,j), 1≤i<j≤k−1, the fiber contains every integer coefficient vector in

    [−m²,m²]^binom(k−1,2)

around one base table, with m≥c n for a constant c>0 depending only on the chosen levels. Here coefficients are in units of one transferred arc; for antisymmetric signed totals use twice these increments.

More generally, the construction works for a given labeled score vector whenever the skew score bound B=max_i|2S_i−(n−1)| satisfies B+2m<n/2 and each class has enough vertices for the blocks below. All completions used are strong.

## Installing the entire box in advance

For each root triple (0,i,j) reserve two vertex-disjoint systems of three groups of size m within its three classes, all these systems mutually disjoint across different triples. Orient every cross edge cyclically in one triple of groups, and in the opposite cycle in the other. Arcs inside groups are not prescribed. Each vertex of the prescribed graph wins and loses m times, so the prescribed edges contribute zero skew score, and remove at most 2m incident edges from the completion graph.

On the remaining undirected graph, prescribe the original skew score b_v=2S_v−(n−1). The parity condition is unchanged. For a subset U with u≤n/2 vertices, the original complete cut has u(n−u) edges and loses at most 2m u, so the remaining cut is strictly larger than B u≥|Σ_(v∈U)b_v|. Complements cover larger sets. These are the integral orientation-flow conditions: assign each free edge one winner, with each vertex's remaining outdegree as its capacity. This supplies one simultaneous completion of all installed blocks. The strict cut inequalities on the full tournament also rule out any directed cut with all arcs in one direction, proving strong connectivity for the entire score fiber.

Within each cyclic block, label each group by Z/m. The m² triples (x,y,x+y), giving one vertex in each group, are all cycles and partition its cross edges into directed triangles. Indeed any two coordinates determine the third. Reversing any t of them, 0≤t≤m², preserves each named score and applies t units of the same root-triangle circulation. The oppositely oriented block allows the negative multiples, and the separate blocks for different triples do not interfere. This proves the full box. The fundamental triangles form an integral basis because their unique edges away from class 0 prescribe every coordinate and conservation fixes every remaining edge.

For the first statement, choose positive rational class weights whose weighted average of the a_i is the half-integer a₀+1/2 (strictly inside their span, so all weights can be positive). Scale them to class sizes nπ_i on even multiples of a denominator, and set S_i=(n−1)/2+a_i−(a₀+1/2). They are integers with exactly the intended differences, the required total n(n−1)/2, and uniformly bounded skew scores. Take m a sufficiently small positive constant times n rounded down. It suffices to reserve 2m binom(k−1,2) vertices at class 0 and 2m(k−2) in each other class. The cut inequality then holds for large n.

## What the gap observer and the moments can genuinely lose

Let g be the number of distinct positive gaps. Project a circulation to the difference histogram by summing its entries of the same positive gap. Write d for the rank of this projection on the circulation space. The dual functions annihilating it are exactly potential differences u_j−u_i that depend only on a_j−a_i, since annihilating every axis means annihilating every root triangle. This is exactly the Freiman-potential correction to the raw gap count.

Choose d root triangles with independent projections. The constructed score fiber has at least (2m²+1)^d distinct increment laws. Conversely each gap count is O(n²), and d independent coordinate reads suffice on its affine image, so there are O(n^(2d)) laws. Thus the sharp exponent **2d** is attained by actual tournaments at one fixed named score vector. For AP classes d=k−2; for a Golomb-ruler score pattern d=binom(k−1,2). Neither assertion relies on abstract independent perturbations of a score histogram being realizable.

If fewer than d fixed rational linear summaries are used, there is an integer circulation whose projections change the full law but annul all those summaries. For fixed level differences, increasing n makes the box contain that integer vector. This applies to fixed finite banks of odd increment moments, not to a bit-complexity claim about encodings into arbitrary real numbers. In particular the AP case genuinely needs k−2 independent moment directions in such a linear description. These are one-step reads; the box does not make the augmented walk Markov.

## Exact small control and archive lenses

For n=48, take four classes of size 12 with scores 22,23,24,25, and m=2. An integral flow completes all 24 installed directed triangles. The six cyclic/anticyclic systems offer 729 literal class-flow tables and 153 distinct gap registers (summing the three axes for all integer coefficients in [−4,4]). This checks the reserve and signs; the theorem is not extrapolation from this finite control.

- [Named collisions at the 3k−4 boundary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19145-L19154) separate a bound on overlap from an actual assignment. Here the Latin square fixes edge-disjoint named triangle sites.
- [Pochhammer fiber fraction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31616-L31617) distinguishes counting or weighting a fiber from determining its shape. We construct a box in one fiber, not a claim about its uniform distribution.
- [Recursive metagraph extension fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62343-L62352) retain the extension constraint before quotienting it. Here integral flow completes the physical score budget before taking the gap projection.
