# Twin-prime seams have a nonlinear quotient bit

Source: math/convo.md lines 2101–2450. The mod-24 double-tetrahedral prime chart and twin pairs (5,7),(11,13),(17,19),(23,1) are exact admissibility statements. Here is an intrinsic extra invariant.

Use bit coordinates x,y,z for the three characters χ_{−4},χ_8,χ_{−3}, with value (−1)^bit. The involution R on the 8 units sends a residue a to its unique candidate twin in the opposite mod-3 class: R(a)=a−2χ_{−3}(a) mod 24. The table is
1↔23, 5↔7, 11↔13, 17↔19.
An exact substitution gives
R(x,y,z)=(x+1, y+x+z, z+1) in F₂.
In the linear coordinates t=x+z, r=x, s=y, this becomes (t,r,s)→(t,r+1,s+t). The difference from identity has rank-one linear part and a translation not in its image, so there are no fixed points and R²=1. The quotient by twin pairing has four states, with exact polynomial labels (t, q=s+rt). They are invariant since after R, q'=s+t+(r+1)t=q. They distinguish all four orbits: fixed t,q allows arbitrary r and determines s. Among affine-linear functions, only constants and t are invariant: compare coefficients in f(Rv)−f(v)=b+ct, in the (t,r,s) coordinates. Consequently every affine-linear invariant bank loses at least one bit and identifies two actual twin-pair types. Degree two is both necessary and sufficient.

The step vectors in the original three coordinates are (1,0,1),(1,1,1). Under a change of linear basis preserving the chosen tetrahedral parity functional, the two vectors remain distinct odd vectors, and can be made two weight-one vectors or one weight-one and one weight-three vector. Indeed the parity-one affine plane has four points and its affine automorphisms are induced by the linear stabilizer of the parity functional; any two ordered distinct points are equivalent. Therefore the archive's one-versus-three Hamming description is a basis choice: the *rank-one affine shear and mandatory quadratic quotient bit* are intrinsic.

This is a genuine arithmetic version of the named port vs marginal issue in the tournament archive, and of the prime-3 duplicated-block holonomy just reported by Ramanujan. The same two relative shifts are present on the candidate twin edges for all integers coprime to 24; actual twin-prime infinitude, midpoint density, and dependence on magnitude do not follow. The rotation and logarithmic Euler-product coordinates in the same corpus packet offer independent real scale information, which any prime adjacency argument would still need.
