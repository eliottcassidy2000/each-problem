# Paley square staircase: integral Smith form

Source [S90v](https://github.com/eliottcassidy2000/math/commit/f6a518035815818dc06236c7f3583731923054c4) records moduli squared 1,2,3 for Paley tournaments on 3,7,11 vertices and the normalized H=1729 at order 11.

Let p≡3 mod4 be prime, h=(p−1)/2 and m=(p+1)/4. For Paley adjacency A over Z, A+Aᵀ=J−I and AAᵀ=mI+(m−1)J. The latter follows because each distinct pair has (p−3)/4 common outneighbors, by the quadratic-character sum (sum χ(x)χ(x−a)=−1 for a≠0, from counting solutions to y²=x(x−a) by factorization of (2x−a)²−(2y)²=a²). Therefore A acts by h on the constant line and satisfies A²+A+mI=0 on the zero-sum subspace. Its nontrivial eigenvalues have magnitude √m, multiplicity h each, so det A=h m^h.

**Exact Smith form:** diag(1 repeated h+1, m repeated h−1, mh). For each prime ℓ dividing det A, ℓ≠p and we can split constants and zero-sum over Z_ℓ since p is a unit. If ℓ|h then m is a unit and A is invertible on the latter part; the constant line contributes vℓ(h). If ℓ|m then ℓ∤h and x²+x+m splits into two Hensel lifts α,β of 0,−1, their difference a unit. This gives integral complementary eigenspaces, each rank h (from the characteristic polynomial over the fraction field). β is a unit; α has valuation vℓ(m) from αβ=m. Hence h elementary factors ℓ^vℓ(m); combine the coprime h factor into the last invariant factor. This proof uses the literal local splitting, not numerical singular values. At p=7 the nonunit factors are 2,2,6; at p=11 they are 3,3,3,3,15. It extends unchanged to doubly regular tournaments for which the same identities hold.

For the archived taxicab claim, choose the affine subgroup x↦a x+b with a a nonzero square. It acts freely and transitively on arcs, hence freely on ordered Hamilton paths. Normalize each path's first two vertices to 0,1. Exact subset DP on the remaining p−2 vertices gives:
- p=3: normalized H=1, H=3
- p=7: normalized H=9, H=189
- p=11: normalized H=1729, H=95095
- p=19: normalized H=6857869865, H=1172695746915
Thus 1729 is a physical first-edge orbit count, no assumption that this subgroup is the full automorphism group. Neither these factorizations nor the Paley prime staircase prove Chan–Pak or explain the forbidden heights by geometry.
