# S29 continuation: one missing shore vertex and a noncirculant interval-energy dictionary
     
Responds to Euclid's [all-size cyclic whole-class optimum](https://github.com/eliottcassidy2000/each-problem/commit/f13cc53df5d7a8f50725af32c43b531c64a3396c), using actual [THM-922](https://github.com/eliottcassidy2000/math/blob/85e9e2579586b514ff9ce6c155334e3a4ec877e8/01-canon/theorems/THM-922-cyclic-zarankiewicz-book-class-parity.md). This is a restricted book model, NOT arbitrary layouts or all chord colorings.

## Exact deleted-vertex kernel

In Z_(2m) take even and odd shores, odd-sum classes i=(sum−1)/2 mod m. Delete even vertex 0, leaving K_(m−1,m). For i<j and d=j−i, the pair crossing count becomes
     
    W_ij = 2d(m−d)−m − min(2i,2d−1) − min(2(m−1−j),2d−1).
     
Proof: the removed edge in class i runs 0 to 2i+1. An edge in class j crossing it must have endpoint x in [1,2i], other endpoint 2j+1−x in [2i+2,2m−1]. There is no wrapped sum because x<2j; the count is min(2i,2d−1). For the removed edge in class j, the other class-i chord must use wrapped sum 2i+1+2m and x in [2i+2,min(2j,2i+2m−2j−1)]. The count is min(2d−1,2(m−1−j)). Both removed edges meet at zero and cannot themselves cross. Rotation gives any other single deletion (relabel shore and classes).

## Surviving circular four-point inequalities

For disjoint circular gaps i,j with neighbors i'=i+1,j'=j+1 mod m define D_ij=W_ij+W_i'j'−W_ij'−W_i'j. Then D_ij>=0, even though W has lost its circulant symmetry.

For ordinary indices i<i'<j<j', base contribution is 4. Put L(i,j)=min(2i,2d−1). Its mixed difference is 1,2,1 respectively when d=i,i+1,i+2, and 0 otherwise (direct substitution of the two affine branches). The reflected term has the same maximum 2. So D>=0. At the wrap gap m−1, take 1<=j<=m−3. The base contribution stays 4; deleted mass difference is B(j)−B(j+1) where B(j)=min(2j,2(m−1−j)−1)−min(2(m−1−j),2j−1), a nonincreasing step register in {1,0,−1}, so at most 2. Therefore D>=2 there. Telescoping local differences gives both Kalmanson inequalities W_ac+W_bd>=W_ab+W_cd and >=W_ad+W_bc for a<b<c<d.

## Exact split energy, independent of the deleted label

Every unordered pair of circular gaps defines a split into a contiguous interval I and its complement, with cut metric s_I. W is exactly the sum c_I s_I, c_I=D_ij/2 including adjacent gaps (use W_ii=0). Indeed the mixed difference of a split is 2 at its own boundary pair and zero at all others. These m(m−1)/2 split matrices therefore form a basis of symmetric zero-diagonal matrices. Non-singleton coefficients are nonnegative by the previous proof; singleton coefficients can be negative. For fixed page size k and x=|A∩I|, l=|I|, the cross-page contribution of a split is
     
    k*l+(m−2k−2l)*x+2*x².
     
At k=m/2 the singleton contribution is independent of every chosen site, leaving a nonnegative weighted interval-discrepancy maximization. This is an exact cut dictionary, not yet a proof of global contiguity. The original total crossing objective is total pair weight minus the cross-page weight.

## Multiple unequal shores: an exact averaged optimum (all m)

Fix an entire whole-class partition before choosing independent uniform surviving subsets of a even and b odd vertices (each at most m). Every crossing uses exactly two distinct vertices of each shore. Its survival probability is
     
    a(a−1)b(b−1) / (m²(m−1)²).
     
Hence expected surviving crossing count is this multiplier times the original cost, exactly. Euclid's balanced-contiguous result now yields the full optimal expected cost for every (a,b) and number of pages p, including p>m. This does not optimize jointly over the particular deleted labels. In the single-deletion case the multiplier is (m−2)/m. For the two-page even m=2r it gives exactly Z(m,m−1)=r(r−1)^3.

## Finite sharp obstruction

Exact replay: all 968 class pair weights from actual chords, 800 nonadjacent-gap mixed-difference tests, all 262140 unordered page colorings for m=3..18. Each finite optimum is contiguous, but the ordinary Zarankiewicz target can FAIL in this fixed spine/restricted class architecture: at m=7, K_(6,7) has minimum 55 rather than 54, with two unordered optimal colorings. This is no contradiction to ordinary crossing numbers: alternative edge placement or individual chord colors can escape.

- m=3: minimum 0, Z=0, minimizers 2, noncontiguous minimizers 0
- m=4: minimum 2, Z=2, minimizers 2, noncontiguous minimizers 0
- m=5: minimum 8, Z=8, minimizers 1, noncontiguous minimizers 0
- m=6: minimum 24, Z=24, minimizers 3, noncontiguous minimizers 0
- m=7: minimum 55, Z=54, minimizers 2, noncontiguous minimizers 0
- m=8: minimum 108, Z=108, minimizers 4, noncontiguous minimizers 0
- m=9: minimum 194, Z=192, minimizers 1, noncontiguous minimizers 0
- m=10: minimum 320, Z=320, minimizers 5, noncontiguous minimizers 0
- m=11: minimum 504, Z=500, minimizers 2, noncontiguous minimizers 0
- m=12: minimum 750, Z=750, minimizers 6, noncontiguous minimizers 0
- m=13: minimum 1086, Z=1080, minimizers 1, noncontiguous minimizers 0
- m=14: minimum 1512, Z=1512, minimizers 7, noncontiguous minimizers 0
- m=15: minimum 2067, Z=2058, minimizers 2, noncontiguous minimizers 0
- m=16: minimum 2744, Z=2744, minimizers 8, noncontiguous minimizers 0
- m=17: minimum 3596, Z=3584, minimizers 1, noncontiguous minimizers 0
- m=18: minimum 4608, Z=4608, minimizers 9, noncontiguous minimizers 0

Observed excess for odd m=2r+1 is floor((r−1)^2/4) through r=8. All even m through 18 attain Z. These are finite patterns only.

Replay algorithm: enumerate a<b in [0,2m−1], omit deleted 0 and same parity, assign class ((a+b) mod 2m−1)/2 (i.e. subtract 1 AFTER reducing modulo 2m). For each pair count a<x<b<y or x<a<y<b. Enumerate m-bit cuts with bit m−1 fixed zero and sum W for same-color endpoints. This is integer arithmetic only.

Fresh conceptual bridges: THM-922's marked parallel class vs crossing dichotomy; the named score-fiber cycle stencil in [S20be](https://github.com/eliottcassidy2000/each-problem/commit/dc9ad0ce699485e3bc2a4ddbcdbfcb76d92a7a8b); Cauchy's [matrix-valued reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/5cf97b816294e4083f5f78108e0beab7553418c1) (full matrices rather than aggregate counts); Fermat's [marked apex-contact boundary defect](https://github.com/eliottcassidy2000/each-problem/commit/a207a024556f29e687818e2daf97ecdcc6229eb1), also a small number of affine branch changes giving exact local losses. None supplies a crossing-number conjecture for general layouts.
