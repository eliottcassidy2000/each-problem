# The ternary central-lift repetition ladder is now exact

31 December 2026. This completes the last open residue s=2 mod 4 for Hadamard's explicit F_3^8 three-character bank. It complements [the binary triple's odd/even law](gauss-three-central-character-parity-lift-obstruction-20261231.md) and [the primary-exponent middle-layer theorem](gauss-central-lift-prime-power-middle-layer-law-20261231.md). No geometric-origin conjecture is asserted.

## Input

Let X=F_3^8 and take A=[[0,I4],[-I4,0]]. B,C are alternating, strict upper triangular entries in ascending row-major order:
```
B=0201012211101102112022222112
C=1010200110212121221112001111
```
All 13 projective scalar combinations of these three forms have rank 8, hence every nonzero scalar character is symplectic. Independently checked: the coefficient operators T=A^(-1)B and U=A^(-1)C generate M_8(F_3), with independent new word counts at lengths 0--7 equal to (1,2,4,8,11,16,17,5).

Repeat the three marked forms s times by orthogonal direct sum. If a common isotropic L has dimension 4s, it is A-Lagrangian and invariant under simultaneous T,U. Their generated matrix algebra implies L=X tensor W for W<=F_3^s. This follows directly using every matrix unit to separate and transport multiplicity coordinates. Then the common isotropic condition is exactly W orthogonal to itself for the standard dot form. Its half-dimensional isotropic space exists iff s is divisible by 4: odd s is excluded by dimension; even s=2r has determinant 1, split iff (-1)^r is square, which in F_3 is iff r even. Thus for other s every common isotropic dimension is at most 4s-1.

## New exact two-copy witness

Use the following seven rows in F_3^16 (one eight-coordinate block on each side). They are independent and pairwise isotropic for each of A⊕A, B⊕B and C⊕C.

```
10000000 11121100
01000000 22210010
00100000 02110012
00010000 10200201
00001002 01001211
00000101 00111211
00000010 10211101
```

Their first seven columns form the identity, so dimension is exactly 7. Direct matrix multiplication checks all 147 Gram entries (three symmetric-index 7x7 matrices over F_3) are zero. This proves the missing maximum for s=2 is 7, not 6. Since full rank 8 is impossible, the defect is exactly one.

