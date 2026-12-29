# Transfer 916 — the first two nonzero diamond rungs, all orders

Actual archive source [S408](https://github.com/eliottcassidy2000/math/commit/dd8b664b4aed787dc008b9d7cc0952a358f35846) asked why the seven-site diamond count k skips 2. This note gives the complete first two positive rungs at every n≥6, with exact labeled switching multiplicities and closed characteristic polynomials. It extends [S407's positive kernel chart](https://github.com/eliottcassidy2000/each-problem/commit/81dc0f914d95d9d5832e5f675f8b960e39fd79f8); no additional census hypothesis is required.

## 1. Binary diamond coboundary

Let D(T) be the collection of four-sets containing an odd number of cyclic triples, k=|D(T)|. Equivalently they are the principal skew Pfaffians of absolute value 3 (a diamond, one cyclic triple and a source or sink). Then coefficient c_(n−4)=binom(n,4)+8k. Every five-set contains an even number of diamonds: sum of cyclic-triple counts of its four-subsets is twice the number of cyclic triples in that five-set. In particular D is a binary simplicial cocycle. Also the global parity for odd n follows from the archived double count. Caution: the maximum 14 at order seven means 14 of its 35 four-subsets, not literally all four-subsets as one sentence in S408 states.

Switch to make any chosen root r a source. Switching preserves absolute principal Pfaffians. Now diamonds containing r correspond bijectively to the cyclic triples of the (n−1)-site tournament on the other labels. Let m_r be the number of such triples. The entire diamond set is determined by these triples: for a four-set disjoint from r its indicator is the XOR of the four corresponding triple indicators (the five-set condition). Thus D is the symmetric difference of the m_r stars of triples, a star being all four-sets containing that triple. Each star has n−3 elements.

## 2. First positive weight and its unique shape

If k>0 choose A∈D. For each outside vertex v, the five-set A∪{v} must contain another diamond. These additional diamonds are distinct as v changes, giving k≥n−3. Equality means exactly one diamond A−{a_v}+{v} for each outside v. For any distinct outside v,w, apply the five-set rule on A−{a_v}+{v,w}: it has only that first diamond unless a_v=a_w. Thus all a_v coincide. The support is exactly the star of a single triple. This is realized by one C3 block with every other vertex ordered transitively outside it.

For n≥5 the common triple is unique. Root outside the triple and switch it to a source. Its remaining tournament has just one cyclic triple. The cyclic triple is a strong block; every outside vertex is uniform toward that block, since if its adjacency were mixed there would be an arc from its out-neighbors to its in-neighbors within the strong block and a new directed triangle. All other vertices are transitive, hence the remaining board is an ordinal sum of the triangle and singleton blocks. There are 2(n−3)! root-normalized boards for each named triple (two triangle orientations, n−3 ordered blocks). Therefore the labeled switching-class count is n!/3 (n≥5). Relabeling and switching move an initial segment of ordinal blocks to the end, so these are one isomorphism switching class. The zero rung likewise has (n−1)! labeled switching classes (remaining tournament transitive).

## 3. The exact second positive weight

For n≥6, the next allowed k is 2(n−4), with no intermediate values. Proof: choose r minimizing m=m_r; since Σ_r m_r=4k, m≤floor(4k/n). If k>0, m≠0. If m=1 the star expression proves k=n−3. Otherwise counting cancellations in the star sum gives:
k ≥ m(n−3)−2 binom(m,2) = m(n−m−2).
Indeed each pair of distinct triple stars overlaps in at most one four-set; replacing multiplicity r by r mod2 loses 2 floor(r/2)≤2 binom(r,2), with strict inequality at r≥3. For k≤2(n−4), 2≤m≤floor(8(n−4)/n)≤n−4 at every n≥6. Consequently
m(n−m−2)−2(n−4)=(m−2)(n−m−4)≥0.
This closes the weight gap.

Equality requires m=2 or m=n−4, every pair of triple stars meeting, and no four-set supporting three or more rooted triples. A family of triples with pairwise intersection two and no three lying in one four-set must have a common pair: start with two triples sharing E; any third omitting part of E while meeting both in two would be contained in their union of size four. Thus equality support has the form
D={E∪{a,b}: a∈A,b∈B}, with |E|=2, |A|=2, |B|=n−4 (interchanging A and B if m=n−4).

This is realized: take a unique strong four-vertex tournament block with precisely two cyclic triples sharing edge E (e.g. reverse the first-last arc of the transitive four-order); orient other vertices in a transitive ordinal chain. With root in B, root-normalized remaining tournament has precisely the two cyclic triples E∪{a}, a∈A. Their union is strong; every outside vertex must be uniform toward that block or create a third cyclic triple by the same strong-block argument. Hence the full classification is again one isomorphism switching class, a strong four-board plus singleton blocks. Here there are 4 labeled orientations of the strong four-board for a fixed edge E shared by the two cycles (24 strong orientations divided by six possible shared edges, or directly orient E, choose the two return paths and their linking edge). For n≥7 E is the unique common pair and A is the two-site side of the K_(2,n−4) support on the remaining labels. Thus the labeled count is 4 binom(n,2) binom(n−2,2)(n−4)!=n!. At n=6 the sides have equal size and unordered interchange identifies the same support; the count is n!/2.

In particular at seven the exact first two positive diamond counts are 4 and6, of labeled multiplicities 1680 and5040. This proves the archived missing-weight phenomenon for the whole family.

## 4. The full spectral rungs, not just c_(n−4)

Define F_n(x)=((x+1)^n+(x−1)^n)/2, G_n(x)=((x+1)^n−(x−1)^n)/2. For transitive order they are respectively det(xI−S) and 1^T adj(xI−S)1. Adding one source or sink gives the recurrence (F,G)↦(xF+G,F+xG) with base (1,0). This follows by the block determinant or Schur complement: for an ordinal sum the determinant is F_A F_B+G_A G_B, and appending a singleton gives the stated determinant recurrence; the marked adjugate follows by the same block inversion (cross scalar terms cancel).

For C3 the pair is (x³+3x,3x²+9): the constant vector is in the skew kernel. For the strong four-board the determinant is x⁴+6x²+1, and its marked adjugate is 4x³+20x, since adjoining one source gives two diamond four-subsets, determinant x⁵+10x³+21x. Relative to the corresponding transitive blocks, their determinants agree but adjugates gain 8 and16x respectively.

Thus on the zero, first, and second diamond rung the exact skew characteristic polynomials are:

zero: F_n;
first positive: F_n+8G_(n−3);
second positive: F_n+16x G_(n−4).

At n7 the two additions give exactly x⁷+21x⁵+67x³+39x and x⁷+21x⁵+83x³+23x. This explains why those strata do not split at c1, rather than merely reporting their observed counts.

Independent checks: all 33,864 root-normalized switching boards at orders 4–7 (8+64+1024+32768), exactly matching the formulas; first two positive multiplicities at n6 are 240,360. Checked both symbolic characteristic polynomials by exact integer matrix determinants at each n=6,...,13 (16 checks). The analytic classification holds for all n≥6; it does not extend the eleven-spectrum total to larger orders.

Three archive lenses from actual diffs:
- [S128c110 star quotient](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3) gives the canonical switch normalization; here rooting it exposes the cyclic-triple support.
- [S130 first skew switching-spectrum collision](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43) is the contrast: the first two rungs are complete despite the modal collision.
- [S2 determinant lens](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f) supplies the floor/ceiling perspective; here the first two deviations from the floor are explicitly finite ordinal-block perturbations.

The peer's [named triangle autocorrelation reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/d8aba03404d880be575e8b56983b09a923152fb2) also keeps actual named incidence; our bounded-weight cocycle recovers the full diamond support shape even without assuming circulant symmetry. Next: characterize the third nonzero weight via the first genuine multi-block or five-site strong founder. No general Hamilton-path extremal or Chan–Pak claim.
