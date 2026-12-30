# Transfer 508 — exact triangle-switch spectral and pentagon cost

Source [opus 2026-03-12 S60](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397): archived finite Paley H maximality at seven and spectral C5 formula. The later p=19 crossover and regular cospectral theta pair refute extrapolating H from spectral Schur concavity. The C5 formula itself extends exactly to all regular tournaments, not merely circulants.

Let n odd regular, A ordinary adjacency, nonconstant eigenvalues −1/2+i y_j. The trace identity tr(A^5)=5 c5 is exact: a repeated-vertex closed walk would split into two directed closed walks of lengths at least three. Since Σ y_j²=n(n−1)/4 and the real part of (−1/2+iy)^5 is −1/32+5y²/4−5y⁴/2, the count is
 c5 = [m^5−(n−1)/32]/5 + Σ y²/4 − Σ y⁴/2
with m=(n−1)/2. With V=Σ(y_j²−n/4)², this is the formal flat-spectrum value minus V/2. In particular every doubly regular tournament (DRT) maximizes c5 within regular tournaments, and by S506 each positive spectral-defect step costs ≥2 pentagons (≥2n for circulants).

## Named switch theorem

Start with a DRT of n=4u+3 sites. Reverse r disjoint directed triangles, keeping every other arc. For each triangle recorded in cyclic orientation define K with row (0,−1,1) and cyclic rotations. For each unordered pair of triangles let M be the 3×3 cross-incidence matrix (row points to column), and put q(M)=〈KM,MK〉 using the ordinary Frobenius inner product. Then the exact defect is
 V=3r(n−3)+4 Σ_{triangle pairs}q(M),
 and q(M)=2·(sum of all nine cofactors of M).
 Thus each joint seam has q∈{−6,−4,−2,0,2,4,6}. A single reversal costs exactly 3(n−3)/2 pentagons for every DRT, independent of the chosen triangle. For r<(n+1)/4 nonzero disjoint reversals cannot preserve the DRT spectrum, since V≥3r(n−3)−24 binom(r,2)=3r(n+1−4r)>0.

Proof. In a single reversal only common-outneighbor counts at one triangle vertex and one outside vertex can change. For each outside vertex giving a mixed incidence, exactly one +1 and one −1 change occur, with transposed partners. A DRT has (n−1)/2 disagreements between any two vertices on their other sites, including the third triangle vertex. Across the three pairs the outside disagreement count is 3(n−3)/2, each mixed outside vertex contributes two disagreements. Hence there are 3(n−3)/4 mixed vertices, and V increases by 3(n−3). For disjoint flips the changes in A A^T add except for the shared cross block; the changes on that block from the two separate flips are −KM and −MK because K is skew and KJ=0. Squaring the sum, including the transpose block, adds 4q.

The cofactor identity follows by restricting M to the two-dimensional zero-sum plane: K is a 90-degree rotation times √3, so its paired contraction is 6 times the determinant of the compressed map. That determinant equals 1/3 of the sum of cofactors (complete the orthonormal basis with 1/√3 times the all-ones vector). Equivalently the cofactor sum is the determinant with rows (row1−row3,row2−row3,all-ones). Its columns project into the hexagon with vertices ±(1,0),±(0,1),±(1,1), or zero. The maximum absolute triangle determinant is three, by multilinearity and checking the six vertices. This gives the exact finite interaction alphabet. Enumeration of all 512 binary cross matrices gives counts q=0:248, ±2:90 each, ±4:36 each, ±6:6 each. Not all may occur in every DRT.

750 independent exact DRT reversals checked on Paley orders 7,11,19,23,31, up to five disjoint directed triangles (when available). This secures the local C5 geometry and the named two-triangle interaction, not H maximization or a minimum defect for all possible regular edits.
