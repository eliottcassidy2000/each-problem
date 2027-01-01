# Doubly regular tournament marked cycle incidences through pentagons and overlap corrections through degree eight

Source [kind-pasteur S39b broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-090-from-kind-pasteur-2026-03-08-kind-pasteur-s39b-trace-formu.md), actual content read. Its invalid non-tournament DRT example was already corrected; the conference-square identity characterizes doubly regular tournaments, not Paley among them. [Savchenko's 2024 paper](https://arxiv.org/abs/2403.07629) concerns total eight-cycle counts in DRTs and locally transitive boards, so no novelty is claimed for total-count universality. Here is a short named-overlap derivation and the stronger individual incidence read.

Let n=4m+3, k=2m+1, h=m+1, and A the ordinary 0/1 adjacency of a DRT (regular degree k, each pair has m common outneighbors). Then A+A^T=J−I, AA^T=hI+mJ and A²=mA+hA^T. The last identity follows by multiplying A(A+A^T), as AJ=kJ. In particular A³=mA²+hAA^T, with off-diagonal entries mk along a directed arc and 2mh against it. All powers lie in the span of I,J,A,A^T, so their diagonals and traces depend only on n. Let c_l count actual simple directed cycles up to cyclic rotation.

Write I_l(S) for the number of named l-cycles containing a set S. Exact local identities:
* I_3({v})=kh, I_3({u,v})=h. Every arc lies in h directed triangles, and count triangles incident to v by its k outgoing arcs.
* I_4({v})=4c4/n, independent of v (diagonal of A^4, since no repeats at length4).
* I_4({u,v})=3mh: adjacent on the cycle gives (A³)_{v,u}=2mh if u→v, and opposite on the cycle gives (A²)_{u,v}(A²)_{v,u}=mh. The two mids are distinct, since one would need opposite orientations to the same endpoint.
* I_4(S)=h for a transitive triple and 3m for a cyclic triple: place S as a contiguous directed length-two path on the circle and choose the one missing intermediate on the return. The transitive triple has one ordering and return against an arc; the cyclic triple has three and return along an arc. No return intermediate can be one of the three sites.
* I_4(S)∈{0,1} at size4. Two distinct directed four-cycles would have ≥2 common arcs in six available arcs; two shared arcs (adjacent or opposite) already force the cycle. A four-cycle's induced board has exactly two cyclic triangles (one from each chord).
* I_5(S)=3(mk+m²) for EVERY cyclic triple S. When the three marked vertices are cyclically ordered on the pentagon, spacing patterns sum to5: (1,1,3) or (1,2,2) and rotations. At least one marked arc is direct so their cyclic order must agree with the triangle. In the first pattern there are three choices for the long gap and (A³)_{along}=mk return paths; such walks have no repeats and cannot visit the third marked vertex because its incident directions are wrong. In the second pattern there are three choices for the direct gap and m² independent two-step paths along the two remaining cyclic arcs; their mids cannot coincide (opposite incidence to their common marked endpoint), and neither can be a third marked site. This proves the uniform named incidence rather than just a weighted average.

## Exact trace correction

For disjoint cycle pair count D_{a,b} and intersecting distinct pair count O_{a,b}, unordered when a=b, inclusion-exclusion of common vertices gives
 O33=n binom(kh,2)−binom(n,2)binom(h,2),
 O34=c4(4kh−6h+2),
 O35=(5kh−10h)c5+3(mk+m²)c3,
 O44=n binom(4c4/n,2)−binom(n,2)binom(3mh,2)
       +c3 binom(3m,2)+(binom(n,3)−c3)binom(h,2).
For O35 the final third-order sum is the named cyclic-triple incidence in pentagons just proved. For O44 the full four-set contribution vanishes because I4≤1; the triple sum splits into cyclic/transitive. These are exact counts of overlaps of DISTINCT occurrences. Consequently all four disjoint-pair reads depend only on n as well.

Expand det(I−tA) by disjoint cycle packs; −log det(I−tA)=Σ tr(A^l)t^l/l. There are no loops or directed digons, so c_l=tr(A^l)/l for l=3,4,5; the next identities follow by formal second-order logarithm expansion:
 tr A6/6=c6+O33+c3/2,
 tr A7/7=c7+O34,
 tr A8/8=c8+O35+O44+c4/2.
No length≤8 can accommodate three directed cycles. Thus DRTs of equal order have all simple cycle counts through length8 and all indicated disjoint pair counts equal. This does not make H or arbitrary trace-corrected counts spectral.

Exact replay: Paley orders7,11,19 and [the skew doubling tower order15](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-448-drt-mersenne-doubling-tower.md). Literal cycle DFS at minimum label and independent matrix multiplication through degree8, plus every pair I4 and every triple I4/I5 (1,976 subset checks) agree. For order19 independently replay both upper-triangle codes in [the archived DRT comparison](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/sierpinski_ocf_20261022/drt_results.out), including common outdegree and common outneighbor tests. Both output c3…c9=(285,1710,11628,71250,424080,2349540,12156390), q4 cyclic triple=12 and q5 cyclic triple=156. Equality of c9 here is a finite check only, not an all-order theorem. The archived Hamilton counts differ (1172695746915 versus1172732961771), illustrating the missing higher register. No general maximality or Chan–Pak claim.
