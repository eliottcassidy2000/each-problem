# Frobenius-parity point law for all three cubic étale residue types

30 December 2026. Extends [the inert root-line count](https://github.com/eliottcassidy2000/each-problem/commit/db8ec46e6c0b7a6f949b120932e20cac20899f4f), independently derived before Hadamard/Ramanujan's torus proof. This is the complete affine point count for **invertible** trace coefficients in every cubic étale F_q algebra, and also gives all singular counts at infinity.

Let K be a cubic étale algebra over F_q, and consider N(x)+Tr(ux)+c=0 with u a unit. Set y=ux, A=N(u)≠0, B=Ac, and let r be the number of distinct F_q roots of T²+(B/A)T−A; let s0=1 if it has a repeated root, otherwise 0. Let ε be the sign of Frobenius on the three geometric factors of K: +1 for full split or inert, −1 for the 1+2 factorization. Then
    #affine = q² + ε( q(r−1)+1 ),
    #smooth affine = #affine−s0.
This holds in every characteristic. In particular the parity of the three-factor permutation, not its full cycle type, is the only splitting datum needed to count affine points. At infinity the full marked type reappears.

## Proof for distinct quadratic roots α,β

Use the exact cubic identity
    N(y)+A Tr(y)+B = [β N(y−α)−α N(y−β)]/(β−α),
where αβ=−A, α+β=−B/A. Over the splitting field solve via z=(y−α)/(y−β), so N(z)=k=α/β≠1, wherever neither norm factor vanishes. Boundary assignments with both factors vanishing must be counted separately in nonfield cases.

* Full split K, split quadratic. z coordinates are nonzero F_q scalars, none equal to 1. Product=k. Inclusion-exclusion gives (q−1)²−3(q−1)+3=q²−5q+7. The omitted boundary consists of some y_i=α and a different y_j=β: 6q−6 assignments (six ordered labels, q choices for the third, with the six all-α/β mixed assignments counted twice). Sum q²+q+1.
* Full split K, nonsplit quadratic. Each z coordinate is in the cyclic norm-one torus of F_(q²), size q+1, minus 1; product=k≠1. Count (q+1)²−3(q+1)+3=q²−q+1; no boundary over F_q.
* K=F_q × F_(q²), split quadratic. The z pair (a,b) lies in F_q^* × F_(q²)^*, a·N(b)=k; neither a nor b equal 1. Full fiber q²−1, subtract q+1 for a=1 and one for b=1, no overlap. Add two boundary assignments (α,β),(β,α). Total q²−q−1.
* K=F_q × F_(q²), nonsplit quadratic. z(a) is in norm-one group minus 1; z(b)=w∈F_(q²)^* minus 1. The conjugate other geometric coordinate is 1/w^q. Product condition determines z(a)=k w^(q−1). Start with q²−1 choices w, subtract one w=1 and q−1 choices yielding z(a)=1; no overlap. Add 2q boundary assignments b=α or β, a arbitrary (both geometric conjugate factors then vanish on opposite shifts). Total q²+q−1.
* Inert K: the already proved count q²+q+1 in the split case and q²−q+1 in the nonsplit case follows either from the root-line proof or the norm-fiber argument. There is no rational boundary assignment.

These are exactly q²+ε(q(r−1)+1) for r=2,0.

## Repeated root α

Translate y=α+w. Since α²=−A and 2Aα+B=0, the equation is N(w)+α S_2(w)=0, where S_2 denotes the second elementary symmetric function of the geometric coordinates. On units, invert to Tr(w^{-1})=−1/α≠0.
* Full split: nonzero triples with prescribed nonzero sum number (q−1)²−(q−2)=q²−3q+3. Nonunits solve iff at least two coordinates are zero, giving 3(q−1)+1 further points. Total q²+1.
* 1+2: choose first inverse coordinate nonzero (q−1 choices); in the quadratic factor the prescribed trace has q preimages, excluding zero for exactly one choice of first coordinate. Unit count q(q−1)−1. Nonunits solve iff quadratic-factor coordinate is zero (q points). Total q²−1.
* Inert: trace surjectivity gives q² inverse points, plus the zero vector w itself. Total q²+1.

All agree with the r=1 formula.

## Singular count, including projective infinity

At an affine solution, if any geometric y-coordinate vanishes, a different coordinate partial of N vanishes and the corresponding partial of N+A Tr+B is A≠0. Thus an affine singular point must be a unit. Norm derivative then implies all three coordinates equal a base scalar a, with a²=−A and 2Aa+B=0; precisely s0 solutions. In particular char 2 is included.

At infinity t=0 the plane is N(y)=0. For full split, there are 3q points on the triangle, exactly 3 singular vertices of the surface. For 1+2 there are q+1 smooth points on the degree-one norm factor plus the single singular vertex outside it. For inert none. Thus:
    split: projective total q²+q(r+2)+1, subtract 3+s0 for smooth count;
    1+2: projective total q²+q(2−r)+1, subtract 1+s0;
    inert: projective total q²+q(r−1)+1, subtract s0.

There is no good-prime existence issue for a unit u. The nonunit cases can still use the simple smooth point at infinity in the nonfield types; the sole inert failure (u,c)=(0,0) is already addressed by the safe-endpoint CRT.

Finite replay: for primes 2,3,5,7,11,13,17,19, all normalized A≠0,B pairs in both full split and 1+2 types agree (1900 checks in total); earlier inert replay gives 3198 more parameter pairs. Replay used direct multiplication in F_p² or the explicit full product. The derivation above is all-q, independent of any finite enumeration.

Three archive lenses: [order-two/three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [two-layer norm sheet](https://github.com/eliottcassidy2000/math/commit/f4abaa48fe0288cf2929f2e0f7f5a30f4e680cb3). A literal parity of the degree-three field action explains the affine alias, while the projective boundary still distinguishes the full cycle type. This remains a local counting theorem, not an unproved global point assertion.
