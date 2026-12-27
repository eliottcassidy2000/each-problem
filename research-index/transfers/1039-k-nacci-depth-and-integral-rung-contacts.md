# Pass 1039 — k-nacci depth and integral rung contacts

Source: [Opus S140, 2026-03-21](https://github.com/eliottcassidy2000/math/commit/56cda80471798bb216bcc9f2036b4cfa7c3ef881), immutable manifest raw ordinal 776 / index 775. Previous pass S139 addressed the tribonacci profile lattice. This passage addresses the source's explicitly unresolved depth question and replaces its metaphorical covering tower with a literal integral overlap calculation.

## 1. Exact depth, not log(2)

Put g_p(X)=X^p−sum_{i=0}^{p−1}X^i for p≥2, rho_p its unique positive root >1. Then (X−1)g_p=X^p(X−2)+1; g_{p+1}=Xg_p−1; g_p(2)=1. The roots increase strictly to 2 (monotonic geometric sum equation sum_{i=1}^p rho^{-i}=1). Set t=2^{-p} and delta=2−rho_p. The exact relation is delta=t(1−delta/2)^{-p}.

The inverse near zero is analytic up to the positive critical value t_c=2/(p+1)*(p/(p+1))^p. Lagrange inversion gives
```
delta = sum_{k>=1} binom(pk+k−2,k−1) t^k / (k 2^(k−1)).
```
Indeed the inverse derivative vanishes only at delta=2/(p+1); alternatively the ratio of consecutive positive series coefficients tends to 1/t_c. At t=2^{-p} the desired root is the smaller positive solution: the function delta*(1−delta/2)^p is strictly increasing until 2/(p+1), and its value at delta=1 is t. Since 1>2/(p+1), t<t_c. The other solution is the spurious X=1 of the multiplied polynomial.

Since (1−t)^p≥1−pt≥1/2 and 2t≤2/(p+1), delta≤2t; also delta≥t. Taylor expansion with uniform remainder on 0≤delta≤2t (p delta bounded) yields delta=t+p t²/2+O(p²t³). Consequently
```
2^p(2−rho_p) = 1 + (p/2)2^(−p) + O(p²4^(−p))
rho_(p+1)−rho_p = 2^(−p−1) + (3p−1)4^(−p)/8 + O(p²8^(−p)).
```
The archived printout containing log(2) is wrong: the limit is exactly 1. Summing widths gives 2−phi as stated.

## 2. The actual winding register

For 1<R<rho_p, R^p(2−R)>1. Rouché on |z|=R shows z^p(z−2)+1 has p roots there; one is z=1. On the unit circle equality in |2−z|≥1 is possible only at 1, which is not a root of g_p. Thus g_p has p−1 roots strictly inside the disk; the winding is p−1 on 1≤R<rho_p, p on R>rho_p and **undefined at rho_p**. The remaining interior roots need not be nonreal or a regular polygon.

More precisely there is one radial point r(theta)∈(0,1] with r^p |2−r exp(i theta)|=1 for every 0≤theta≤2pi, since the log radial derivative is p−Re(z/(2−z))≥p−1. Along this closed curve the continuous phase h(theta)=p theta+arg(2−z) increases strictly from 0 to 2pi p. To see this, write a+ib=p−z/(2−z); the constant modulus condition gives d log r/dtheta=b/a, hence h'=a+b²/a>0. Each h=2pi j, j=0,...,p−1, locates exactly one root of the multiplied polynomial on or inside the unit circle. Since |arg(2−z)|≤pi/6 (tangent to the unit disk viewed from 2), its angle differs from 2pi j/p by at most pi/(6p). Delete j=0, the root 1. This makes the original winding picture exact without asserting a surface covering. A Schläfli symbol's curvature depends on p,q and metric normalization, not the sign of g_p; no OCF/OCR estimate follows from this radial count. In particular the Euler characteristic of the triangle 2-complex is n−binom(n,2)+c3, with no extra constant.

## 3. Exact integral contact between nonadjacent rungs

Define S_r=1+X+...+X^{r−1}, r≥2, and the overlap module
```
Q(p,r) = Z[X]/(g_p,g_(p+r)).
```
Iterate g_(j+1)=Xg_j−1: g_(p+r)=X^r g_p−S_r. Therefore Q(p,r)=Z[X]/(S_r,g_p). In the free rank-(r−1) lattice R_r=Z[X]/S_r, X^r=1 and g_p reduces to g_s where s=p mod r, with g_0=1. This is a *literal* periodic integral seam, not an inferred topological cover. It is finite because S_r has only roots of unity different from 1 and g_p has none on the circle. The special contacts are
```
p mod r = 0:    Q=0
p mod r = 1:    Q=Z/r
p mod r = r−1:  Q=(Z/2)^(r−1)
```
The last two descriptions coincide when r=2. Indeed g_1=X−1, evaluation S_r(1)=r; and g_(r−1)=2X^(r−1)−S_r=2X^(r−1) in R_r, where X is a unit. For r=1 the same iteration makes Q=0 since S_1=1.

When s=2 (r≥3), swap the order of the ring relations and use the rank-two Fibonacci companion A=[[1,1],[1,0]] for multiplication by X in Z[X]/g_2. A−I has determinant −1, so Q is the cokernel of A^r−I, with its two Smith factors
```
d = gcd(F_r,F_(r−1)−1)
D/d = (L_r−1−(−1)^r)/d,
```
where F_0=0,F_1=1 and L_r=F_(r−1)+F_(r+1). This follows from the entries of A^r and det(A^r−I)=1+(−1)^r−L_r. For example r=5,s=2 contact has order 11 and is cyclic; r=6,s=2 contact has order 16 and is (Z/4)^2. At r=3, s=2 agrees with (Z/2)^2. Thus two roots can have nearly the same real depth but entirely different modular overlap; consecutive rungs are comaximal, while nonadjacent ones may have many common residue directions.

## Replay

Independent integer multiplication-matrix determinants modulo S_r were evaluated for all 585 (p,r) with 2≤p≤40, 2≤r≤16. No determinant zero; 310 comparisons against the explicit special orders above agreed. Reproducible pseudocode (fraction-free determinant):
```
for r=2..16:
  for p=2..40:
    M = columns(remainder(X^j*g_p, S_r), j=0..r−2)
    d = abs(bareiss_det(M))
    assert d>0
    if p%r==0: assert d==1
    elif p%r==1: assert d==r
    elif p%r==r−1: assert d==2^(r−1)
    elif p%r==2: assert d==F[r+1]+F[r−1]−1−(-1)^r
```
The integral Smith assertions follow from the module identities, not solely the determinant replay.

## Cross-index

- [Newton S92q resultant/discriminant](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/05-knowledge/results/newton_overnight_s92q.out): determinants are a natural register, now sharpened to an actual quotient with torsion.
- [Two-five-eleven transfer matrix](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/04-computation/two_five_eleven_s90u.py): a separate finite run-length matrix realizes the same k-nacci recurrence; normalized depth does not determine finite word acceptance.
- [Heraclitus signed parent-cycle Smith factors](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/05-knowledge/results/heraclitus_cyclotomic_dyadic_smith_signed_parent_cycles_20261211.md): the cyclic sum quotient keeps integral seam information rather than just Fourier eigenvalues.

The peer's two-coordinate Smith correction in the regular tournament Laplacian is a parallel for retaining actual split cyclic lines rather than merely the determinant. No identification of these k-nacci contact groups with tournament tiling fibers has been established. Next test: for fixed residue s≥3, can the full Smith law as r varies be read from a small transfer with explicit named modular periods? The approximation and integral contacts are proved; the tessellation, OCR, and Hamilton-spectrum claims remain unproved.
