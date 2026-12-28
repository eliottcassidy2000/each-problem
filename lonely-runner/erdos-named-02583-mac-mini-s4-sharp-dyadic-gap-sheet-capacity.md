# Transfer 301 — sharp physical sheet capacity across a dyadic valuation gap

Source index 2583, mac-mini:2026-06-29:S4, [source](https://github.com/eliottcassidy2000/math/commit/66c9e21c09050c608929d23b2bd96c76585e9bbf). Read THM-580, the reflection/descent distinction, and its stated open per-level correlation bound. This is a scoped new theorem, not a proof of LRC14. The source's product is exact wherever its denominators are positive; this does not itself prove those factors positive. Doubling is a degree-two map, not an involution.

## Exact pointwise theorem

Let A_h(S)={t mod 1: ||st||>=h for every s in S}, m_h its measure, 0<h<1/2. Let O comprise k distinct positive odd speeds and let S=O union D E, D=2^g, g>=1. In the fiber of u=Dt mod 1, each o in O permutes the D translated grid points (u+j)/D, j=0,...,D-1. Its open danger arc has length 2h, so it eliminates at most L=ceil(2hD) points. Consequently
[
 M_O(u)=#{j: (u+j)/Din A_h(O)}ge max(0,D-kL).
]
Disintegration yields m_h(S)=D^{-1} integral_{A_h(E)} M_O(u) du, hence m_h(S)>=max(0,1-kL/D)m_h(E). When m_h(O),m_h(E)>0, the normalized THM-580 gap factor is at least max(0,1-kL/D)/m_h(O). The induction doesn't need independence, binomial moments or bounded speed ratios.

Sharpness of the *pointwise* bound whenever 2hD is not an integer: fix irrational u, and choose speeds o congruent to 1 mod D. Their phases ou modulo D, as o increases in progression 1+D l, are dense. Each possible consecutive cyclic block of L grid sites is the danger set on an open phase interval of length 2hD-L+1. Place k such blocks end-to-end cyclically. They cover min(D,kL) sites. Density supplies distinct odd o for all the blocks. Strict conditions hold on an open neighborhood of u. This proves the exact minimax over O,u (even over a positive-measure fiber interval), not sharpness of the integrated bound for an actual E.

## At h=1/14: exact phase correction and explicit rational witnesses

Write D/7=q+r, q=floor(D/7), r in {1/7,2/7,4/7}. The number eliminated by one odd o is q + 1[||ou-q/2||<r/2]. Indeed integers in the open interval (-D/14-ou,D/14-ou) have q or q+1 elements; q+1 occurs when the center is within r/2 of the midpoint of q+1 consecutive integers. This exact phase flag incorporates the two possible centers 0 and 1/2. The set of high flags has measure r individually, but the joint flags need not be independent. Thus for any measurable downstream set B of mass b,
  integral_B M_O >= max(0, (D-kq)b - sum_o measure(B intersect high_o)).
In particular >= max(0,(D-kq)b-k min(b,r)). The physical formula is stronger than a mean-only certificate.

For a rational sharpness replay, set P=14D+1, u=1/P. For each desired block start s, choose o=1+D a (0<=a<P) making o/P modulo D closest to -s-(L-1)/2. Grid spacing D/P<1/14 and the nearest phase error is <1/28; the half-width margin is r/2>=1/14. Thus the designated block, and exactly that block, is eliminated. If labels repeat, add DP repeatedly, which preserves phase and residue. All labels remain distinct and positive. This rational certificate is constructive, without a density hypothesis.

Maximum k allowing a strictly positive universal fiber multiplier:
| gap g | D | L | k_max |
|---:|---:|---:|---:|
|1|2|1|1|
|2|4|1|3|
|3|8|2|3|
|4|16|3|5|
|5|32|5|6|
|>=6|2^g|ceil(D/7)|6|

For g>=5, 6ceil(D/7)<D (check D=32, then D>=64 by 6D/7+6<D). For any g, seven odd speeds can exhaust the grid. Six at g=5 leave at least two of 32 lifts, and the rational example O={13473,11233,8993,6721,4481,2241}, P=449, attains exactly two. Six at g=4 can exhaust all lifts: O={3377,2705,2017,1345,673,1}, P=225. Gap g=2 admits three odd speeds at all points, compared with one at g=1. These are exact capacity cutoffs independent of absolute height.

## Iterate only occupied levels

Let occupied valuations v_0<...<v_d, O_i the odd cores at each v_i, k_i their sizes. Remove the initial common factor. For each i<d apply the theorem with D_i=2^{v_{i+1}-v_i}. If k_i ceil(D_i/7)<D_i at all nonterminal levels, then
  m_{1/14}(S) >= m_{1/14}(O_d) product_{i<d}(1-k_i ceil(D_i/7)/D_i)>0.
The last all-odd core is safe near 1/4,3/4 (explicit lower bound 5/(7 max O_d)); if k_d<=6 it also has uniform union bound 1-k_d/7. This generalizes the single odd per level result to arbitrary blocks satisfying the table. Empty levels do not have to be paid one at a time. It does not establish that all physical speed sets have a sufficient dyadic separation, and pointwise zeros outside this class do not establish a zero integrated safe measure.

## Exact replay

```python
for g in range(1,11):
 D=2**g; P=14*D+1; L=(D+6)//7
 for k in range(1,8):
  O=[]
  for i in range(k):
   s=(i*L)%D
   # minimize circular phase distance using integer units 1/(2P)
   target=(-2*P*s-P*(L-1))%(2*P*D)
   def cost(a):
    v=(2*(1+D*a)-target)%(2*P*D)
    return min(v,2*P*D-v)
   o=1+D*min(range(P),key=cost)
   while o in O: o+=D*P
   O.append(o)
  B=[any(14*min(r,D*P-r)<D*P for o in O for r in [(o*(1+j*P))%(D*P)]) for j in range(D)]
  assert B.count(False)==max(0,D-k*L)
```
Independent grid evaluation of all 70 constructions counted 57,288 literal speed/lift tests.

## Cross-source transfer and limitations

* [S194 Farey cell integration](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d): preserve literal breakpoint cells before taking moments. Here the high-flag boundary supplies the exact breakpoints for integration over B.
* [S25 deletion-contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out): compress empty/spectator stages without dropping a conflicting named constraint; valuation gaps compress to one fiber, not an independence assumption.
* [S64 finite value gaps beyond congruences](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): distinct realizability vs arithmetic tests. Here the nominal bound is actually attained by physical odd labels, so a count-only improvement cannot work even with the fixed residue 1 mod D.
* [Gauss's exact two-sheet fold](https://github.com/eliottcassidy2000/each-problem/commit/d3ab03926606baa0b0156f8ebfacdecd61861684) is g=1,k=1; the gap version replaces repeated dyadic averaging by one finite-grid operator. The separate peer ratio-seven conditional floor concerns septimal rather than dyadic fibers.

Next: determine whether a downstream A_h(E) can concentrate near the zero-sheet phase region sufficiently to invalidate a uniform ratio, for a bounded number of E speeds. Named high-flag correlations or actual interval geometry are required beyond the table.
