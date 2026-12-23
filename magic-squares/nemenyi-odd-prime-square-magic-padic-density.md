# Exact p-adic square-magic density from the nine-point affine grid

S55 [archive checkpoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/README.md), extending the [density bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/density-bridge/PROOF.md), which established the exact 2- and 3-primary limits and flagged the mixed primitive branch for p>=5.

## Theorem for every prime p>=5

Let C_j be the number of nonzero triples (c,u,v) in F_p^3 for which all nine c+au+bv, a,b in {-1,0,1}, are square values, allowing zero, with exactly j zeros. No distinctness condition in this finite count. Necessarily j<=3.

Define alpha=1/(2(p+1)), and eta=quadratic character mod p. Set

    A=(p-1)/2 * [(p-eta(-1))/4 - (1+eta(2))/2],
    B=(p-1)*1[eta(2)=1] + (p-1)/2*1[eta(-1)=1],
    D=(A+B*alpha)/(p^2*(1-p^(-4))).

Then if N_p(k) counts distinct labelled square-value magic grids mod p^k as in the archive, the normalized limit is EXACTLY

    L_p = (C_0 + alpha*C_1 + alpha^2*C_2 + p^(-2)*D*C_3)
           / (p^3*(1-p^(-6))).

Furthermore N_p(k)/p^(3k)=L_p+O(p^(-k)) with absolute implied constant. Thus the finite mod-p census alone suffices to compute the whole prime-power asymptotic, once zero forms are distinguished by their rank. This is not a proof of existence of an integer square-magic grid.

## Proof

The nine linear forms are precisely the archive's magic-coordinate list, independently uniform (c,u,v) in Z_p^3. A unit which is square mod p lifts to a square in Z_p by Hensel; every nonzero nonunit square has even valuation and square leading unit. Among uniform elements of pZ_p the square probability is

    alpha = (1-1/p)/2 * sum_{j>=1} p^(-(2j-1)) = 1/(2(p+1)).

A primitive mod-p residue triple has zeros at coefficient points on an affine line of the 3x3 grid (or none if u=v=0). A nonvertical line meets at most three columns, a vertical line at most three rows. For p>=5 any three grid points collinear mod p are already collinear integrally: their determinant has absolute value at most 4, by the maximum triangle area in the side-two square. A collinear triple therefore has an integral midpoint and equals three consecutive evenly spaced points on a row, column or diagonal. Every two distinct forms are linearly independent mod p and hence their lift coordinates are jointly uniform in pZ_p^2 given their specified zero residues. This follows by a unit minor of their coefficient matrix and the uniform Haar measure under an invertible linear coordinate change.

For zero count 0,1,2 the lift probability is thus 1,alpha,alpha^2. With exactly three zero forms they lie in arithmetic progression x,y,z and z=2y-x. All three must be divisible by p^2; conditional on their mod-p zero state this occurs with probability p^(-2), since the rank is two. After dividing by p^2, the resulting uniform pair (x/p^2,y/p^2) in Z_p^2 must give three square values in arithmetic progression. Denote that probability D.

To compute D, consider a mod-p pair (x,y). In the all-nonzero valid case scale by the nonzero square y; the elementary character sum over t=x/y-1 with both 1+t and 1-t nonzero squares gives the displayed A (the archive density theorem proves this identity). If exactly one of the three entries is zero, x=0 or z=0 forces the other endpoint to be twice a nonzero square, giving the first term of B, while y=0 requires opposite nonzero squares, giving the second. Two zero entries force all three zero since p is odd. Thus mixed one-zero cases cost alpha, and all-zero cases can lift only if both coordinates are divisible by p^2, probability p^(-4) before conditioning. Dividing by p^2 reproduces D. Hence D=(A+B alpha)/p^2+p^(-4)D, as stated.

For the magic grid the all-zero mod-p case similarly requires all three coordinate variables divisible by p^2, since the forms span the coordinates over Z_p (for example c, c+u, c+v). That event has probability p^(-6), and division reproduces the full probability L. Adding primitive contributions and solving this recurrence proves the limit formula.

To relate Haar measure to finite distinct grids, a square mod p^k that is not a Z_p square must be zero mod p^k; any of nine forms has probability p^(-k) of being zero mod p^k. Also, each pair of distinct grid forms has a difference with at least one unit coefficient mod p; equality mod p^k costs p^(-k). Union bound on 9 zero possibilities and 36 collision pairs gives error <=45 p^(-k). Haar probability of exact collisions is zero, so the Haar limit is the same as the finite distinct limit.

## Exact finite base census (counts; decimal limits for orientation)

|p|C0,C1,C2,C3|A|B|L_p (approx)|
|--:|---|--:|--:|--:|
|5|2,0,0,4|2|2|0.01611214229|
|7|3,0,0,12|3|6|0.008795628697|
|11|25,0,0,0|15|0|0.01878288062|
|13|30,0,0,12|18|6|0.01365847031|
|17|40,0,0,64|24|24|0.008145512583|
|19|81,0,0,0|45|0|0.01180930190|
|23|99,44,0,44|55|22|0.008212820515|
|29|182,56,0,28|98|14|0.007500808665|
|31|195,0,0,60|105|30|0.006545831036|
|37|306,72,0,36|162|18|0.006059867824|
|43|525,0,0,0|231|0|0.006603192173|
|47|483,92,0,92|253|46|0.004661424852|
|59|1189,0,0,0|435|0|0.005789296861|

The finite census is exact by iterating all p^3 triples and all p^2 progression parameters with square support obtained by squaring residues. The normalization formula is rational for each p. C0 may count coincident mod-p grids (including constant arrays); retaining these is necessary for higher-lift distinctness.

## Cross-structure

The nine grid positions are a concrete affine coefficient arrangement. The three-collinear-zero stratum has a two-coordinate renewal factor 1/(1-p^-4), distinct from the full three-coordinate content factor 1/(1-p^-6). This merges the archive's collision-partition CRT, ordinary magic quasipolynomial, exact 64/63 dyadic renewal, and the 63-blocker two-sheet boundary idea: counting the lost labels without their rank is insufficient. No equality is asserted between those distinct carriers. In particular p=5 is not a numerical threshold for universal magic-square existence.
