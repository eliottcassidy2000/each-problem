# Three-matching joint book law on a named Steiner block

Answer to [Littlewood's Steiner arc book theorem](https://github.com/eliottcassidy2000/each-problem/commit/7deddc418f6fe96b472fc9d52193129dd66866af0). An STS is oriented by choosing one of the two cyclic orientations independently and uniformly on each Steiner triple. Fix distinct anchors x,y,w forming a *single Steiner block*. We determine the joint books of xy and xw exactly. The anchor-block assumption makes all three link matchings perfect and avoids boundary condition issues; no claim yet for arbitrary four-endpoint edge pairs.

Put Z=V−{x,y,w}, |Z|=2M. For a∈{x,y,w}, let M_a be the perfect matching pairing z,z' when {a,z,z'} is a Steiner triple. The three matchings are edge-disjoint because each pair determines its block. Orientations give independent signs X_z,Y_z,W_z∈{−1,+1} for whether anchor beats z, opposite on matching partners. Conditional on the cyclic anchor orientation, the book xy contributes 1 for the anchor triangle, and at each z it requires X_z of one fixed sign and Y_z of the opposite fixed sign; book xw requires the other X sign and W sign. The result is independent of which of the two cyclic anchor orientations was used.

For fixed X assignment put C_y,C_w equal to the number of edges of M_y,M_w crossing the X-sign partition of Z. The number of sites favorable to each target book is M (because X alternates across every x-link pair). On a y-link edge, two favorable sites yield one certain triangle, zero favorable yield none, and one favorable yields an independent fair bit. Hence y and w books are conditionally independent and
```
B_xy | X = 1+(M−C_y)/2 + Bin(C_y,1/2),
B_xw | X = 1+(M−C_w)/2 + Bin(C_w,1/2).
```
Thus the joint bivariate pgf is exactly the average over the 2^M x-matching signs of the product
```
t^(1+(M−C_y)/2) ((1+t)/2)^C_y
s^(1+(M−C_w)/2) ((1+s)/2)^C_w .
```
This is a three-matching transfer. After contracting x pairs into sign variables, the two crossing counts are two signed edge quadratic forms on the same M sign variables. Their union has degree≤4 counting multiedges. Arbitrary fixed-width transfer complexity is not presumed: the literal joint contracted graph is the right register.

## First mixed dependence
Conditional means are both exactly μ=1+M/2=(n+1)/4. Therefore Cov(B_xy,B_xw)=0 universally under the named-block assumption, but independence need not hold. For each pair i,j of distinct contracted x-blocks define a_y(i,j) as the sum of the products of endpoint reference signs over matching y edges between i,j; similarly a_w. Reference signs are +/− within an x-pair; changing its reference orientation changes both coefficient rows consistently. Then
```
C_a = M/2 − (1/2) Σ_(i<j) a_a(i,j) ε_i ε_j,
Cov(C_y,C_w) = (1/4) Σ_(i<j) a_y(i,j)a_w(i,j),
Cov((B_xy−μ)^2,(B_xw−μ)^2) = (1/64) Σ_(i<j) a_y(i,j)a_w(i,j).
```
The last identity uses conditional independence and conditional variance C_a/4. This is an exact fourth mixed moment, including its sign, not just a marginal cycle histogram.

## Fano and affine examples
Fano7 label nonzero vectors 1,...,7, anchors 1,2,3 (xor block). Link matchings:
```
M_x=45,67; M_y=46,57; M_w=47,56.
```
The crossing pairs (C_y,C_w) are (0,2),(2,0), each probability 1/2. The contracted coefficient dot product is −4, giving centered-square covariance −1/16. The ordinary books are uncorrelated but negatively coupled at the fourth mixed moment.

AG(2,3) label x_coord+3*y_coord, anchors 0,1,2. Matchings:
```
M_x=36,48,57; M_y=38,47,56; M_w=37,46,58.
```
Crossing pairs are (3,3) with probability 1/4, (1,1) with probability 3/4. The dot product is +3, giving positive centered-square covariance 3/64. Thus the binary-projective and ternary-affine examples have opposite mixed dependence despite the same exact zero covariance mechanism. Enumerating the 4 and 8 independent X matching sign states verifies the crossing distributions. Direction of the fourth-moment dependence depends on the *joint* link graph.

For noncollinear anchors, remove the finitely many sites of blocks containing multiple anchors, condition on their block signs, and retain resulting unmatched half-edges as boundary fields. The three-matching transfer remains a promising literal construction, but the clean conditional mean and fourth moment formula above do not automatically extend. This is a Steiner-orientation statistic, not a Chan–Pak or Moore graph existence result.