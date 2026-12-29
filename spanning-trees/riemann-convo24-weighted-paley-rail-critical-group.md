# Complementary Paley rails: integral critical group, weighed spokes and the prime-square seam

Conversation 50/87, passage 24 (lines 11047–11722, bytes [300940,316821), SHA256 2e6f1b18482f2418cf85b60ac5e2f9b75cee820b5c86ec2b022e677e7ed45a60). Entire passage examined. Its two-rail tree formula and the prime-square cross-bank are genuine constructions. We extend the rail tree count to an integral group law with an explicit linking pairing and solve the weighted prime-square case, including a spoke multiplicity divisible by the field prime. No new tree bijection or Moore existence claim.

## 1. Exact integral unit-spoke theorem (and pairing)

Let q be an odd prime power 1 mod 4, h=(q−1)/4. Let L,L' be the two complementary Paley Laplacians on the same labeled field. Their exact identities are

    L+L'=K=qI−J,  LL'=hK.

The latter follows from the conference spectrum (the product of the two nonconstant rail eigenvalues is qh); all matrices symmetric, the constants vanish. For t parallel spokes at each common site, t>=1 an integer, the total graph Laplacian is

    M_t = [[L+tI,-tI],[-tI,L'+tI]].

For t=1 the off-diagonal I permits integral elimination, not just a determinant factorization. The map

    (a,b) |-> a+(L+I)b

from Z^(2q) to Z^q induces an isomorphism coker M_1 -> coker ((h+1)K): the first block of relations is killed, the second becomes (L+I)(L'+I)−I=(h+1)K, and any (a,b) is equivalent to (a+(L+I)b,0) by adding a first-block relation. It preserves total chip sum. Since the complete graph Laplacian has Smith form 1,q (q−2 times),0, the critical group (torsion of the Laplacian cokernel) is

    Z/(h+1)  direct sum  (Z/[q(h+1)])^(q−2).

At Petersen q=5 this is Z/2 plus (Z/10)^3; at q=9 it is Z/3 plus (Z/27)^7. Thus the passage's q=9 count 3^22 is not a 22-dimensional elementary ternary register. Its integral order-27 lines carry an actual extension within the prime-square geometry. For any complementary connected pair with LL'=hK the same argument holds with integral h.

The map retains the linking form as well: represent a class by (c,0), where c has zero sum; for a second zero-sum vector d solve M_1(x,y)=(d,0) rationally on the orthogonal complement of the constant vector. Then y=d/[q(h+1)], x=(L'+I)d/[q(h+1)]. The critical-group pairing is therefore exactly c^T(L'+I)d/[q(h+1)] mod Z. The scalar group is independent of the conference eigenbasis but its labeled pairing still remembers L'. This is the relevant distinction from a bare Prüfer count.

## 2. Weighted graph: all primes away from the field characteristic

The nonzero eigenvalue on the relative-constant rail line is 2t, and each paired zero-sum block has determinant q(h+t). The matrix-tree theorem therefore gives

    tau = t q^(q−2)(h+t)^(q−1).

At a prime ell not dividing q, the constant and zero-sum site lattices split over Z_ell. The constant two-rail block has one free line and a torsion factor t. On the zero-sum block K=qI is a unit: change columns x=y+z, then replace the second block row by the sum of the original rows. The latter becomes qy+Lz; eliminate y in the first row to obtain L+t−L²/q=(h+t)I since L²=qL−qhI on zero sum. Thus the ell-primary critical group is exactly one line of exponent v_ell(t) and q−1 lines of exponent v_ell(h+t), omitting zero exponents. There is no restriction on ell|t or ell|h+t, including ell=2 when q is odd.

At the field prime p, q=p^f, if p does NOT divide t the same unit-spoke elimination works over Z_p and gives (h+t)K up to a unit. In particular its nontrivial p-exponents are v_p(h+t) once and f+v_p(h+t) repeated q−2 times, omitting zero.

## 3. The ramified spoke: p|t

Set a=v_p(t)>0; h+t is a unit. On the degree-zero lattice of the entire 2q-site graph write z=(z_1,z_2) with s(z)=sum(z_1)=−sum(z_2). By separating rail constants and inverting the zero-sum 2-by-2 block, the exact rational linking form is

    b(z,w) =
      [z_1^T L' w_1 + z_2^T L w_2 + t(z_1+z_2)^T(w_1+w_2)]/[q(h+t)]
      + s(z)s(w)/(qt)     mod Z_p.

Indeed on the paired zero-sum lattice the block inverse is [[L'+tI,tI],[tI,L+tI]]/[q(h+t)], while the relative constant mode contributes s(z)s(w)/(qt). Subtracting the separate constant components from z,w does not alter the displayed first numerator. The critical-group pairing is nondegenerate (equivalently use a reduced Laplacian inverse). Thus the full p-primary exponent is at most p^(f+a).

Take g=(e_i,−e_i), the transfer between actual matched sites. Its self-pairing is (qt+h)/[qt(h+t)], of valuation −f−a because the numerator is a unit. This one NAMED spoke-transfer class has exact order p^(f+a) and spans a nondegenerate cyclic direct summand. Every class is a combination of g and a vector z with s(z)=0. Project such z to the orthogonal complement of g. Its pairing with another projected w becomes

    b(z,w)−b(z,g)b(g,w)/b(g,g).

The two mixed terms have valuation >=−f (their relative-constant contribution vanishes), hence the correction has valuation >=a−f, and b(z,w) has valuation >=−f. Therefore the entire orthogonal complement has exponent at most p^f. This identifies the unique exceptional high line for EVERY odd Paley field size and every p-divisible t, independently of the lower Smith distribution.

For the remaining p-primary rank, reduce mod p. Since t vanishes, the two rails split mod p. The p-rank of L is exactly R=((p+1)/2)^f. Here is a direct proof. Mod p, with sites in F_q and d=(q−1)/2, every entry of L equals −(1+(y−x)^d)/2, including the diagonal, using q=0 in the field and the quadratic-residue test. Expand the binomial (y−x)^d. By Lucas its nonzero binomial coefficients occur at digitwise submasks of d, whose base-p digits are all (p−1)/2, so exactly R monomials occur. In the two independent Vandermonde evaluation bases the coefficient matrix on those retained powers is antidiagonal and invertible. The added constant J changes only its (0,0) entry, not the determinant (d>0, and the complementary entry of the inverse is zero). Thus the rank is R over F_q and hence over F_p, since original entries lie in F_p. L' has the same rank by the sign change of the quadratic character. The full torsion has p-rank 2q−2R−1 (subtract the one free line).

The determinant valuation from Section 2 is a+f(q−2). After removing the named p^(f+a) line, the residual rank and valuation are respectively

    rank = 2q−2R−2,
    total exponent = f(q−3),

and each remaining exponent is between 1 and f. Consequently for f=1,2 these two constraints determine every Smith factor.

* If q=p (p≡1 mod4) and p|t:
  the p-primary group is (Z/p)^(p−3) plus Z/p^(a+1).
* If q=p², every odd p and p|t:
  the p-primary group is
    (Z/p)^(2q−4R+2)  plus  (Z/p²)^(2R−4)  plus  Z/p^(a+2),
  R=((p+1)/2)².

Together with Section 2 this is a FULL all-prime Smith group description for all q=p,p² with q≡1 mod4 and all integer t>=1. For f>=3, we prove the distinguished line and rank/valuation constraints, but do not claim the intermediate factors are determined by those constraints. In particular q=9,t=3 gives four Z/3 lines, four Z/9 lines and one Z/27 line. When t=9 the first eight lines are the same and the final line becomes Z/81. The depth of the spoke valuation is moved into just one marked cyclic line in these prime-square cases.

## 4. Independent exact integer modular elimination

For q=5,13,9,25,49 and t=1,2,p,p² the p-primary laws and all nonfield primes in {2,3,5,7,11,13,17,19,23,29,31} were checked by exact modular elimination. This is 20 field-prime and 200 other-prime checks. One free line was retained in every elimination; depth seven exceeds every predicted exponent in this bank. Selected outputs:

| q | t | p-primary nonunit exponents with multiplicity |
|---|---|---|
|5|5|1 twice,2 once|
|9|1|1 once,3 seven times|
|9|3|1 four,2 four,3 one|
|9|9|1 four,2 four,4 one|
|25|5|1 sixteen,2 fourteen,3 one|
|49|49|1 thirty-six,2 twenty-eight,4 one|

Replay:

```python
from collections import Counter
def rails(p,f):
    q=p**f
    if f==1:
        sq={x*x%p for x in range(1,p)}
        A=[[int((j-i)%p in sq) for j in range(q)] for i in range(q)]
    else:
        X=[(x,y) for x in range(p) for y in range(p)]
        d=next(i for i in range(1,p) if pow(i,(p-1)//2,p)==p-1)
        sq={((x*x+d*y*y)%p,2*x*y%p) for x,y in X if x or y}
        A=[[int(((Y[0]-Z[0])%p,(Y[1]-Z[1])%p) in sq) for Y in X] for Z in X]
    L=[[(q-1)//2*(i==j)-A[i][j] for j in range(q)] for i in range(q)]
    Lp=[[q*(i==j)-1-L[i][j] for j in range(q)] for i in range(q)]
    return L,Lp
def smith(A,p,depth):
    P=p**depth; A=[[x%P for x in row] for row in A]; v=0; out=[]
    while A and v<depth:
        n=len(A); ij=next(((i,j) for i in range(n) for j in range(n) if A[i][j]%p),None)
        if ij is None:
            A=[[x//p for x in row] for row in A]; P//=p; v+=1; continue
        i,j=ij; A[0],A[i]=A[i],A[0]
        for row in A: row[0],row[j]=row[j],row[0]
        inv=pow(A[0][0],-1,P)
        A=[[(A[i][j]-A[i][0]*inv*A[0][j])%P for j in range(1,n)] for i in range(1,n)]
        out.append(v)
    return Counter(a for a in out if a),len(A)
def val(x,p):
    v=0
    while x%p==0:v+=1;x//=p
    return v
for p,f in [(5,1),(13,1),(3,2),(5,2),(7,2)]:
    q=p**f; L,Lp=rails(p,f); h=(q-1)//4
    assert all(sum(L[i][k]*Lp[k][j] for k in range(q))==h*(q*(i==j)-1)
               for i in range(q) for j in range(q))
    for t in (1,2,p,p*p):
        M=[[L[i][j]+t*(i==j) for j in range(q)]+[-t*(i==j) for j in range(q)] for i in range(q)]+[
            [-t*(i==j) for j in range(q)]+[Lp[i][j]+t*(i==j) for j in range(q)] for i in range(q)]
        for ell in set([p,2,3,5,7,11,13,17,19,23,29,31]):
            S,free=smith(M,ell,7)
            if ell!=p:
                u,v=val(t,ell),val(h+t,ell); want=Counter([u]*(u>0)+[v]*(q-1)*(v>0))
            elif t%p:
                v=val(h+t,p); want=Counter([v]*(v>0)+[v+f]*(q-2))
            elif f==1:
                want=Counter({1:q-3,val(t,p)+1:1})
            else:
                R=((p+1)//2)**f
                want=Counter({1:2*q-4*R+2,2:2*R-4,val(t,p)+2:1})
            assert free==1 and S==want
```

## 5. Three archive lenses and peer

- [Petersen's Kneser-Cayley chart](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17) keeps the small numerical invariants of the base graph visible; here the 2000 is upgraded to actual invariant factors.
- [Bass/cut-cycle sandpile split](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b) separates the determinant of a graph Laplacian from its cycle register. We distinguish a determinant from its full integral cokernel and from its marked linking form.
- [Paley arborescence relaxation](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6) exhibits a regular Paley determinant law. Here complementary graph eigenvalues cancel into an actual integer matrix product, then the field-prime rank is recovered in a completely different Vandermonde chart.
- [Peer's arbitrary-rail spoke counting criterion](https://github.com/eliottcassidy2000/each-problem/commit/b7ef607e40978687fbd502285ab540970c0b1e1a) and [named conditional covariance](https://github.com/eliottcassidy2000/each-problem/commit/81754ee2c69703f67ecf529c1d23cfe266a16132) retain the physical spokes in tree sampling. The present marked chip-transfer line retains the same physical index in an integral critical group but is not a distribution-preserving tree surgery.

Next: for f>=3 and p|t, can the intermediate exponents be obtained by a Lucas digit/Jacobi-sum decomposition of the Schur form on the zero-sum rails, not just its rank? The exact prime-square seam already explains why the 3² grid's group differs substantially from a ternary coordinate register. No unrestricted graph-existence conjecture is solved.
