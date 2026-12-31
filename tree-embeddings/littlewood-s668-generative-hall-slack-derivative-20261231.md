# S668: generative outer leaf extension by exact Hall-slack derivatives

Source: [actual S668 colored finite-tree implementation](https://github.com/eliottcassidy2000/math/blob/ebe16aba82372fb40070a562708bd5788bc469c2/04-computation/outer_extension_usability_friedman_s668.py). It tests whether a tree contains the homeomorphic color chain 0→1→2 and reports no mixed fibers for the small embedding profile. Because its small probe bank includes all trees of size at most three and is evaluated on the **extended** tree, it includes the target itself; this separation is automatic. A useful extension theorem instead must predict the new profile from retained PRE-extension data and a named physical attachment, without recomputing the whole extended downset.

Use exactly the source embedding convention: vertex colors agree, and the different children of each pattern node must embed somewhere in mutually distinct immediate descendant branches of the target image. The root may be embedded anywhere. Trees are finite, unordered and rooted.

## Exact pre-extension register and update law

Fix any finite colored rooted pattern P. For every pattern node q (viewed as the pattern subtree rooted there) and each target vertex z, record A_q(z) indicating an embedding rooted at z, and H_q(z) indicating an embedding anywhere in the subtree of z. The latter equals A_q(z) OR any child H_q. Store the corresponding count of children with H_q true so this OR does not require re-scanning high-degree nodes.

Give the d children q_1,...,q_d of q distinct occurrence labels (even identical pattern subtrees occupy different labels). For each immediate branch b of z define mask M_b={i:H_{q_i}(b)=true}. Then by bipartite Hall, A_q(z) holds iff the root colors match and
h_X(z,q)=#{branches b with M_b intersecting X}−|X| >=0 for every subset X of {1,...,d}.

When adding a single colored leaf, only its ancestor path can change A,H. At every existing ancestor exactly one branch mask grows M⊆M'; at the direct parent treat the new branch as an initially empty mask. For every X, the exact Hall-slack derivative is

h'_X−h_X=1 if M∩X=empty and M'∩X≠empty, else 0.

Proof: every unchanged branch contributes identically; the one affected branch contributes an extra unit precisely when it starts hitting X. The masks are monotone because adding a leaf cannot destroy an existing embedding. Thus:
* A previously feasible matching remains feasible.
* If min_X h_X<=−2, this one-branch update cannot fix the matching.
* If min_X h_X=−1, the matching becomes feasible exactly when every currently deficient subset gains a hit.
Root colors are separately unchanged. The anywhere flag follows by updating the maintained child count and the root flag.

Initialize a new leaf by A_q=H_q true exactly when q is a leaf of matching color. Process the named ancestor path bottom-up, maintaining child counts, local masks and Hall-slack counters. This gives a **generative** exact rule for arbitrary target height or degree. For fixed pattern, time per extension is O(height × sum_q (deg(q)+1)2^deg(q)) arithmetic/bit operations using stored counters and masks; height can be taken as number of vertices on the attachment path plus the new vertex. No global post-extension embedding-profile recomputation is needed. Space per existing targeted node is bounded by pattern-size-dependent mask/counter storage, with child flags retained. A finite family of patterns uses the corresponding union of subtree registers.

## Why an unmarked downset plus path colors fails

Take a base tree with root color2 and two child color0 nodes. One of those has a single color1 child; the other a single color0 child. Consider pattern P having a color0 root and two distinct child leaves of colors1 and2. The base lacks P. Attach a color2 leaf to either of the two child0 nodes. Both operations have exactly the same parent color path (2,0), parent degree1, new color2 and indeed **the entire same before-tree embedding profile**, because they act on the same base. Yet the first creates P and the second does not. The difference is the sibling branch mask: one has a color1 branch ready and the other does not. This proves that the archived address alone, even paired with a complete unmarked pre-extension profile, cannot be generative for arbitrary branching patterns.

For a chain pattern with color word w of length k, the smaller generative solution is the subsequence prefix automaton. For each root-to-vertex path store the length of the longest prefix of w greedily matched as an ordered subsequence; appending a leaf updates it by at most one, and the global existing-pattern flag is OR of final states. Starting from the empty word, k+1 states are minimal for deterministic recognition under arbitrary word extensions: prefix states i<j are distinguished by appending the remaining k-j letters of w, which completes j but cannot complete i. Thus the exact S668 chain toy can be predicted by its parent path state and a global pre-existing flag without any post-extension probe. This minimality is for the chain word-recognition automaton, not for arbitrary whole-tree summary systems.

## Exact small replays

Generated all 303 three-color rooted unordered trees of sizes 1 through4 by successive leaf insertion and canonical recursive child sorting, matching the source count. Used independent literal child-branch matching recursion for embeddings:
* 91,809 (pattern,target) pairs through four sites: every Hall slack criterion agrees.
* 141,804 tests on every named leaf addition (three colors) to bases through three sites against patterns through four sites: exact one-branch slack derivative agrees with recomputed root embedding, including 1,224 new root embeddings.
* The two different attachments of the displayed same base satisfy the required color path and degree keys and give opposite answers.

Replay recipe: for every tree pair, form one branch mask per target child by recursive anywhere embedding, compare all subset slacks against brute distinct-child matching; after leaf insertion update only the branch on the attachment path, compare derivative slacks and the recomputed matching. Independent arithmetic-bridges review confirmed the matching reduction, critical deficit rule, chain case, complexity and same-base counterexample.

Three archive lenses: [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [sharp regular-tournament root sunflower theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/c13ecb92668b0467364d48fe61a3d518f774cf81) also translates named branches into Hall defects; the [owner-period obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/319852091eddc5b134cc5a9bf38d966da8c79d41) shows why a modular owner flag cannot stand in for an analogous generative physical register. This is an ordinary finite algorithmic theorem, not a new statement of Friedman's large-cardinal, bad-sequence, or independence results.