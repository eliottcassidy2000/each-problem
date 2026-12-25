# Erdős 151: graphic budget 23 is closed — signed slice parity and cubic overlap

Dec 25. **The entire specified graphic-budget-23 carrier is now excluded.** Every simple 11-vertex 33-edge graph whose edges are partitioned into eleven edge-disjoint three-edge forests admits a vertex bipartition crossing at least one edge of every forest. This is the remaining budget-23 obstruction from our receiver/graphic matroid program. It is NOT a proof of unrestricted Erdős 151: the reduction is a sufficient certificate framework, not an equivalence for arbitrary graphs.

Prerequisites, all published: [connected reduction](https://github.com/eliottcassidy2000/each-problem/commit/801df2bfe3b3a99b403d55de39c7b860568e3622) and [disconnected exclusion](https://github.com/eliottcassidy2000/math/commit/fcd13f2d4d4bc4515d4f9e18066b872949ddf13f); [all-matching and mixed regular moments](https://github.com/eliottcassidy2000/each-problem/commit/45ea5bbff8eac546be5e1338e608cb1613caebb0); [single nonmatching and two-32 regular bounds](https://github.com/eliottcassidy2000/each-problem/commit/e36b128debede3867a1af33b0f81413aab065137); [every regular tree-menu case](https://github.com/eliottcassidy2000/each-problem/commit/21558e27ff0c38b1df5a530314102a8816d00994); [all degree-four and degree-five nonleaf cases](https://github.com/eliottcassidy2000/each-problem/commit/e9ea82e0c069094a64af991ea373e0bfd9f42db5); and the independently verified five-leaf nested-mask census in our companion note `erdos-151/heraclitus-graphic23-all-irregular-banks-excluded-20261225.md` (same date). Thus only 6-regular graphs with R three-edge menus of shape32 (a two-edge path plus a disjoint edge) and 11−R three-edge matchings (shape222) remain. R=0,1,2 are already closed. Here we close EVERY R≥3.

## 1. Pair overlap wipes out R≥6 and prices R=3,4,5

Consider the set of 462 cuts S of size5 of 11. Let X(S) count menus having no crossing edge. If no serving cut exists then X≥1. Every matching fails on46 such cuts, shape32 fails on42, so the total surplus is
    D=Σ(X−1)=44−4R.
A 6-regular host has cross(S)=30−2e(S)≥10 and ≤23 internal edges. Since each failed menu consumes three internal edges, X≤7. Write
    P=Σ_S binom(X(S),2) = sum over unordered menu pairs of their common bad-cut counts.
Then P ≤(7/2)D. At R=4, D=28, the sharper convex-packing bound is P≤4·binom(7,2)+binom(5,2)=94 (four surplus-six and one surplus-four piles; moving surplus from a smaller to a larger unsaturated pile increases the convex sum).

For two physical menus I,J with supports U,V write s=|U∩V|, p(I,J)=common bad cuts. The exact small pair census below proves
    p(I,J)≥|U|+|V|−7−s.                              (1)
For vertex v let c_v=#shape32 menus whose path has center v. Then 0≤c_v≤3, Σ c_v=R and number of menus touching v is t_v=6−c_v. Hence
    S_total=Σ_pairs s=Σ_v binom(6−c_v,2)
           =165−(11R−Σ c_v²)/2 ≤165−4R.
Summing (1) yields P≥10(66−R)−7·55−S_total≥110−6R.
For R≥6, 110−6R>154−14R=(7/2)D. Contradiction. For R=3,4,5 the respective lower bounds are92,86,80.

## 2. The parity of every five-cut must be odd

Work over F₂ in Boolean variables x_v. A menu's uncut indicator is exactly ∏_(uv in menu)(1+x_u+x_v), interpreted multilinearly (x²=x). Thus F(x)=1+sum of menu indicators is a polynomial of degree≤3. Its restriction to five-shores records exactly the even values of X. We need the elementary distance fact:

**Any nonzero restriction of a Boolean polynomial of degree≤3 to the 5-slice of 11 bits has support at least15.** Proof: a nonconstant function on the slice has different values on some adjacent pair (one chosen element exchanged with an unchosen element). The difference of the two substitutions is a polynomial of degree≤2 on the 4-slice of the remaining nine bits. It is nonzero; each of its nonzero values forces at least one original nonzero value, and these pairs are disjoint. If this difference is nonconstant repeat the swap, obtaining a nonzero degree≤1 function on the 3-slice of seven bits. If it is constant one at either stage the support is already larger. The nonzero affine functions on the final slice have support≥15: for k=0,…,7 coefficients equal to1, the counts of odd/even parity are (0,35),(15,20),(20,15),(19,16),(16,19),(15,20),(20,15),(35,0), respectively, omitting the zero function. This proves the claimed lower bound by two exact differences.

For y=X−1≤6, `binom(X,2)≤(7/2)y`; if y is odd, the inequality improves by at least5/2 (check y=1,3,5). If F is nonzero the parity support lemma gives at least15 odd y, so P≤(7/2)D−37.5. For R=3,4,5 these upper bounds are 74.5,60.5,46.5, contradicting (1). Therefore X(S) is odd for EVERY five-shore. Complementation gives the same on every six-shore. The Boolean polynomial F vanishes identically on both slices.

## 3. Exact cubic slice rigidity: odd R impossible

Write the nonconstant coefficients of F as linear l_v, quadratic q_ij and symmetric cubic c_ijk (distinct indices). For any fixed v, its Boolean derivative vanishes on all five-subsets of the other ten labels: such an assignment and the one with v added lie on the two zero slices. This derivative has degree at most two. Its quadratic coefficients are c_vij. On the five-slice, swapping two pairs independently while holding any other three selected sites fixed gives
    c_via+c_vib+c_vja+c_vjb=0
for every distinct v,i,j,a,b. Indeed the sum across the four cuts cancels all terms except the four cross coefficients. For fixed a,b the difference c_ija+c_ijb is consequently independent of the pair (i,j) outside {a,b} (the graph of pairs connected by changing one endpoint is connected). Write this common difference d_ab. Choosing a common pair outside a,b,c proves d_ab+d_bc=d_ac. There are vertex bits u_i with d_ab=u_a+u_b. The graph of three-sets connected by one swap is also connected, so
    c_ijk = u_i+u_j+u_k+κ
for some constant κ.

For fixed v the quadratic part of the derivative on any five-set is now zero: the constant u_v+κ is counted binom(5,2)=10 times and each selected u_i is counted4 times, all even. Thus l_v+Σ_(i in S)q_vi=0 on all five-subsets. Comparing adjacent five-sets gives every q_vi constant in i≠v and equal to l_v (five odd). Symmetry of q makes every l_v equal. But l_v is t_v mod2, i.e. c_v mod2 (test the unit vector to read the linear coefficient of the menu indicator). If R is odd, all eleven c_v must be odd, forcing R≥11. Contradiction for R=3 or5.

## 4. The sole R=4 case: force the cubic tensor to vanish

Now R=4. All c_v are even and ≤3, so exactly two vertices have c_v=2, all others zero. There are seven matching menus and four shape32 menus. Their separate size-two component edges form a four-cycle: for fixed vertex v, the parity of the sum of X(S) over five-shores containing v is binom(10,4)=210≡0. For a matching menu the number of such bad cuts is20 if v is in its support and22 otherwise. For shape32 it is16 on the three-site component A,21 on the two-site component B, and20 outside the support (coefficient of the whole-component product after retaining v's component). Thus the number b_v of appearances in the separate edges is even for every v. Four distinct simple edges with even degrees necessarily form one four-cycle. In particular four labels have b_v=2.

The actual cubic monomial support of one menu is explicit. A matching has the 8 triples picking one endpoint of each matching edge. A shape32 menu has the 6 triples picking two vertices from its path component and one from the separate edge. This follows by evaluating the monochromatic indicator on subsets of a triple and taking the Boolean Möbius coefficient (only unions of whole components contribute; a whole pair or whole triple cancels the empty term). Hence all 11 menus have 7·8+4·6=80 cubic monomial occurrences before cancellation, and at any vertex the occurrence count is exactly
    4 t_v−b_v=24−4c_v−b_v.
In particular each of the two centers with c_v=2 has occurrence count≤16, and each of the four cycle vertices has count≤22. Every actual nonzero total cubic coefficient must occur in these occurrences.

For any fixed pair i,j, the sum of c_ijk over the other 9 labels is zero: each individual menu contributes an even number to such a pair link (0 or 2). The additive form of c proved above then gives κ=Σ_i u_i. Complementing all u_i and κ does not change c and preserves this relation because there are eleven labels. Assume therefore t=#u_i=1≤5. The possible support sizes of the additive cubic tensor for t=0,…,5 are respectively 0,120,72,80,88,80, by counting triples of the required parity. There are only80 monomial occurrences. Cases t=1,4 impossible by total size. At t=2 a marked u=1 vertex has link weight binom(9,2)=36 >24. At t=3 any u=0 vertex has link weight24 (binom(7,2)+binom(3,2)); at least one of the four separate-edge cycle vertices is u=0, contradiction to ≤22. At t=5 every vertex has link weight24 if u=1 or20 if u=0, impossible at either repeated center (≤16). Only t=0 is left. **All cubic coefficients c_ijk are zero.**

## 5. Cubic overlaps make that zero tensor impossible

If every monomial occurs an even number of times, each of the80 occurrences is paired with another occurrence, so the sum K of pairwise menu cubic-support intersections is at least40 (for multiplicity m even, binom(m,2)≥m/2).

But the second inequality in our exact two-menu census below is
    4k(I,J) ≤ 3s + 2p(I,J) − [3(|U|+|V|)−25],          (2)
where k counts common literal cubic monomials, p common bad five-cuts, s common support labels. In the three pair types the bracket is11,8,5 respectively. With seven matchings and four shape32s there are21 matching pairs,28 mixed pairs and6 shape32 pairs. Since c_v=2 at two vertices, S_total=2·binom(4,2)+9·binom(6,2)=147. Sum (2) with P≤94:
    4K ≤3·147+2·94−(21·11+28·8+6·5)=144,
or K≤36, contradicting K≥40. This closes R=4 and therefore the entire specified budget23 carrier.

## Exact reproducible pair certificate for (1) and (2)

Fix one matching with edges01,23,45, and one shape32 with edges01,02,34 on names 0,…,10. Enumerate all other three-edge subsets of the 55 possible edges. Retain just supports of size5 (shape32) or6 (matching); exclude any common edge with the fixed menu. All such second menus are examined since the first representative is fixed up to label permutations. For each menu build two masks:
- bad-cut mask over all462 five-subsets where every menu edge has both endpoints inside or both outside;
- cubic-support mask over all165 triples, set a bit iff the modulo-two sum of the monochromatic indicator on the eight subsets of that triple is1. (Equivalently use the component formula above.)
Then p,k are popcounts of their intersections, s=popcount of support intersection. The actual exact replay for disjoint pairs:
    MM   5858 comparisons, min margin of (2) 0, equality 810, no failures.
    M32 11676 comparisons, min margin 0, equality 1110, no failures.
    3232 11675 comparisons, min margin 0, equality 1080, no failures.
For (1), minimum p by increasing s in MM s=1..6 is (4,4,3,1,0,1); mixed s=0..5 is (4,4,3,1,0,1); 3232 s=0..5 is (5,3,1,0,1,7). These sequences prove (1) directly. Inequality (2) check uses integer arithmetic, including negative bracket values never needed; for every row evaluate margin `3*s+2*p−3*(support_size_I+support_size_J)+25−4*k` and reject if negative. This small finite certificate is independent of the earlier large mask censuses and requires no assumption about host regularity.

## Scope and next

The connected 33-edge / 11-menu graphic bank is closed, together with its disconnected cases. The conclusion is exactly the finite graphic budget23 selector, not the original general Erdős 151 conjecture; investigate the next graphic budget or structural reductions enabling application beyond this carrier. In particular do not interpret 6-regular tournament statements here: the host is a simple undirected graph carrying a partition into forests.

Archive lenses: [binary cut/cycle split](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [graph-varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). The key added ingredients are the elementary constant-weight Boolean code distance, cubic coefficient rigidity, and actual overlap charging; the peer's weighted moment and connected local repair reductions make these applicable. This is a finite theorem with explicit certificate boundaries.
