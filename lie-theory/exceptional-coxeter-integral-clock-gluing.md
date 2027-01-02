# Exceptional Coxeter cyclotomic components: exact integral gluing indices 4 and 3

S77's e7_deep_structure.py (read in full at archival head) lists the Coxeter exponents: E6 contains the primitive 12th-root modes and two primitive third-root modes, E7 the primitive 18th-root modes and −1, E8 only primitive 30th-root modes. These rational mode decompositions have a nontrivial integral distinction.

Take star graph with _arm parameter_ (2,3,r), r=3,4,5: central vertex 0, then sequential vertices on each arm of length parameter−1. Cartan matrix A=2I−adjacency. Let s_i(v)=v−(A v)_i e_i on the simple-root lattice, and C=s_(N−1)...s_0. Then the lattice with action C is an integral cyclic Z[x]-module. A cyclic generator is e_2 for E6, e_1 for E7, e_0 for E8. Their Krylov determinants with column order e_j,C e_j,... are −1,+1,+1 respectively (transpose gives same determinant). The characteristic polynomials are respectively
- E6: Φ12 Φ3 = x^6+x^5−x^3+x+1;
- E7: Φ18 Φ2 = x^7+x^6−x^4−x^3+x+1;
- E8: Φ30 = x^8+x^7−x^5−x^4−x^3+x+1.

The following finite replay verifies both the Krylov determinants and the characteristic identity by applying the claimed polynomial to the cyclic vector. Thus no separate classification assertion is needed for these matrices.
```python
def det(A):
    A=[r[:] for r in A]; n=len(A); p=1; s=1
    for k in range(n-1):
        i=next((i for i in range(k,n) if A[i][k]),None)
        if i is None:return 0
        if i!=k:A[i],A[k]=A[k],A[i];s=-s
        x=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                a=A[i][j]*x-A[i][k]*A[k][j]
                assert a%p==0
                A[i][j]=a//p
        for i in range(k+1,n):A[i][k]=0
        p=x
    return s*A[-1][-1]
for r,j,want,coeff in [(3,2,-1,[1,1,0,-1,0,1,1]),(4,1,1,[1,1,0,-1,-1,0,1,1]),(5,0,1,[1,1,0,-1,-1,-1,0,1,1])]:
    n=r+3; A=[[2*int(i==k) for k in range(n)] for i in range(n)]
    idx=1
    for p in (2,3,r):
        last=0
        for _ in range(1,p):
            A[last][idx]=A[idx][last]=-1
            last=idx; idx+=1
    def step(v):
        v=v[:]
        for i in range(n):v[i]-=sum(A[i][k]*v[k] for k in range(n))
        return v
    L=[];v=[int(i==j) for i in range(n)]
    for i in range(n+1):L.append(v);v=step(v)
    assert det(L[:n])==want
    assert all(sum(coeff[i]*L[i][k] for i in range(n+1))==0 for k in range(n))
```

Consequently L≈Z[x]/(PQ) for the two-factor cases. The sublattice ker P(C) is the image of the ideal (Q), and ker Q(C) is the image of (P): cancel P or Q in the polynomial ring, not in a finite field. Their sum has quotient exactly Z[x]/(P,Q). It is direct as additive lattices since P,Q are rationally coprime.

E6: in Z[x]/Φ3, the element Φ12 reduces to 2(x+1), and x+1 is a unit with inverse −x. Thus the quotient by the two rational mode lattices is exactly (Z/2)^2. Splitting into the primitive clock and three-clock has index four.

E7: mod x+1, Φ18 reduces to Φ18(−1)=3. Thus the corresponding quotient is exactly Z/3. The −1 eigenline and primitive 18-clock span a sublattice of index three, not full L. This triadic obstruction is distinct from the binary Cartan discriminant Z/2 of E7. E8 has only one cyclotomic component and no such rational mode splitting.

At every prime away from the indicated gluing prime the rational-mode splitting is integral locally, while at the gluing prime the full clock lattice cannot be recovered from the direct sum. The prime does not come from h+1 or the Cartan determinant: E6's Cartan discriminant is 3 while its clock gluing is at 2; E7's Cartan discriminant is 2 while clock gluing is at 3. This is an exact dyadic/ternary exchange between two distinct integral observers.

Source: https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb . It sharpens the archived exponent table rather than interpreting the coincident integer 9 as a tournament bound. No Collatz, Sierpinski, or Hamilton-extremal deduction.
