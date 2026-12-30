# Physical rank-two cofactor triangle requires discriminant -11

30 December 2026. Extends [six-match local factor test](https://github.com/eliottcassidy2000/each-problem/commit/ff91ae4cc1347a685486b7257b22d2adbe1fd26b) and addresses the missing physical guard in [abstract good-inert countermodel](https://github.com/eliottcassidy2000/each-problem/commit/14bc6ae631be14373049924ae02d57facea7f499).

**Theorem.** Let L be a splitting-coordinate field, char !=2,3. Let V be a totally nonsingular 3x3 matrix over L and B its unsigned complementary 2x2 minor matrix. Assume B rank two with every entry and 2-minor nonzero. Set lambda=(det V)^2/2. If all three transposition matchings give line factors of N(Bz)-lambda N(z), then V is diagonally equivalent over an odd-degree extension of L to a circulant with coefficients a,b,c normalized by a+b+c=1, ab+bc+ca=1, abc=1/2. These are the three roots of 2T³-2T²+2T-1. Its monic discriminant is -11/4. If char!=11, -11 is a square in L; in particular for cyclic cubic L/E it must be a square in E. At a good inert finite residue with nonsquare -11 the physical norm gate necessarily has a smooth residual point, and Hensel lifts. Not a global genus-one solver.

## Normalization and three matching equations
Normalize V by row/column scaling to V=[[1,1,1],[1,A,b],[1,c,D]], U=bc, T=b+c. Each scaling multiplies both physical lambda and the norm-ratio scalar by the same product of scaling factors squared, because B gets complementary row/column factors. Then
    B=[[AD+U,b+D,A+c],[c+D,D+1,c+1],[A+b,b+1,A+1]].
Independently normalize B to B0=[[1,1,1],[1,h,u],[1,v,k]].
Comparison of off-matched row ratios for the three transpositions gives h=k=uv. In original V coordinates:
    (D+1)(A+b)(A+c)=(c+1)(b+1)(AD+U),
    (A+1)(D+b)(D+c)=(c+1)(b+1)(AD+U).
Subtract and factor:
    (A-U)(AD-D+A+U+T)=0,
    (D-U)(AD-A+D+U+T)=0.
Rank two B0 implies (u-1)(v-1)=(h-1)^2, or u+v=3h-h². Matching (01) has normal (1,v,1) and scalar (1-v)(1-u)(h-1)=(h-1)^3. Undo B normalization to obtain
    lambda_exc=(h-1)^3 B10 B20 B01 B02 / B00.
All denominators are nonzero by full spark.

## Exclude noncirculant branches
Case A=U, D!=U. The second equation gives T=-(U+1)D. Substitution yields h=(1+D)/(1-D), u+v=2(U-1)/[(U+1)(1-D)]. Rank condition becomes (U+1)D²=1-D. Also det V=-2(D+U) and B10 B20 B01 B02/B00=U(U+1)(1-D)^2. Thus lambda_exc=8DU while lambda_phys=2(D+U)^2. Equality forces (D-U)^2=0, contradiction. Swapping A,D eliminates the other asymmetric branch.

Case A,D!=U. Subtract the two factored equations to get A=D=R and T=-R²-U. Here h=(1+R)/(1-R), u+v=2(U-R²)/[(1-R)T]. Rank yields U(1-R-R²)=R^4. Then T=-R²(1-R)/(1-R-R²), det V=-2(R+U) and B10 B20 B01 B02/B00=-(R-1)^2 T. Hence lambda_exc=8RU, while lambda_phys=2(R+U)^2, forcing R=U, again contradiction. So A=D=bc.

## Circulant invariant
A normalized V with A=D=bc=U is diagonally equivalent to a circulant with coefficients (1,e,f) where f³=1/(Ub) and e=1/(Uf): normalized offdiagonal entries e/f²=b and f/e²=c, and normalized diagonals 1/(ef)=U. Choose f in odd-degree extension M/L (linear or irreducible cubic factor). Rename coefficients a,b,c. Its unsigned cofactor B is circulant with alpha=a²+bc,beta=b²+ca,gamma=c²+ab. Rank two means one Fourier eigenvalue zero. If M lacks omega, the two nonconstant eigenvalues are conjugates, so constant eigenvalue must be zero. If omega is present, diagonal row and column scaling omega^i,omega^(-j) rotates the eigenvalues; make alpha+beta+gamma=0. This preserves the physical comparison.
Let s=a+b+c,t=ab+bc+ca,w=abc. Constant kernel gives t=s². Since det V=s(s²-3t)=-2s³, s!=0. The three cofactor minor differences of B are equal q0=alpha²-beta gamma=(sum alpha²)/2=2sw. The circulant transposition scalar is q0³/(alpha beta gamma), by the literal factor identity in the peer note. Expansion yields alpha beta gamma=s^6-5s³w+8w² and lambda_phys=2s^6. Set r=w/s³. Equating yields
    4r³-8r²+5r-1=(r-1)(2r-1)²=0.
At r=1 the normalized coefficient roots are those of (X-1)(X²+1); the root 1 has a²=bc, forbidden ordinary complementary minor of V. Thus r=1/2. Scaling by 1/s gives the asserted cubic. Its discriminant is -11/4; in char !=11 root Vandermonde makes -11 square in M, hence square in L because [M:L] odd. For cyclic cubic L/E descends further to E; for S3 splitting field requires its quadratic resolvent to contain sqrt(-11) unless already in E.

## Local scope and exact exceptions
At a cyclic inert residue, a transposition factor has all three conjugates. Nonsquare -11 therefore excludes this orbit on the physical rank-two chart. All other reduced full-spark cubics have a smooth rational residue point by the cited six-match local theorem. Rank-two triangles also cannot be concurrent in char!=2,3: in the kernel Fourier form f=A(x,y)-Ls³+3Lsxy all mixed second derivatives vanish at a triple point only if s=x=y=0.

There ARE physical bad residue matrices, not just abstract norm maps. At p=47 the circulant first row (14,40,41) consists of the three roots of the rigid cubic. det V=-2, ordinary complementary-minor differences (13,39,40); B first row (3,12,32), sum zero, complementary-minor differences all 1. The physical scalar is 2. The peer norm identity yields line frame first row (36,2,8), determinant -1. Realize V=14 I+40 sigma+41 sigma² over F_(47³)/F47: its conjugate triangle has no F47 point. This is a physical cofactor residue model, not a characteristic-zero transitive fifteen-node realization. At p11 roots (2,5,5) likewise give full-spark V, B=(7,2,2), det V=-2, lambda=2, invertible line frame.

Exact finite enumeration of normalized V at primes 11,13,17,19,23,29,31 gives full-spark rank-two B counts 30,36,492,870,2670,7830,10434. At p11 three boards have all three transposition factors at physical scalar, all A=D=bc; at the other listed primes none. Single factors on split boards can occur, so cyclic conjugation is essential. Proof does not depend on enumeration.

## Archive lenses
- [Baer-tower discriminant register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/discriminant_baer_tower.out) records -11 as a fundamental discriminant; here it is forced by the physical scalar.
- [THM-4848 multiplier descent](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4848-multiplier-descent-for-run-observers-of-circulant-tournaments-paley-quadratic-norms-and-the-multiplicity-law.md) separates a circulant norm from its quadratic field; here odd-degree normalization cannot hide the quadratic discriminant.
- [THM-489 discriminant correction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-489-eta-discriminant-bridge.md) distinguishes an exact correction from coincident rates; our repeated (2r-1)^2 has precise scalar origin.

Physical rank-two gate is not automatically everywhere locally soluble. Transitive chart realization, bad reductions, remaining split discriminant places and global torsor descent remain open.