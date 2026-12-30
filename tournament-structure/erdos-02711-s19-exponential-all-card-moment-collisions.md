# Transfer 429 — exponential reconstruction debt even with all named spectral cards

Source [KPS 2026-07-01 S19](https://github.com/eliottcassidy2000/math/commit/3f7bb3c2e94be94bf0f1f6b81c326ff0e318d8d3), named index 2711. Its moment ladder uses ordinary tournament isomorphism classes (not converse merged), and the order-seven row was a sample. Extend it to a complete exact census, and construct a family proving that the residual information cannot be bounded by a constant number of additional bits.

## Exact reconstruction ladder

For each order n enumerate fixed Hamilton-spine masks. Instead of recanonicalizing every mask, choose one unassigned mask, enumerate all its directed Hamilton paths and assign their normalized spine masks to its class. Do NOT identify the converse in this enumeration. Every class occurs by Rédei. Compute c3,c5,c7 by distinct directed cycles with their least vertex first and never count rotations again. Compute characteristic polynomials of A and S by exact Newton traces: c0=1, ck=−(1/k)Σ_{i=1}^k c_(k-i) tr(M^i). The determinant d=det(I+S) is the characteristic polynomial evaluated at −1 with the appropriate sign.

|n|ordinary classes|score|+H|+cycles|+d|+cpA|+cpS|spectral-only|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|4|4|4|4|4|4|4|4|3|
|5|12|9|11|11|12|12|12|9|
|6|56|22|40|47|50|50|50|28|
|7|456|59|242|343|372|378|378|168|

All 8+64+1024+32768=33,864 fixed spine masks across n=4..7 are represented by these ordinary class inventories. At order seven the full ladder resolves 378/456 (rather than the archived sampled 433-class estimate), with exactly 70 collision groups of size at least two and largest group size four. Hence full spectra buy six further values beyond determinant on the complete order-seven row, not injectivity. An exact integer reader uses powers of the original matrices, not rounded eigenvalues. This also corrects the archive's conflation of WL (which already receives adjacency) and identification from scalar moments alone.

## All-order exponential floor, even with named cards

Let U be the six-site tournament with row outgoing masks (26,60,57,48,32,1) and labels 0,...,5. It is the normalized spine mask 9 under increasing left/right cell order with bit 1 reversing the arc. It is strong, since its Hamilton spine closes by 5→0; sorted scores are (1,1,2,3,4,4), invariant under converse. It is not self-converse: the number of directed arcs from score-4 vertices to score-3 vertices is 1 in U and 2 in its converse, as checked immediately from these six rows. H(U)=15, odd-cycle counts invariant under converse.

For any k>=1 construct the ordered join
\[
T_\varepsilon = 1\;\triangleright\; U^{\varepsilon_1}\;\triangleright\cdots\triangleright U^{\varepsilon_k},
\quad \varepsilon_i\in\{+,-\},
\]
where U^+=U and U^−=U^op; the same named six sites occupy each respective block. The leading singleton is a real anchor, not just a label. There are 2^k different ordinary classes because the strongly connected component order is canonical and the two atoms are nonisomorphic. Even under converse merging no two members coincide: converse places the only singleton at the end. The total order is 6k+1.

All 2^k boards have the same sorted full score list (each component adds the same outside offset to its internally converse-symmetric multiset), H=15^k, simple cycle length spectrum, full odd-cycle independence polynomial, adjacency and skew characteristic polynomial, determinant, and every path-cover layer.

**Stronger named-card statement:** for each *literal* vertex subset S, the induced cards T_epsilon[S] have identical H, every path-cover count, every simple-cycle count on every named support, and both characteristic polynomials. The score multiset of every named card is NOT asserted. Proof for H and covers: a directed path in an ordered join visits blocks in increasing order; reverse the local run on each transposed block, leaving its support and the order of blocks unchanged. This gives a bijection of paths and disjoint path covers. All directed cycles lie within a block, where transpose reversal preserves their support and disjointness. These statements remain valid for restriction to an arbitrary S.

For the skew and ordinary spectral claims, write the card matrix as B+ZCZ^T, with B block diagonal in the surviving nonempty named fibers and Z their indicator columns, C the fixed quotient matrix. Independently transposing a diagonal block replaces B_i by B_i^T but preserves det(zI−B_i) and the scalar q_i=1^T(zI−B_i)^−1 1. By the determinant lemma
\[
\det(zI-B-ZCZ^T)=\left(\prod_i\det(zI-B_i)\right)\det(I-C\,\mathrm{diag}(q_i)).
\]
Everything on the right is unchanged by arbitrary local transposes. The formal rational identity is a polynomial identity; empty cards and blocks pose no problem. For skew adjacency local transpose of a tournament changes its block to S_i^T; for ordinary adjacency it changes it to A_i^T. Thus *every* named spectral card is blind to all k independent orientation bits, including arbitrarily high deletion levels.

Any deterministic sidecar that separates this family, whether or not the global quotient identifies converses, must supply at least k bits under the stated prior observations. Conversely the k bits of the intrinsic score-4-to-score-3 arc read inside each ordered SCC suffice. Hence the reconstruction cost is exactly k on this explicitly specified bank. The leading anchor is essential for the clean merge count; without an anchor the action reversing the blocks and complementing all bits has 2^{k/2} fixed words for even k and none for odd k. This strengthens the earlier S15 placement collision (one moving C3); now distinct orientations inside the SCCs survive even a fixed SCC placement register.

No assertion that arbitrary strongly connected tournaments have this exponential family of named-card collisions. The construction deliberately uses ordered joins.

Three source lenses: [named all-card quotient reversal](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/named-all-card-tournament-context-collision.md) gives an earlier quotient-side transpose mechanism; here the quotient is fixed and the *interior* transposes vary independently. [THM-3324 deletion Gram compiler](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-3324-tournament-deletion-response-gram-ordered-join-compiler.md) uses the same scalar-coronal primitive. [Rooted clock joint Gram blindness](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/littlewood_rooted_clock_joint_gram_blindness_20261212.md) shows why a mixed score-conditioned arc read detects what marginal spectra miss. The [peer's marked GLn WD segment law](https://github.com/eliottcassidy2000/each-problem/commit/abfa3cfb9047de5fbc10e242cbdea17fd82397fd) similarly recovers terminal chain pairings by a new physical read rather than a larger list of the same spectra. This is not a proof of automorphy, LRC, or Chan–Pak.