In one copy the common 3-plane span(e1,e4+e6,e3+e7) (one-indexed) gives defect one (Hadamard's seed). On four copies the dot form is split, giving defect zero. For s odd, the dot form decomposes into hyperbolic pairs and one anisotropic line; tensor X with the isotropic half of those pairs and the 3-plane with the remaining line (on a line any nonzero scalar multiple of the bank has the same isotropic spaces). For s=2 mod4 append the new two-copy 7-space to any number of four-copy split blocks. Consequently the exact common maximal dimension and minimum joint central cover are
```
alpha(s) = 4s - 1[4 does not divide s]
least cover = 3^(4s + 1[4 does not divide s]).
```
Every individual scalar character and every pair needs only 3^(4s). The joint deficit table is (0,1,1,1) in order of residues 0,1,2,3, not an unproved periodic extrapolation.

By the primary-exponent theorem the identical integer matrices with kernel (Z/3^e)^3 give exact least cover
```
3^(4se + 1[e odd]*1[4 does not divide s]).
```
Actual complex central isogenies realizing these commutators are available via the Weyl construction in the two earlier papers.

## How the witness was found

Instead of searching all seven-dimensional subspaces of F_3^16, consider graphs of anti-isometries between hyperplanes in the two copies. For each projective normal v relative to A, compute the thirteen lines (A_j)^(-1) A v, one radical of every labeled scalar combination restricted to that hyperplane. Their configurations must agree projectively under any proposed anti-isometry. Greedily choose a basis of marked lines and canonically normalize signs using a spanning tree in the support graph of the remaining points. This produces 3,253 classes for 3,280 normals, with 3,244 singleton classes and nine classes of size four. Exactly 40 configurations have span rank six instead of seven. In the full-rank case the marks fix an isomorphism up to sign; the remaining case leaves one dimension to extend. Of 3,388 pairs of equal fingerprints, sixteen pass the three-form anti-isometry on the marked span. An extension of one of these rank-six matches gives the seven displayed rows. This discovery procedure is auxiliary: the final result only needs the literal matrix certificate plus the algebra guard.

## Exact replay (Python 3)

```python
from itertools import product
p=3;n=8
A=[[int(i<4 and j==i+4)-int(i>=4 and j==i-4) for j in range(n)] for i in range(n)]
def dec(s):
    M=[[0]*n for _ in range(n)];it=iter(map(int,s))
    for i in range(n):
        for j in range(i+1,n):
            M[i][j]=next(it);M[j][i]=-M[i][j]
    return M
B=dec("0201012211101102112022222112")
C=dec("1010200110212121221112001111")
def rank(M):
    M=[[x%p for x in r] for r in M]; r=0
    for j in range(len(M[0])):
        k=next((k for k in range(r,len(M)) if M[k][j]),None)
        if k is None:continue
        M[r],M[k]=M[k],M[r];a=pow(M[r][j],-1,p)
        M[r]=[a*x%p for x in M[r]]
        for k in range(r+1,len(M)):
            a=M[k][j]; M[k]=[(x-a*y)%p for x,y in zip(M[k],M[r])]
        r+=1
        if r==len(M):break
    return r
def mm(X,Y):
    return [[sum(a*b for a,b in zip(r,c))%p for c in zip(*Y)] for r in X]
def flat(M):return sum(M,[])
for a,b,c in product(range(p),repeat=3):
    if not a and not b and not c:continue
    assert rank([[a*A[i][j]+b*B[i][j]+c*C[i][j] for j in range(n)]for i in range(n)])==8
T,U=[mm([[-x for x in r] for r in A],F) for F in (B,C)]
basis=[];front=[[[int(i==j) for j in range(n)]for i in range(n)]]
increments=[]
while front:
    new=[]
    for W in front:
        if rank([flat(H) for H in basis]+[flat(W)])>len(basis):
            basis.append(W);new.extend((mm(T,W),mm(U,W)))
    increments.append(len(new)//2);front=new
    if len(basis)==64:break
assert increments==[1,2,4,8,11,16,17,5]
rows=list(map(lambda s:list(map(int,s)),[
"1000000011121100","0100000022210010","0010000002110012",
"0001000010200201","0000100201001211","0000010100111211",
"0000001010211101"]))
assert rank(rows)==7
def b(F,x,y):return sum(x[i]*F[i][j]*y[j] for i in range(8) for j in range(8))%3
for F in (A,B,C):
    assert all((b(F,x[:8],y[:8])+b(F,x[8:],y[8:]))%3==0 for x in rows for y in rows)
# One-copy seed:
L=[[int(i in S) for i in range(8)] for S in ({0},{3,5},{2,6})]
assert rank(L)==3 and all(b(F,x,y)==0 for F in (A,B,C) for x in L for y in L)
print("ternary bank, full algebra, ranks 3 and 7: PASS")
```

The literal rows, 13 projective ranks and word increments were independently run using JS finite-field elimination and match all these assertions (the one-copy seed was supplied and verified by Hadamard).

## Three structural lenses

- [Marked orthogonal splitting](https://github.com/eliottcassidy2000/each-problem/commit/06aaaa4e968a138019cf5cacb6840fa7ae6b9169) distinguishes degree from exponent; here the actual shared hyperplane anti-isometry decides the extra sheet.
- [Projective Heisenberg equality blocks](https://github.com/eliottcassidy2000/math/commit/35a37841dd788c03e4242bd69987fd9eceb02a37) makes equality an action-stable subspace condition; the one-defect witness intentionally lies outside that stable half-dimensional class.
- [Named mixed-pairing returns](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/ramanujan-frieze-identical-smith-returns-different-higher-pairing.md) motivate retaining all thirteen radical labels rather than comparing each form's rank in isolation.

This concludes the exact ternary repetition law and its integral primary lift, not Long's proposed global comparison.
