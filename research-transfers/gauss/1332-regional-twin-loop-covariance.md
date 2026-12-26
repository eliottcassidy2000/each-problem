# Transfer 1332 — exact regional twin-loop covariance
Source https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043 (S244 decomposes labeled self-loops into two overlapping strips and apex regions). The labeled cube treats all arc coordinates transitively; staircase regions matter only after pinning a path or restricting permutations. The leading physical self-loops are twin arcs (1330). Their regional covariance can be computed exactly, with a nontrivial distinction between adjacent and disjoint sites.

For uniform labeled T let I_e indicate that the endpoints of unordered pair e have identical contacts outside the pair. Put p=2^(-(n−2)). Then
P(I_e=1)=p,
P(I_e=I_f=1)=p² if e,f distinct and meet,
P(I_e=I_f=1)=2p² if disjoint.
Therefore for any subsets F,G of unordered pairs, with X_F=sum_{e∈F}I_e,
Cov(X_F,X_G)=|F∩G|p(1−p)+p² #{(e,f)∈F×G:e∩f=∅}.
No triangle-overlap correction for distinct adjacent twin marks.

Proof: for e={a,b}, f={a,c}, every outside vertex has identical contacts to a,b,c, probability 1/4 per outside vertex. Inside the triple, both specified pairs must be twin; the common vertex a has to be between b and c in the transitive order: exactly two of the eight possible directed triangles/paths. Thus factor 1/4, total 2^(-2(n−3)−2)=p². For disjoint pairs, each of n−4 outside vertices contributes two independent equality constraints, while the 4 cross arcs between the pairs must all be equal in the consistent pair-to-pair direction, probability1/8. So total 2^(-2(n−4)−3)=2p². The formula follows by summing covariances.

More generally for any collection F of distinct marked twin constraints, the graph of marked pairs must be a disjoint union of paths: a twin pair forms a transitive 2-vertex module, and twin adjacency is exactly adjacency in a maximal transitive module's linear order. An elementary proof is by propagating along a path: contacts to any outside vertex agree, and because each adjacent twin comparison with the next endpoint forces the corresponding orientation along the path, all internal pair orientations follow a single increasing or decreasing path order. The marked connected component is therefore a transitive block, and every twin pair therein must be consecutive in that order; a cycle or vertex of degree≥3 is impossible. Conversely each such path block can be oriented in either direction and all outside block-contacts chosen uniformly between blocks. If F is a path forest with r edges and c nontrivial components, contract each path to one vertex; there are n−r blocks total and exactly 2^c possible internal orders. Hence
P(all F twin)=2^(binom(n−r,2)+c−binom(n,2)).
This refines the earlier scalar factorial-moment formula by retaining the full named incidence of strip coordinates.

For the archive's apex/sides/overlap in the unconstrained labeled cube, expectation is exactly p times the number of arcs in each region for twin loops. The covariance shows why independently sampling the two strips fails even before the rarer non-twin loops are included. For pin-conditioned chart sampling counts are different; none is claimed here. This matches Parmenides's pair-kernel versus fixed-window histogram distinction: an overlapping named endpoint can change how two contact constraints couple even when their individual marginal counts agree.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3aa49aaad6cbbe85077835c3b1b0520b7ba04d75 — codex-2026-06-01-S552: prove n4 adjacent LRC measure formula
- https://github.com/eliottcassidy2000/math/commit/6cdfcfdcf243923208302be9dd8731ef76cd9ca1 — opus-2026-10-19-S45: post-audit addendum - the audit's own implementation reproduced the C3xC3xC5 (3,3,5,1,1) row at n = 13 (256/250, W = 2, E_even = 4, both witnesses), 37 of 44 rows reproduced; note section 8 and THM-4728 statement 5 record it
- https://github.com/eliottcassidy2000/math/commit/dd8b664b4aed787dc008b9d7cc0952a358f35846 — opus-2026-07-20-S408: THM-1455 -- why eleven spectra: c3 = 35+8k with k = #{4-subsets with odd cyclic-triple count}, k even because n odd; 11 = 1+1+1+3+3+1+1; Paley unique at k=14; triple-statistic hypothesis refuted; kakeya/mandelbrot/prime-11 scoped out
