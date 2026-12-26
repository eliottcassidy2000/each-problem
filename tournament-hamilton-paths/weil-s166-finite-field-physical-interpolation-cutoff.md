# S166 transfer: exact finite-field interpolation cutoff of the entire physical guard language

Sources: [S166 physical interpolation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/collision_banks/NOTE.md), and [S164 transfer's elementary shears](https://github.com/eliottcassidy2000/each-problem/commit/c15dd0eea2b02d41c248588e03a403029c64b6c6). The archived interpolation banks operate over Q and optimize word length. Here we allow arbitrary finite positive words, reduce their actual states mod p, and ask for the exact maximum degree for which *any* identity bank can be complete. No Keller-map, tournament-spectrum or physical deformation result.

Let p>=5 be prime. Put C=[[0,1,0],[1,1,1],[1,0,0]], D=[[1,0,1],[0,2,0],[0,0,0]], v0=(1,2,0), and L={d=0} in F_p³. Let ell be the orbit length of this plane under C. Equivalently ell is the order of the class of C in PGL3(F_p): if e3^T C^ell is proportional to e3^T, the same proportionality holds for its cyclic row orbit e3^T,e3^T C,e3^T C², which is a basis. Thus C^ell is scalar. Conversely scalar returns fix every plane.

The physical state image, apart from a possibly reachable zero vector, is **exactly** the union of the nonzero points of ell distinct planes C^j L. Any word lies on one plane by taking its final C-run after the last D (or the seed). Conversely the shears by three in the S164 transfer generate every elementary shear on L modulo p, since 3 is a unit. They are realized by positive physical words using finite permutation orders to replace inverses. Elementary elimination sends (1,2) to any nonzero pair over F_p, so every nonzero point of L is realized; append C^j. This is modular physical reachability, not real positive-cone coverage.

## Homogeneous polynomials

Evaluation on all reachable states detects every homogeneous polynomial of degree delta iff
0<=delta<=min(ell-1,p).
For sufficiency, use delta+1 distinct orbit planes in order. In the k-th plane, at most k projective points lie in its intersections with the previously used planes. The remaining p+1-k points include delta-k+1 distinct projective points since delta<=p. A residual homogeneous polynomial of degree delta-k that vanishes at all those points vanishes on the plane (binary projective form with more distinct roots than degree). Thus one can divide by the corresponding linear plane equation at each step. This forces delta+1 distinct factors in degree delta, impossible for a nonzero polynomial. Moreover choosing exactly delta-k+1 physical representatives at each step gives a minimal bank of binom(delta+2,2) evaluations, without claiming the optimal word length over F_p.

For necessity the product of the ell defining plane forms vanishes on the entire reachable image and is nonzero of degree ell. Also s^p u-s u^p is a nonzero homogeneous polynomial of degree p+1 vanishing at every F_p point. Multiplying either obstruction by a monomial gives failure at each larger degree. The two obstructions are genuinely distinct: finite field function aliasing and physical reset-plane recurrence.

## Affine polynomials of bounded total degree

Evaluation detects every polynomial of total degree <=delta iff
0<=delta<=min(ell-1,p-1).
Necessity uses the same plane product and the nonzero degree-p polynomial s^p-s. For sufficiency, use delta+1 planes. On the first plane a polynomial of total degree <=p-1 vanishing at all nonzero F_p² points is identically zero: restrict to p-1 parallel lines not passing through the origin (p points each), factor all those lines, and use one nonzero point of the remaining line. On the k-th plane for k>=1, after factors are removed the residual degree is <=delta-k<=p-2. There are at least p+1-k remaining directions avoiding previous planes. On each such direction line the residual has p-1 distinct nonzero scalar roots, more than its degree, so vanishes on that line. There are more of these lines than the residual degree, and it vanishes identically on the plane. Divide and continue. This also handles the case the origin itself is missing from the physical orbit. The dimension-optimal bank exists by selecting independent evaluation rows (explicit optimal word length is not asserted).

## Exact period examples

The row sequence starts at (0,0,1) and updates (a,b,c)->(b+c,a+b,b) mod p. Count until it first returns proportional to (0,0,1), which occurs before or at p²+p+1, the size of the entire projective plane. Exact replay for primes 5..101:
p:ell = 5:31, 7:16, 11:110, 13:56, 17:96, 19:120, 23:553, 29:140, 31:331, 37:469, 41:560, 43:308, 47:46, 53:52, 59:3541, 61:620, 67:1519, 71:5113, 73:1776, 79:1040, 83:287, 89:8011, 97:3169, 101:680.
In particular p=47 first fails in degree 46 by the reset-plane product, before the finite-field degree-48 obstruction. p=53 similarly first fails in degree 52. Their characteristic polynomial z³-z²-z-1 splits into three distinct roots, so the projective order divides p-1, as seen here. At p=5 the first homogeneous failure is instead degree six from Frobenius.

Reproduce:
```python
for p in range(5,102):
    if any(p%d==0 for d in range(2,int(p**.5)+1)):continue
    a,b,c=0,0,1
    ell=0
    while True:
        a,b,c=(b+c)%p,(a+b)%p,b%p
        ell+=1
        if a==b==0:break
        assert ell<=p*p+p+1
    print(p,ell,min(ell-1,p),min(ell-1,p-1))
```
The all-degree proofs use only the physical plane decomposition and exact modular shears; the table is a finite control.

## The remaining two primes
Modulo 3 the same full-plane reachability is finite-exact: the A,B,F orbit of (1,2) is (1,2),(1,1),(2,0),(2,1),(0,2),(2,2),(1,0),(0,1), all eight nonzero pairs. The C plane orbit has ell=13 by the row recurrence above. The same polynomial argument therefore gives homogeneous cutoff 3 and affine cutoff 2. Modulo 2, the original C,D orbit has precisely two states (1,0,0) and (0,1,1): C swaps them, D sends both to (1,0,0). Hence even the entire physical word language cannot detect the nonzero linear form u+d. Both cutoffs are 0. These two finite cases use the literal physical transition, not the odd-modulus shear assertion.
