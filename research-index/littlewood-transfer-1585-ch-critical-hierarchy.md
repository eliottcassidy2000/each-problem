# Transfer 1585 — prime critical-girth rigidity and an infinite composite hierarchy

Source: [Codex S358 Caccetta-Haggkvist return residue](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60154), actual index 1321/raw 1322; [source reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/caccetta-haggkvist-return-residue.md). The archived cyclic census reports both interval and noninterval tight sets and asks for a subgroup quotient mechanism. The following gives prime critical-case rigidity, plus an infinite explicitly counted noninterval composite hierarchy with zero growth slack. It is not a proof of the general CH conjecture.

## 1. Prime critical slack and rigidity

Let A⊂Z/pZ omit zero, with p prime and 2≤d=|A|≤p/3. The Cayley girth is the least nonempty zero-sum word length in A (a shortest such word cannot repeat an intermediate vertex). Set g=ceil(p/d), and assume the girth equals g. Thus g≥4. Put B=A∪{0}, r=p−(g−1)d, with 1≤r≤d.

Since no nonempty word of length ≤g−1 sums to zero, (g−2)B is disjoint from −A. In particular |(g−2)B|≤p−d. By Cauchy–Davenport, growth by addition of B increases cardinality by at least d as long as the sumset does not fill the group. All jB for j≤g−2 are contained in the last, proper sumset. Therefore

j d+1 ≤ |jB| ≤ p−d−(g−2−j)d = j d+r,
for 1≤j≤g−2.

The slack is at most r−1 at every such rung. In the balanced case p=d(g−1)+1 (r=1), |2B|=2d+1≤p−2. [Vosper's critical-pair theorem](https://doi.org/10.1112/jlms/s1-31.2.200) applied to (B,B) implies B is an arithmetic progression with nonzero step. Zero must be an endpoint, because if interior, its two adjacent progression elements give a directed 2-cycle. Thus after a unit multiplication A={1,...,d} exactly. Conversely this interval has girth g by ordinary positive sum bounds and a length-g word summing to p. So in the critical balanced prime case **there are no other tight unit classes**. The classical Cauchy–Davenport inequality and Vosper's inverse theorem are used here in their standard prime-group scope; e.g. [Hamidoune, Some addition theorems of group theory with applications to graph theory](https://doi.org/10.4153/CJM-1970-136-7) records both.

## 2. Exact subgroup transport construction on composite cyclic groups

Let G be a finite cyclic group, H a subgroup, and Q=G/H. Choose zero-free connection sets A_H⊂H and A_Q⊂Q, each nonempty, and let A=A_H∪π^{-1}(A_Q) (all external cosets completely filled). Write B_H=A_H∪{0}, B_Q=A_Q∪{0}, B=A∪{0}.

Then |A|=d_H+|H|d_Q. For a zero-sum word in A, either every letter is from H, requiring g_H letters, or its nonempty external subsequence projects to a zero-sum word in A_Q, requiring at least g_Q letters. Conversely an H return is present, and a shortest quotient return lifts by adjusting the last full coset letter to cancel the sum in H. Hence **g(A)=min(g_H,g_Q)** exactly.

For every j<min(g_H,g_Q), the zero quotient fiber of jB is precisely jB_H: a nontrivial external quotient zero sum is impossible. Every other point of jB_Q lifts to an entire H-coset, because some external letter occurs and can be varied freely inside its coset. Therefore the exact pre-return growth is

|jB|=(|jB_Q|−1)|H|+|jB_H|.

If both input graphs are balanced with the same girth g, namely |H|=d_H(g−1)+1, |Q|=d_Q(g−1)+1, and |jB_i|=j d_i+1 before return, multiplying the size equalities gives |G|=|A|(g−1)+1. The growth law yields |jB|=j|A|+1 for j<g. Thus this construction preserves both tight CH girth and zero slack at every pre-return rung. It need not look like one interval in the ambient cyclic coordinates.

## 3. Explicit arbitrarily deep noninterval families

Fix integer g≥4 and depth s≥2, ambient n=g^s. For each i=0,...,s−1 choose c_i a unit modulo g. Define A to consist of all nonzero x mod g^s whose least significant nonzero base-g digit (at position i) equals c_i. In other words each layer is the full inverse image of one nonzero unit of a Z/g quotient in the nested chain. Iterating the construction with the one-step directed g-cycle in every factor gives

d=(g^s−1)/(g−1), girth g=ceil(n/d), and |j(A∪{0})|=j d+1 for every 1≤j<g.

There are exactly φ(g)^s distinct such connection sets. Unit multiplication mod g^s preserves the position of the first nonzero digit and multiplies that digit by the common reduction of the unit mod g; every unit mod g lifts and acts freely diagonally on the c_i. Thus there are exactly φ(g)^(s−1) unit-equivalence classes within this family. None is a unit interval for s≥2: its selected nonzero residue mod g contains g^(s−1) elements, whereas any length-d unit progression has at most ceil(d/g) entries per residue class mod g, strictly smaller.

For depth 2, n=g², d=g+1, the set is one entirely filled nonzero mod-g unit coset plus one unit-step subgroup element. For g=4 this recovers precisely the four noninterval sets displayed by the small replay at n16,d5 (two unit classes); for g=5 this family supplies sixteen noninterval tight sets at n25,d6. These examples explain why prime-style uniqueness fails even when composite growth has literally zero slack. We do not claim a complete composite inverse theorem from these examples.

## 4. Exact replay and archive synthesis

Independent reviewer PASS. Exhaustive 43,398 prime candidate sets for primes 7,11,13,17,19,23,29, critical divisors d≤6 with d≤(p−1)/3: 216 tight, all unit intervals. Separately 976 hierarchical sets across g=4,...,9, s=2,...,4 with g^s≤1500, checked exact zero-sum return and 5656 zero-slack growth rungs; orbit counts matched formula.

The [source return residue](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/caccetta-haggkvist-return-residue.md) now has a literal hierarchy, analogous to [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [cyclic difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), and [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [peer high-arc-connectivity return vertex](https://github.com/eliottcassidy2000/each-problem/commit/4407f837ec88cfb5232eef426c8ac7e092cba8f3) demonstrates a distinct non-Cayley return architecture: degree volume alone cannot identify the closure geometry.

Open: classify other composite zero-slack tight sets and determine when the near-equality slack r−1 forces a short list of quotient types. No general non-Cayley CH conclusion.
