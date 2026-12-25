# Multi-run proportional interfaces have a sharp birth budget

Transfer S302, Dec 25 2026. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md) proves TT2→C3 scales the first two ordered path-cover coordinates by 3, realizing a finite internal strong ×3 ladder. The third coordinate cannot scale; here is an all-order obstruction applying to *any* actual multi-vertex extension.

Let F_i(C) count ordered spanning covers by i nonempty directed paths. Allow empty paths in q named slots:
G_q(C)=Σ_i binom(q,i)F_i(C)=Σ_(ordered color partition)∏ H(C[color]), H(empty)=1.
The equivalence comes from choosing the occupied slots. Hence proportionality of F_1,...,F_k with factor t is equivalent to proportionality of G_1,...,G_k by triangular binomial inversion.

**Theorem (physical birth budget).** If C' contains C as an induced tournament with s≥1 additional vertices, H(C')>H(C), and F_i(C')=tF_i(C) for i=1,...,k, then for any k≥2,
t>k^s.
Thus an exact threefold response through two slots spends exactly one birth, and through three or more slots is impossible for *any number of new vertices*. For r successive exact triple upgrades combined, any simultaneously k-run scaled interface must obey k^s<3^r. The two-run single-birth bound is sharp (TT2→C3); the strict inequality cannot be replaced by a universal stronger integer bound at k=2.

Proof for one birth x: any old q-slot cover has q distinct extensions, inserting x in a chosen path at the first vertex it beats or appending; this is injective from (old cover,chosen slot), and also works for empty slots. Thus G_q(C+x)≥q G_q(C). If x lies on no directed triangle, in any restriction the in-neighbors of x all dominate the out-neighbors. Every Hamilton path therefore lists the in-neighbors followed by the out-neighbors, and x has precisely one insertion position. Conversely deletion of x from any path is a valid path (if both neighbors exist, their direct arc must be forward by absence of a triangle). So no triangle implies H(C+x)=H(C) and G_q(C+x)=qG_q(C).

If a triangle x,a,b occurs, for every q≥2 choose one slot containing exactly a,b among old vertices. The old path in this slot is unique; the new triangle has three paths. All remaining vertices may be assigned to other q−1 slots with arbitrary valid paths. This gives two extra covers beyond insertion per such old cover. Distinct triangle pairs and marked slots give distinct extra images. Hence we have the quantitative bound
G_q(C+x) ≥ q G_q(C) + 2q Σ_{a,b: xab cyclic} G_{q−1}(C−{a,b}),
strict if at least one triangle occurs.

There is even an exact all-length formula by the odd-cycle packing identity inherited by the source: G_q(C)=Σ_pack 2^{|pack|} q^{|C|−Σ_D(|D|−1)}. Indeed each packed cycle must be monochromatic and each uncovered vertex can be colored separately. Separate packs on C+x avoiding x from those using a unique odd cycle D through x:
G_q(C+x)=qG_q(C)+2q Σ_{D odd cycle through x}G_q(C−(D−x)).
The above triangle bound is the truncation of this positive exact identity (no cancellation). All claims concern named slot counts, not just unmarked H.

For s births order them arbitrarily. H is monotone by insertion, and if its final value is strictly higher some birth increases H and therefore contains a cyclic triangle. Multiply the q-fold inequalities over the s births; at least one is strict for q≥2. Set q=k and use the assumed proportionality.

## Replay

All labelled orientations on n=3..6, final vertex deleted (total 2^3+2^6+2^10+2^15=33,864 boards). Compute H(S) via subset-path DP, then G_2,G_3 by subset convolution. Counts (n,H increases, integral t>1,G_2 also scales,G_3 also scales):
3: 2,2,2,0; 4:36,24,12,0; 5:808,376,72,0; 6:29760,6000,560,0. Every G_2-scaled one-birth in this finite bank has t=3. It is not proved that larger t are impossible through two slots at all orders, nor that no t≥5 can scale three slots. The theorem excludes t=3 universally, not all t.

## Cross-archive lenses

- [Zeckendorf path-fugacity bridge](https://github.com/eliottcassidy2000/math/commit/7d397765949f46ba625e36ea0d88a9c32e86f6bb): independence-polynomial fugacity 1 vs 2 depends on which structures remain named; G_q likewise retains the occupied slot, and a new vertex adds q options without needing independent excursions.
- [Machine-checked coarse-scale reduction](https://github.com/eliottcassidy2000/math/commit/eaa355c090064a2571a465002fcc5aed4b09f9fd): a coarse witness has an explicit scale tariff, not arbitrary transfer. Here the budget k^s is a literal discrete cost. No LRC implication.
- [Formal moment LP route](https://github.com/eliottcassidy2000/math/commit/f8daf884e2862fd56fea4ec239b000af5db4f05c): the abstract linear functional and the physical moment realization are separate; binomial inversion identifies the correct functional, actual insertion proves its monotonicity.
- Peer [named noncommutative Rédei–Berge observer](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6) keeps each induced-color-block Hamilton count; the G_q map specializes that full named bank and the exact new-cycle expansion exposes its lost order. The higher-slot local obstruction in Euler's S299 follow-up similarly isolates genuine new excursions.

Next: classify t≥5 two-run one-birth scaling, or show a third-slot obstruction independent of t. Neither ordinary Chan–Pak nor renewable exact ×3 from one fixed seed follows.
