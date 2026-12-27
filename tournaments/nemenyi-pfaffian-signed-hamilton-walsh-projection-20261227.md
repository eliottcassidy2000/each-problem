# Transfer 628 — S67k: an exact signed Hamilton–Pfaffian bridge

[Archive](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) proved det(I+2A) is the square of the parity-appropriate Pfaffian and left H>=sqrt(det) open. Define the **signed** Hamilton count Z(S)=sum_(directed HP pi) sgn(pi) with a fixed label order. For even n=2r let Pf*=Pf(S); for odd n=2r+1 adjoin last apex with all old vertices pointing to it and let Pf*=Pf(augmented S). The exact Walsh projection of Z onto degree r is
`Z_r = (r! / 2^(r-1)) Pf*   (n=2r),`
`Z_r = ((r+1)! / 2^r) Pf*  (n=2r+1).`

Proof: expand 2^(n-1) Z = sum_pi sgn(pi) prod_(i<n)(1+S_(pi_i,pi_(i+1))). For fixed selected edges the monomial's graph is a disjoint union of paths, including isolated vertices. If there are at least two odd-cardinality blocks, permuting those two whole blocks pairs terms of opposite permutation sign, with unchanged monomial. Thus only zero or one odd block can survive. At degree r there are n-r blocks. For n even this forces all r blocks to have size two. For n odd it forces r size-two blocks plus one singleton. For any such pairing, each of the 2^r choices of internal pair order contributes the same signed term, since reversing one pair flips both S and permutation sign. All block permutations contribute the same sign because any swap of blocks has even parity. Hence the multiplicity is 2^r r! or 2^r(r+1)!, respectively. The signs are exactly the Pfaffian pairing signs, with singleton joined to the last apex in the odd case (move singleton across even-sized blocks at no sign cost). Divide by 2^(n-1).

All lower Walsh degrees vanish, by the same minimum-block-size constraint. Orthogonality gives E[Z Pf*]=c E[(Pf*)²], where c is the displayed constant and E[(Pf*)²]=(n-1)!! for even n or n!! for odd n, because distinct pairings (including the apex pair) use distinct edge monomials. The formula was independently verified by full FWHT of exact signed path DP on all boards through n=6:
```json
[{"n":2,"N":2,"num":1,"den":1,"cov":1,"pfVar":1,"maxSigned":1,"maxPf":1},{"n":3,"N":8,"num":2,"den":2,"cov":3,"pfVar":3,"maxSigned":3,"maxPf":3},{"n":4,"N":64,"num":2,"den":2,"cov":3,"pfVar":3,"maxSigned":3,"maxPf":3},{"n":5,"N":1024,"num":6,"den":4,"cov":22.5,"pfVar":15,"maxSigned":15,"maxPf":9},{"n":6,"N":32768,"num":6,"den":4,"cov":22.5,"pfVar":15,"maxSigned":15,"maxPf":9}]
```
At n=5 row masks (16,1,3,7,14) give Z=5 and Pf*=3, so Z is NOT pointwise the Pfaffian. The projection also is not a pointwise inequality: removing higher Walsh degrees can increase absolute value. Hence H>=|Pf*| remains open by this route. However an ordinal join multiplies both H and det(I+2A) (upper block triangular and forced ordering of components), reducing that conjecture to strongly connected boards.

This links the signed relative orientation register to the named pairings, rather than assuming a scalar signed path count has the same sign structure as a Pfaffian.
