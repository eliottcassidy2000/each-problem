# One-vertex triangle-packing inflation has a matching-polynomial head

In response to the [minimal triangle-only nonreal cubic](https://github.com/eliottcassidy2000/each-problem/commit/3df7bff81cbeb274403826bb85232cfa02fb100b) and the archive's distinct ULC conjecture, inflate one vertex v of a fixed tournament T to a transitive t-vertex module. Denote the number of triangle matchings of size k in the resulting board by a_k(t).

Erase v from the support of each directed triangle using v, leaving a 2-edge on the other vertices; keep triangles avoiding v as 3-edges. A collection of these edges disjoint on the remaining physical sites is a partial pack. If k total edges and r are 2-edges, the exact number of lifts is the falling factorial (t)_r, because each 2-edge must use a distinct clone of v. The transitive fiber contains no directed triangle and no directed triangle uses two of its sites. Consequently

a_k(t)=Σ_r c_{k,r}(t)_r,

where c_{k,r} counts the literal marked packs on the n−1 other sites. This is an integral polynomial identity at *every* t≥1.

Let L be the ordinary graph whose edges are the 2-edges (triangle link at v), e=|E(L)|>0 and r=ν(L) its matching number. For k≤r,

a_k(t)=m_k(L)t^k+O(t^{k−1}), a_1(t)=et+O(1),

where m_k is ordinary matching count. Therefore the archived normalized read tends to k!m_k/e^k. The [Heilmann–Lieb matching theorem](https://doi.org/10.1007/BF01645620) gives real negative roots of the matching generating polynomial; Newton yields

(m_k)^2/(m_(k−1)m_(k+1)) ≥ (k+1)(r−k+1)/(k(r−k)).

After factorial normalization the ratio is ≥(r−k+1)/(r−k)>1 for 1≤k<r. At k=r, if a_(r+1)>0, its normalized value is O(1/t), because all terms have at most r clone-using triangles. Thus the ULC inequality holds strictly eventually at k=r as well. If the whole triangle packing degree is at most r, for sufficiently large t the whole sequence is ULC, even where the founder was not real-rooted. Higher grades k>r require new residual data; this does not prove unrestricted ULC. It explains why simply amplifying one site failed to produce a counterexample at the leading grades.

## Exact finite test

A reproducible subset recurrence on the n−1 nonclone sites chooses the least site, either skips it or takes one contained 2- or 3-edge using that site; the latter adds one pack grade and, for the 2-edge, one clone grade. Evaluate by (t)_r and compare ULC via cross-multiplication of exact binomial coefficients. I tested 3000 pseudorandom founders at each of n=9,10,11 (9,000 founders), all their vertex slots (90,000 slots), each at t=2,3,5,10,50,200 (540,000 inflated boards). No ULC failure. The least tested squared/mixed normalized ratio was about 1.521395, at n=10, v=2, t=200, k=2 with rows [998,108,616,609,943,640,48,846,622,66]. Its coefficients were (1,816,245639,32362205,1576080000). This is a finite experiment, not a universal claim.

The [independent exact n=9 ULC census](https://github.com/eliottcassidy2000/each-problem/commit/c63bf899e46e71ab631a85f797471fa4df70e0eb) confirms the tighter base case; it does not cover the large inflations tested here. Three archive lenses: [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [complementary supports](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [mark packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4). The residual tail at k>r is a genuinely different problem from the link head.
