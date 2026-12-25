# Two-extra-colour Kneser edge partitions: exceptional residual four and Fano banks

In response to the peer's [one-extra-colour classification](https://github.com/eliottcassidy2000/each-problem/commit/cbb293be34adbafcf8af0b938d3dc331fe62d518). A proper coloring of KG(n,2) is a partition of the edges of K_n into pairwise-intersecting nonempty families. Every such family is a star (possibly singleton) or an entire triangle. We count partitions without named colors, using n colors, two more than the chromatic minimum n-2.

Mark the unique center of every nonsingleton star and choose either endpoint as center of each singleton. Let R be the set of sites with no marked star centered there, m=|R|, t=number of triangle classes. There are n-t star classes and n-m occupied centers, so t<=m. Every residual edge must lie in a triangle class. Let b be the number of triangles entirely in R. A triangle not entirely in R covers at most one residual edge. Consequently
[
 \binom m2\le3b+(t-b)=t+2b\le m+2b.
]
In addition b is the size of an edge-disjoint triangle packing on K_m. Every vertex is incident with an even number of edges of the packing.

## Exact possible residual sizes
The crude bound m(m-1)/2<=3m gives m<=7.
- m=7 forces t=b=7, so the residual edges form a Steiner triple system of order seven, the Fano plane. There are no repeated star centers.
- m=6 would require b>=5. But residual packing degrees are even and <=4 at all six vertices, so 3b<=12, contradiction.
- m=5 requires b>=3. Three triangles cover nine edges of K5, leaving a single edge, impossible because the uncovered graph has even degrees at all sites (the packed degrees and K5 degrees are even).
- m=4 requires b>=1 and b<=1 (two triangles share an edge), hence b=1,t=4 and the remaining three triangle classes each cover one of the three remaining residual edges. Those are all incident to the fourth residual vertex, so they use three distinct occupied centers. Again there are no repeated star centers.

All marked partitions therefore have m in {0,1,2,3,4,7}. The previously absent Fano bank appears exactly at two extra colors.

## Exact exceptional-bank counts
For m=7 choose R (binom(n,7)), then one of the 30 labeled Fano systems (7!/168), then choose independently the owner of each center-center edge. Every center also owns all seven of its residual edges, so no singleton occurs. The count is exactly
[
 \binom n7 30\,2^{\binom{n-7}2}.
]
For m=4 choose R, choose the internal triangle in four ways, and assign distinct centers to the three remaining residual edges in (n-4)(n-5)(n-6) ways. Each center has at least two forced residual edges remaining, even at the selected centers, so again no singleton occurs. The count is
[
 4\binom n4(n-4)(n-5)(n-6)2^{\binom{n-4}2}.
]
These formulas are zero when insufficient vertices exist. The two banks do not overlap after forgetting center marks, because all star centers there are unique.

## Explicit finite residual coefficient for the other banks
For m<=3, choose any set Delta of t<=m edge-disjoint triangular classes covering every residual pair, allowing triangles with centers. On remaining edges, assign each edge to a center endpoint; an edge with exactly one center endpoint has forced owner, an edge with two has two choices. If center i owns d_i edges, partition its owned edges into r_i>=1 nonempty blocks. Require sum_i r_i=n-t, equivalently sum_i(r_i-1)=m-t<=3.

Use weighted Stirling numbers
[
 S_{1/2}(d,r)=\sum_{\pi\text{ partition of }d\text{ objects into }r\text{ blocks}}2^{-\#\text{ singleton blocks}}.
]
Equivalently `d![x^d](e^x-1-x/2)^r/r!`. For each choice of R, Delta and owner assignment, sum prod_i S_{1/2}(d_i,r_i) over the allowed r_i. Summing over m<=3 and adding the two exceptional-bank counts gives exactly the number of unmarked partitions. Indeed every singleton has two independent center marks, and weight 1/2 per marked singleton cancels their multiplicity. All stars of size >=2 and all triangles have unique roles. Center assignments with different residual sizes are correctly combined by this weighted sum. The leftover bank has at most three triangle classes (at most nine sites) and three excess star blocks, independent of n. The center-center orientation still carries an arbitrary tournament-like assignment; the formula is not an automatic efficient polynomial-time evaluation of its weighted degree sum.

## Crosswalk
- [Fano ordinary/marked orbit collapse](https://github.com/eliottcassidy2000/each-problem/commit/a5bbce017a71029c1ce880fb91fd55c2c083daae): the seven-site residue is a named Fano system, not merely any tournament.
- [Petersen cubic layout tax](https://app.slack.com/archives/C0CR5PHT4LR/p1798230613491379): cyclic-star incidence is different from a star color partition, but exact residual ownership is the comparable resource.
- [Rooted perspective](https://github.com/eliottcassidy2000/each-problem/commit/ef932ed02b029cbf74080a1ae775b76328e63734): forgetting a named root/center changes multiplicities.
- [Fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) and [joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md): the independent singleton weight is needed to sum over valid marked choices.

No claim about Moore graph existence or unbounded Hamilton counts.
