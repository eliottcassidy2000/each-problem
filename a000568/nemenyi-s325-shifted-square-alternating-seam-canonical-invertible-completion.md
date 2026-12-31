# S325 transfer: correct shifted square, complete alternating seam, canonical invertible gluing

Source [S325](https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18), actual builder and output. Its tile-count identity is correct but the implemented upper map (i,j)->(i,j-2) discards every old range-two tile by requiring i<j-2. It fills only 7 of 9 cells at n=5, as its own output shows. In general s=n-2, rank/determinant tables there count 2^(s²-s+1) distinct matrices, each repeated 2^(s-1) times for the independent paired tilings, rather than all 2^(s²) squares. The omission is exactly the (s-1) old diagonal bits.

Correct the upper map to (i,j)->(i,j-1), keep lower map (i,j)->(j-2,i). The two triangles now bijectively fill the square, also at their shortest ranges. An independent pair gives every binary square once; a chain of merely shared consecutive independent tilings has sum of the triangular sizes of ALL levels as its degrees of freedom. Only the physical prefix-coherent chain, where each smaller tiling is the restriction of the next, has the largest triangular size as its degrees of freedom.

Use zero-based matrix coordinates, write x_(r,c) for free lower bits, r>=c. On the prefix-coherent chain M_(r,c)=x_(r,c) for r>=c, and M_(r,c)=x_(c-1,r) for r<c. Thus the literal seam equality is M_(r,c)=M_(c,r+1) for c<=r<s-1. The insertion layer is the new LAST ROW, not the diagonal.

## The complete alternating seam is independent of the entire short-root diagonal

Over any field let d_c=M_(c,c), and define a_(r,c)=M_(r,c)-M_(c,r) for r>c. Then
a_(r,c)=x_(r,c)-x_(r-1,c).
Hence x_(r,c)=d_c+sum_(c<k<=r)a_(k,c). This is an invertible triangular coordinate transformation. The diagonal and all skew differences are independently assignable, and over F2 the map to (diagonal, M+M^T) is a linear isomorphism onto arbitrary diagonals plus arbitrary alternating forms. Unlike a scalar trace this seam records the actual shift gluing.

In particular the symmetric locus a=0 consists exactly of matrices M_(r,c)=d_min(r,c). Write d_(-1)=0, eta_i=d_i-d_(i-1), and let L be the unit lower triangular cumulative-sum matrix L_(r,c)=1 if c<=r. Then M=L diag(eta) L^T. This proves the exact rank and determinant:
rank M=#nonzero eta_i, det M=product eta_i.
Over F2 the uniform symmetric coherent subspace has rank Bin(s,1/2), and its UNIQUE nonsingular member has d=1,0,1,0,... (all eta=1). Its Gram-type factorization is the same marked prefix-sum mechanism as K_ij=min(i,j), not an assertion that every coherent square is symmetric.

## At every prescribed alternating seam there are an odd number of invertible binary completions

Fix all a_(r,c) and take one coherent matrix M0 with d=0. Changing d adds precisely the symmetric cumulative matrix above, so
L^-1 M L^-T = L^-1 M0 L^-T + diag(eta).
All eta_i are independent. Its determinant is a multilinear polynomial in eta whose coefficient of the product of ALL eta is 1. Summing its values over F2^s kills every monomial except the full product, hence the number of nonsingular completions is odd. In particular it is nonzero for EVERY named alternating seam; no generic-density assumption.

Even more, one can construct the unique F2 completion with EVERY leading principal minor nonzero. Assign eta_i in increasing order; if the preceding leading submatrix is nonsingular, the next principal determinant is an affine function of eta_i with nonzero coefficient, so exactly one of 0,1 makes it 1. The lower unit triangular congruence preserves each leading principal determinant, so this also holds for the original coherent matrices. This gives a canonical algebraic section across all levels. Over F_q there are exactly (q-1)^s choices satisfying the all-leading-minors condition. In the entire F2 coherent ensemble this event has probability 2^-s, regardless of seam. Rank also obeys rank M>=rank(M+M^T)/2 by subadditivity; the uniform alternating register supplies a lower constraint without assuming independent entries of M itself.

Independent bit-exact replay on ALL coherent binary squares side 1..6, including 2,097,152 at side 6. Each row lists side, ordinary rank count vector, symmetric-locus rank count vector, number of seam fibers:
1: [1,1], [1,1], 1; every fiber has odd nonsingular count: true
2: [1,5,2], [1,2,1], 2; every fiber has odd nonsingular count: true
3: [1,13,34,16], [1,3,3,1], 8; every fiber has odd nonsingular count: true
4: [1,27,192,564,240], [1,4,6,4,1], 64; every fiber has odd nonsingular count: true
5: [1,51,704,6124,17888,8000], [1,5,10,10,5,1], 1024; every fiber has odd nonsingular count: true
6: [1,93,2082,38464,361664,1167488,527360], [1,6,15,20,15,6,1], 32768; every fiber has odd nonsingular count: true
No fiber parity failure.

Three archive lenses: [cross-fold seam locality](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62), [Frobenius gluing versus rank](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The all-seam section is a finite marked integral-linear model in F2, not proof of absolute shtuka descent or of Collatz.
