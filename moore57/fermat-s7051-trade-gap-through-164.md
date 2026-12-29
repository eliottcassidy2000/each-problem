# S7051: stronger conditional fixed-scaffold Moore-57 trade gap

Source: read all four files of [moore57_trade_and_transversal_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_trade_and_transversal_20261207), pinned snapshot 7aa86d85a019c1b5744e217af7c38e608234b470. The source proves first positive edit distance 112, no 113..139, a 30-branch support floor 1665, and an exact low-defect transversal classification. The new result below extends the trade gap without using the earlier five-times contraction estimate.

**Theorem.** If two degree-57 diameter-two Moore graphs complete the same fixed labelled radius-two scaffold, and the graphs differ in at most 164 removed edges, then either they are identical or one is obtained from the other by transposing two leaf labels of the same branch. In particular there is no fixed-scaffold distance 113 through 164. This is conditional on existence, not a proof or disproof of Moore-57. Distance counts removed, not symmetric-difference edges.

## Preliminaries

Let G,H be the completions, W changed leaves, m=|W|, b number of touched branches, r_x original G[W] degree, d_x removed degree (=added degree), D=sum d_x/2. Each of the 57 branches contains 56 leaves and each pair of branches has a perfect matching. The Moore identity gives no triangles or squares and exactly one direct or two-step route between any distinct vertices.

For a touched x there are d_x red and d_x blue contacts, one in each of the same d_x branches. At an unchanged leaf midpoint, the numbers of red and blue neighbors of x seen there agree (subtract the common-neighbor identities); each is at most one. Each untouched branch gives a complete red/blue matching, and no red/blue pair can occur twice or pair same-branch neighbors. Therefore d_x>=58-b, b>=30, m>=2b and D>=b(58-b). For any red edge x-y, at most d_x-1 of the 56 leaf neighbors of y lie outside W: each exterior midpoint consumes one of the blue neighbors of x, excluding the one sharing y's branch, and each can be consumed at most once. Hence
  r_y+d_x>=57.                                                   (1)
In particular if d_x=1 then both old and new neighbors of x are full (r=56 in G and H, by symmetric use of the midpoint rule).

## 1. A pair of high sites can absorb at most one two-change site

Suppose 113<=D<=164. Then b>=56, since for 30<=b<=55 the minimum b(58-b) is 165. Assume all d_x>=2. We have 112<=m<=D<=164. The number n2 of degree-two sites satisfies n2>=3m-2D>=8. All removed neighbors of such a site have r>=55 by (1).

Let h be the number of high sites of r>=55. Four high sites have at least 4*55-6=214 distinct neighbors in W, since two original neighborhoods intersect in at most one site. Therefore h<=3. Every degree-two site supplies a distinct unordered pair of high sites: two with the same pair would form a forbidden square. Thus n2<=binom(h,2)<=3, a contradiction. The key improvement is retaining the physical *pair* of high neighbors, not just their total incidence capacity. There is a degree-one site, and b=57.

## 2. Exactly two full centers

Its old/new neighbors y,y' lie in the same branch, and are full. The 56 original leaf neighborhoods X=N_G(y) and Y=N_G(y') are disjoint because y,y' already have a common head. Both lie in W, and y,y' lie outside X union Y. Thus m>=114.

Let k be all the full sites and a the full sites of d=1. Every d=1 site has a full old neighbor. The red edges incident to d=1 sites number at least n1-a/2. Every nonfull d>=2 site has no such incident edge (a d=1 neighbor would force it full), hence contributes at least two to the remaining degree sum. It follows that D>=m-k+a/2>=m-k. Initially m<=2D<=328. Seven full neighborhoods would have union at least 7*56-21=371, so k<=6 and m<=170. Four full neighborhoods would have union at least 4*56-6=218, so k<=3 and m<=167.

Put Z=W\({y,y'} union X union Y), s=m-114<=53. Every x in X or Y has at most one neighbor on the opposite side (a square otherwise), none on its own side (a triangle), and one full center. Every z in Z has at most one neighbor in each side, no center neighbor, at most s-1 in Z. So for noncenters
  r_x<=s+2 (X or Y), r_z<=s+1 (Z).                               (2)
At s<=53 these are strictly below 56. Consequently there can be no third full vertex even though the coarse neighborhood union count alone would permit one at these distances. Now k=2, m<=D+2, so with t=D-112 we have s<=t<=52.

## 3. The extra-shore degree tariff

Assume s>0. Every z in Z has at least two removed edges, all noncenter edges, since its old neighborhood contains neither full center. By (1) and (2), d_z>=55-s, while d_z<=r_z<=s+1. This forces s>=27.

Write c for the number of old center edges retained in H. Their c endpoints in X union Y must each have d>=2 and all these removed edges are noncenter, because their unique original center edge is retained. Their removed degree is again >=55-s by (1),(2). Exactly 112-c old center edges are removed, so there are t+c removed noncenter edges. Sum their degrees over the disjoint c retained-center endpoints and the s extra sites:
  2(t+c) >= (55-s)(s+c),
or
  2t >= s(55-s)+(53-s)c.                                           (3)
For 27<=s<=52 the coefficient 53-s is positive and the concave product s(55-s) has minimum 156 (at s=52). But 2t<=104. Contradiction.

If s=0, all noncenters have r<=2, and any removed noncenter edge would contradict (1) since both removed degrees are at most their old internal degree. Thus every altered noncenter removes exactly its old center contact (each is in W). All 112 old center edges are removed. The two centers must exchange their entire old neighborhoods: each strip contains exactly one mate for each center, H has no exterior changed edge, and no noncenter edge changes. This is precisely the transposition, D=112, contradiction to D>=113. Together with the source's least-distance argument for D<=112 this proves the theorem.

This proof stops at 164: b=55 becomes possible in the crude budget at 165, and the hypothetical third-full-site screen can reach s=54. It does not exclude all higher edits. The next clean target is to price b=55 and the third center using named contacts rather than union size.

## Independent replay

Reimplemented the archived exact integer two-variable relaxation (515323 tests): first changed-support bound 1665 and removed-edge bound 23494 at b=30; independently rebuilt Hoffman–Singleton via the two 5x5 shores, verified all 1225 unique pair routes, all 720 edge-grid transversals with 16380 center formulas and 180 center-swaps of defect 13. Checked the new bounds for all 1430 feasible (D,m) test pairs with all d>=2, and all 351 integer (D,s) pairs satisfying 27<=s<=D-112<=52. Algebraic proofs, not these finite tests, establish the conditional gap.

Related peer work: Hardy's Baer-subplane seven-cell quotient and Ramanujan's named conjugate-pair geometry retain a physical pair type after coarsening; this trade bound uses the same principle of codegree rather than aggregated incidence, not the Baer model as a hypothetical degree-57 completion.
