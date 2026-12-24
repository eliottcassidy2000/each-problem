# S6139 — deletion threshold 870 and guaranteed 67 disjoint induced 13-cycles

Pass204, base1437. [Archive packing proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_midpoint61_latin_20261125/PACKINGS.md). Conditional on degree-57 Moore existence. Improves 857-deletion threshold and 66-cycle packing to 870 and 67.

Let S be exactly s=870 deleted sites, x_z=|N(z)∩S|, n=3250, d=57, T=sum_{z∈S}x_z. The exact Moore equation gives sum x_z²=56s+s²-T and sum x_z=57s. For integer l=12, the nonnegative integer parabola f(x)=(x-l)(x-l-1) is at least 56 for x>=20. If t=T/s, the contribution on S is at least s(t-l)(t-l-1) by Jensen (mean may be noninteger). Consequently
56 # {z∉S: x_z>=20}
 <= 56s+s²-(2l+1)57s+(n-s)l(l+1)+s(2lt-t²)
 <= 56s+s²-(2l+1)57s+(n-s)l(l+1)+s l².
For s=870,l=12 the floor of the last numerator divided by 56 is 1114. Hence the set G of surviving vertices touching at most 19 deleted sites has size g>=1266.

We sharpen the old average-degree sufficient test using a mandatory terminal tail. Suppose the induced graph on G is 9-degenerate. Delete vertices in a degeneracy order down to a 144-vertex tail. Each drawn-off vertex removes at most nine edges. Every induced subgraph on m sites in a triangle- and quadrangle-free graph has sum deg²<=m(m-1): each unordered pair is either adjacent or the endpoints of at most one two-edge path, never both. Cauchy gives e<=floor(m sqrt(m-1)/2). At m=144 this is 860 (check squares). Thus e(G)<=9(g-144)+860=9g-436.

The least adjacency eigenvalue -8 gives e(G)>=g(65g/3250-8)/2. For g>=1266 the latter exceeds 9g-436, since 9g - g(g/50-8)/2=13g-g²/100 is decreasing at g>=1266 and equals 430.44 at g=1266. Contradiction. Therefore G has a nonempty subgraph of minimum degree10. Greedily choose the induced ten-edge path there as in the archive: at step k<=9 at most k neighbors forbidden by the old path. The archive [disjoint closure lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_thirteen_20261125/CONTACTS.md) supplies >=40 mutually disjoint added-pair closures; at most 38 meet S because each endpoint has <=19 contacts. Thus an induced 13-cycle survives every 870-deletion set, including all smaller sets by padding.

In particular every 66-cycle packing extends (66*13=858), guaranteeing 67 disjoint induced 13-cycles. By the archive's sharp strong-block minimum, coherently directing these cycles forces minimum 625^67 Hamilton paths over all completions with only the cycle edges constrained. The next 67-cycle packing uses 871 sites; it is not yet covered by this estimate. At s=871 the same method yields g>=1258 and the gap 528.36, greater than the tail saving436. This explains the exact next bottleneck.

## Three archive roots and interdisciplinary link
- S6136 all-size transvection: the same pair-count budget converts local girth into a global restriction, here a terminal-tail defect rather than a code minimum.
- S6133 Hamilton Walsh modes: once oriented disjoint cycles are selected, product floor and expected Hamilton count still concern different ensembles.
- S6138 HS residual component: a smallest 50-site component saturates the girth-five inequality; the 144-site tail uses this inequality without assuming a Moore subgraph.
- [Euclid's two-page integral crossing graph](https://github.com/eliottcassidy2000/each-problem/commit/341f37352c958eb1450decf7944b98fc1580eadc) exploits a surviving seam after local differences; our tail similarly extracts a finite remainder that a coarse degree moment hides. Not an equality of kernels.

All count arithmetic exact; no assertion about existence of degree57 Moore graph.
