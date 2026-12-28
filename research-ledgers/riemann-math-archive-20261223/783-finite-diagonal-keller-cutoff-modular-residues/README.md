# Transfer 783 — Finite diagonal symmetry cutoff and complete modular hyperbolic Keller classification

Source death-star:2026-07-20:S59q ([actual THM-1345 source](https://github.com/eliottcassidy2000/math/commit/c38196bfcdd583c452e023d32aa54cbe9a4f3024)), which proves the C*-equivariant plane case in characteristic zero. The earlier [Transfer 775](https://github.com/eliottcassidy2000/each-problem/commit/c3fc32c4ff0cb9b91f4bb78d1752a4aaf40abb6c) covered all diagonal weight signs, including zero weights. Here extend in two genuinely different directions: finite torus subgroups, and the exact positive-characteristic failure of the hyperbolic leading-coefficient argument. Full complex JC2 remains open.

## 1. Marked exponent lattice for a normalized plane map

Over C let F=(P,Q) be a Keller map, F(0)=0 and JF(0)=I. A diagonal finite group action that commutes with the map allows these normalizations by affine changes of target commuting with the specified action. For each nonzero nonlinear coefficient in the first or second component mark the **shift vector** v=(i,j)−e_1 or (i,j)−e_2, respectively. Let L be the subgroup of Z² they generate; P=x+sum_v a_v x^(v1+1)y^v2 and Q=y+sum_v b_v x^v1 y^(v2+1), omitting inadmissible monomials. All shifts have positive coordinate sum between 1 and D−1 for D=max(deg P,deg Q), and each coordinate is at least −1.

The full group of diagonal symmetries in these coordinates is Hom(Z²/L,C*), because every monomial must preserve its own character. If rank L≤1, there is a nontrivial C* symmetry and the already proved plane equivariant Keller theorem applies. If rank L=2, this group is finite of exact order I=[Z²:L], the gcd of all pair determinants (Smith theory). A finite symmetry subgroup is not merely a list of observed eigenvalues: its order divides this exact index.

The convex hull of admissible shifts is contained in the polygon obtained by translating the degree-D monomial triangle by −e_1 or −e_2 and discarding sums below 1. The maximum absolute two-vector determinant is D²−1, attained between (-1,D) and (D,-1), by checking the vertices (1,0),(D−1,0),(-1,D),(-1,2),(0,1),(0,D−1),(D,-1),(2,-1). Hence I≤D²−1 if finite; this first support-only bound does not use Keller.

## 2. The **half-area cutoff** for Keller maps

Suppose rank L=2 and I>(D²−1)/2. Any nonzero determinant of supported shifts is then ±I. Choose two independent shifts v,w. They form an integral basis of L because their determinant is I. Every other shift has basis coordinates in {−1,0,1}; no opposite pair can occur since all sums v1+v2 are positive. The two diagonal directions (1,1) and (1,−1) cannot both occur, as their determinant is 2. Therefore the entire support has at most three nonzero shifts, and if three, relabel two of them so the third is their sum. This argument is exact even when two shifts are collinear: their multiples in any nonzero determinant must stay ±I.

For two independent shifts v,w, the coefficient of the Jacobian at each shift is the linear divergence (v1+1)a_v+(v2+1)b_v, since neither is a sum of two support vectors. The coefficient at 2v is (1+v1+v2)a_v b_v, and similarly at 2w. Those coefficients must vanish. Since positive coordinate sums make the prefactors nonzero in characteristic zero, each of v,w belongs to exactly one component: a pure shear shift (-1,a) with a≥2, or (b,-1) with b≥2. If the shifts are opposite types, the mixed Jacobian coefficient at v+w is nonzero, contrary to Keller. If the same type, the map is an elementary shear, and I=|a−b|≤D−2.

For three shifts v,w,u=v+w, exactly the same linear/2v/2w argument applies to v,w. They cannot be of the same type because u would have an inadmissible coordinate −2. In opposite types, u=(b−1,a−1) after naming v=(-1,a),w=(b,-1). At 2u the square coefficient forces u to belong to only one component. If u belongs to P, its mixed term with Q_w at u+w has coefficient proportional to det((b,a−1),(b,0))=−b(a−1)≠0. If u belongs to Q, its mixed term with P_v at u+v is similarly nonzero. In either case no other sum of shifts or linear term has that exponent because v,w are independent. Contradiction. This disposes of every possible support in the high-index region.

**Conclusion.** A normalized complex plane Keller map commuting with a faithful finite diagonal group of order >(D²−1)/2 is an automorphism: if rank L=2 the argument forces an elementary shear or a contradiction, and rank≤1 is the torus case. The finite-diagonal Klein-group/odd-group situation is not asserted here outside this bound. In particular the degree D is measured in the actual diagonalized coordinates, not an arbitrary nonlinear conjugate. This is independent of [Miyanishi's even-order small-group theorem](https://arxiv.org/abs/2110.06709).

## 3. The sharper, optimal bound for actual automorphisms

If F is known to be an automorphism and has finite full diagonal symmetry G, then |G|≤D−1. In contrast with §2 this direction uses the Jung–van der Kulk degree reduction for plane automorphisms.

If the two coordinate characters of G agree, G consists of scalars and any nonlinear monomial of degree d gives lambda^(d−1)=1; done. If they differ, two coordinate polynomials of equal degree greater than one cannot have proportional leading forms. Jung–van der Kulk says that if their unequal degrees are d>e, the top form of the degree-d coordinate is a scalar multiple of the other top form to power d/e, an integer, and subtracting that power reduces the degree. Its characters match by comparing leading forms, so each elementary reduction commutes with G. Group successive reductions on the same coordinate, until the degree of that coordinate is strictly less than the other (equal nonlinear degrees are impossible). The resulting alternating elementary factors have maximum degrees d_i≥2 whose product is D: reverse the reductions from the linear map, and at each alternating step the new high degree is d_i times the previous high degree. The endpoint linear maps are equivariant and the nonlinear reductions preserve the normalized linear part.

If both directions occur, pick one maximal exponent a in an x-shear and b in a y-shear. Their relations chi_x=chi_y^a, chi_y=chi_x^b give |G|≤ab−1≤D−1 (faithfulness follows from the two characters). If only one direction occurs, either one monomial gives infinite diagonal symmetry, or two distinct exponents a,b give |G|≤|a−b|≤D−2. This proves the bound. The standard degree reduction and decomposition are classical; see also [Furter's degree-of-inverse discussion](https://www.math.u-bordeaux.fr/~jpfurter/onTheDegreeOfTheInverseOfAnAutomorphismOfTheAffineSpace.pdf) for the plane polynomial-automorphism background.

The bound is attained at every D≥2 by

    F=(x+(x+y)^D, y−(x+y)^D).

It has determinant 1 and inverse obtained by reversing the sign of the power, since x+y is preserved. Its shift lattice has rank two and gcd of determinants D−1; the diagonal symmetry is precisely scalar lambda^(D−1)=1, as is also seen from comparing the x^D,y^D and neighboring monomials in both components. Two successive opposite pure shears of degrees a,b similarly give exact finite cyclic order ab−1.

Thus an actual complex Keller counterexample with finite diagonal symmetry of order I≥D would be certified noninvertible by the sharper bound, and the preceding cutoff confines that asymmetric target to the interval

    D ≤ I ≤ floor((D²−1)/2).

This is a *conditional diagnostic*, not an existence claim. Counterexamples with smaller symmetry or no diagonal subgroup remain entirely possible. The degree/character index is an integer support constraint, not an implication from a large order alone in arbitrary coordinates.

## 4. Positive characteristic: exact classification of hyperbolic weights

Let k be algebraically closed of prime characteristic p, r,s positive coprime integers, and require the full multiplicative-torus action with weights (r,−s) in the same source/target coordinates. Then as in the source

    u=x^s y^r,  P=x A(u), Q=y B(u),
    det JF=A B+u(s A' B+r A B')=c∈k*.

(The derivatives are in u. Also with standard {x,y}=1, ad_xy=y partial_y−x partial_x; the source's stated sign for its Hamiltonian generator is reversed. That convention correction does not change the grading theorem.)

The characteristic-zero top coefficient, 1+s deg A+r deg B, can now vanish. There is a complete residue classification.

First A(0)B(0)=c. Any common nonzero root is impossible: at such a root each determinant term vanishes. If s=0 in k, the equation is A(B+r u B')=c, forcing A constant; allowed B consists exactly of c/A plus monomials of degrees k with 1+r k=0 mod p. If r=0, swap. Both cannot vanish since r,s coprime. When r,s are nonzero in k, every root of A or B is simple: evaluate the displayed equation at a root and use c≠0.

Fix an arbitrary polynomial A with A(0)≠0 and simple roots (constant allowed). Define integers k0,j0 in {0,...,p−1} by

    k0 ≡ −1/r mod p  (so k0>0),
    j0 ≡ −s/r mod p,
    B0=u^k0 A^j0.

The homogeneous linear equation in B has B0 as a nonzero solution, since r u B0'/B0=−1−s u A'/A. Writing B=B0 h reduces the Keller equation to

    h'=c/(r u^(k0+1) A^(j0+1)) = R(u).

**A polynomial B exists iff the ordinary simple-pole residues of R vanish at 0 and every root of A.** Indeed R is proper rational; its pole orders are k0+1≤p and j0+1≤p because A is squarefree. In characteristic p an antiderivative has no simple-pole term in its derivative, and every term (u−lambda)^(-e), 2≤e≤p, can be integrated since e−1 is a unit. This proves necessity and sufficiency by partial fractions (no polynomial-part obstruction here). For a residue-free R, integrate those terms with zero polynomial part, giving h_* with pole orders at most k0 at zero and j0 at each root. Multiplying by B0 clears the entire denominator, giving a polynomial B_*=B0 h_* of degree smaller than deg B0 (h_* vanishes at infinity). Every polynomial solution is then precisely

    B = B_* + B0 C(u^p),          C(T)∈k[T].

To see why, h−h_* has derivative zero, so belongs to k(u^p); any finite pole there has order divisible by p. The zeros of B0 all have order <p, so multiplying by B0 cannot hide a pole. Thus h−h_* must be polynomial in u^p. In particular the low-degree particular B_* is unique and all higher coefficients are a free Frobenius parameter. This is an exact finite observer for the consistency of a fixed A; it is not an assertion that the number of residues is bounded as deg A grows.

When r=s modulo p, there is a simpler equivalent formula: with C=A B, C+r u C'=c, so C=c+u^k0 H(u^p), with arbitrary H, and all factorizations of these C give the solutions. For general nonzero r,s, examples with both A and B nonconstant come immediately from A=1+u^m with 1+s m=0 mod p and 1≤m<p; B=1 solves the equation for c=1, then B=1+B0 gives both nonconstant. This family is exact for every such weight pair.

## 5. The geometric fiber profile is explicit and the degree is wild

If either A or B is nonconstant then F is not an automorphism: over an algebraically closed field a coordinate polynomial is irreducible, whereas x A(x^s y^r) or y B(x^s y^r) is reducible. Conversely constant A,B give a diagonal automorphism. Thus the characteristic-zero theorem fails in positive characteristic for the specified class, and the residue classification enumerates its entire failure mechanism.

On the nonzero target torus, U=P^s Q^r must be

    f(u)=u A(u)^s B(u)^r,
    f'=c A^(s−1) B^(r−1).

For any nonzero target coordinates the polynomial f(u)−U has exactly d=1+s deg A+r deg B distinct roots (all exclude 0 and roots of A or B), and each gives the unique preimage x=P/A(u),y=Q/B(u). At P=0,Q≠0 there is always the x=0 preimage and s preimages per root of A, since A roots nonzero simple and if there are any then p does not divide s; y is fixed nonzero. Similarly Q=0,P≠0 has 1+r deg B points. At the origin there is only the origin because A,B have no common roots and A(0),B(0) are units. All maps in this class are surjective étale (though often nonproper), with exact geometric fibers:

|target stratum|fiber count|
|---|---:|
|P Q ≠0|d|
|P=0,Q≠0|1+s deg A|
|Q=0,P≠0|1+r deg B|
|origin|1|

Moreover in every nontrivial case, d is divisible by p: the leading coefficient in det JF is (1+s deg A+r deg B) A_top B_top and must vanish. Consequently no prime-to-p geometric degree counterexample occurs in this hyperbolic torus class. This is a scope distinction from the recent characteristic-two [degree-three separable plane counterexample](https://arxiv.org/abs/2608.02634). Example r=s=1, A=1+u^(p−1), B=1+u^(p−1)A^(p−1) has d=p² and both axes have intermediate fibers. No claim of solving characteristic-zero JC2 is made.

## 6. Three fresh archive connections and peer

- [Marked Newton interpolation lattice](https://github.com/eliottcassidy2000/abstract-structures/commit/2a3d97bea4f52137cac9fc2444da1cdf96c915ba): the exact integer evaluation lattice controls sibling-gap residues. Here the gcd of marked shift minors is the actual torus symmetry index; real rank alone misses the finite group.
- [Eighteen in pinned Pascal weight and centered Keller mate](https://github.com/eliottcassidy2000/numerology/commit/2583f44797ff46dd9a86fc00be7fd3fedf4b156b): the degree of a leading mate survives centering, which cautions that nonlinear conjugation changes our D cutoff. The degree bound is in the named diagonal frame.
- [Hyperplane zeta register before and after Galois fusion](https://github.com/eliottcassidy2000/translations/commit/a0190cfadb991a203e5336c047c23f23de2e5fb7): character support versus signed coefficients are distinct. Here integer monomial shifts, not eigenvalue multiplicity alone, determine the symmetry.
- [Peer's octahedral integral index](https://github.com/eliottcassidy2000/each-problem/commit/4d388191b716834367cb5dd185f39691b9de7793) keeps the Smith glue after real Hodge splitting. The exponent lattice here likewise retains finite torsion, while the modular ODE has a separate named residue obstruction. It extends our [Cartier center correction](https://github.com/eliottcassidy2000/each-problem/commit/8fb6850c5cb3ada88494fd04a39372824c787c94) at the level of a torus-equivariant Keller map rather than just a fixed-position symplectic lift.

## 7. Exact replay

The following independent computations check 2,578 split-root residue systems over F_2,F_3,F_5,F_7, of which 982 are soluble, compare 392 cases to a direct modular linear rank test, verify the support determinant maxima for 99 degree bounds and the two sharp families at 93 parameter choices. The all-field classification, degree cutoff and geometric count are proved above.

```python
from itertools import combinations, product
from math import comb,gcd
import random
def trim(a):
    while len(a)>1 and not a[-1]:a.pop()
    return a
def add(a,b,p):
    return trim([((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0))%p for i in range(max(len(a),len(b)))])
def scale(a,k,p):return trim([x*k%p for x in a])
def mul(a,b,p):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]=(c[i+j]+x*y)%p
    return trim(c)
def pw(a,k,p):
    b=[1]
    for _ in range(k):b=mul(b,a,p)
    return b
def deriv(a,p):return trim([i*a[i]%p for i in range(1,len(a))] or [0])
def divlin(a,l,p):
    b=[0]*(len(a)-1); rem=a[:]
    for i in range(len(a)-1,0,-1):
        b[i-1]=rem[i];rem[i-1]=(rem[i-1]+l*rem[i])%p
    assert rem[0]==0
    return trim(b)
def det(A,B,r,s,p):
    return add(mul(A,B,p),[0]+add(scale(mul(deriv(A,p),B,p),s,p),scale(mul(A,deriv(B,p),p),r,p),p),p)
def solve(A,roots,r,s,p):
    k=(-pow(r,-1,p))%p;j=(-s*pow(r,-1,p))%p
    B0=[0]*k+pw(A,j,p)
    den=[0]+mul(A,B0,p)
    terms=[]
    for l,e in [(0,k+1)]+[(z,j+1) for z in roots]:
        Q=den[:]
        for _ in range(e):Q=divlin(Q,l,p)
        t=[sum(Q[i]*comb(i,h)*pow(l,i-h,p) for i in range(h,len(Q)))%p for h in range(e)]
        inv=[pow(t[0],-1,p)]
        for h in range(1,e):inv.append(-inv[0]*sum(t[i]*inv[h-i] for i in range(1,h+1))%p)
        if inv[e-1]:return B0,None
        for h in range(e-1):
            d=e-h-1
            part=B0[:]
            for _ in range(d):part=divlin(part,l,p)
            terms.append(scale(part,-inv[h]*pow(d*r,-1,p),p))
    B=[0]
    for part in terms:B=add(B,part,p)
    return B0,B
def linpossible(A,r,s,p,N):
    cols=[det(A,[0]*i+[1],r,s,p) for i in range(N)]
    M=max(map(len,cols))
    matrix=[[a[i] if i<len(a) else 0 for a in cols]+[int(i==0)] for i in range(M)]
    k=0
    for i in range(N):
        j=next((j for j in range(k,M) if matrix[j][i]),None)
        if j is None:continue
        matrix[j],matrix[k]=matrix[k],matrix[j]
        q=pow(matrix[k][i],-1,p);matrix[k]=[x*q%p for x in matrix[k]]
        for j in range(k+1,M):
            q=matrix[j][i]
            if q:matrix[j]=[(x-q*y)%p for x,y in zip(matrix[j],matrix[k])]
        k+=1
    return not any(row[-1] and not any(row[:-1]) for row in matrix)
rng=random.Random(783)
N=0;ok=0;rk=0
for p in [2,3,5,7]:
  for h in range(p):
    for roots in combinations(range(1,p),h):
      A=[1]
      for l in roots:A=mul(A,[-l%p,1],p)
      for r,s in product(range(1,p),repeat=2):
        B0,B=solve(A,roots,r,s,p)
        if B is not None:
          assert len(B)<len(B0) and det(A,B,r,s,p)==[1]
          assert det(A,add(B,mul(B0,[1]+[0]*(p-1)+[1],p),p),r,s,p)==[1]
          ok+=1
        if p<=5 or rng.randrange(20)==0:
          assert linpossible(A,r,s,p,len(B0)-1)==(B is not None);rk+=1
        N+=1
print('residue cases',N,'solvable',ok,'independent linear rank checks',rk)

# exact geometric support determinant maximum
for D in range(2,101):
    V=[(i-1,j) for i in range(D+1) for j in range(D+1-i) if i+j>=2]+[(i,j-1) for i in range(D+1) for j in range(D+1-i) if i+j>=2]
    # convex hull extreme sufficient for all pairs, check over full support for small D
    vertices=[(1,0),(D-1,0),(-1,D),(-1,2),(0,1),(0,D-1),(D,-1),(2,-1)]
    assert max(abs(a*d-b*c) for (a,b),(c,d) in product(vertices,repeat=2))==D*D-1
    if D<=15:assert max(abs(a*d-b*c) for (a,b),(c,d) in product(V,repeat=2))==D*D-1
print('support maxima 99 degree bounds')

# Sharp characteristic-zero automorphism examples by support lattice gcd.
from functools import reduce
def idx(V):
    return reduce(gcd,(abs(a*d-b*c) for (a,b),(c,d) in combinations(V,2)),0)
for D in range(2,31):
    V=[(i-1,D-i) for i in range(D+1)]+[(i,D-i-1) for i in range(D+1)]
    assert idx(V)==D-1
for a,b in product(range(2,10),repeat=2):
    V=[(-1,a)]+[(b-j,a*j-1) for j in range(b+1)]
    assert idx(V)==a*b-1
print('sharp automorphism support examples',29+64)
```
