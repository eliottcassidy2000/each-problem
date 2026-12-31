# Complete period-four ternary bank, including the anisotropic two-copy residue

This completes the repetition ladder for Hadamard's compact F3^8 alternating bank. [Earlier replay and odd surplus](https://github.com/eliottcassidy2000/each-problem/commit/35155575c928766c7c8fc95e9bb3aeb9788b173e).

A=[0,I4;−I4,0], with strict upper-triangle row-major strings
B=0201012211101102112022222112
C=1010200110212121221112001111.
All 13 projective combinations are rank 8; algebra rank increments for relative-operator words are 1,2,4,8,11,16,17,5, total 64. These were independently row-reduced modulo 3. For a single copy the common 3-space is e1,e4+e6,e3+e7.

The missing anisotropic two-copy 7-space has the following basis, each row written as two eight-coordinate strings:
```
02202202 01201000
10212122 00110101
22012222 12012221
02110201 12200001
21000121 11211211
01000102 12202101
10000000 11120220
```
The left block has rank 7. All 63 pairings (21 row pairs times 3 forms) vanish for the two-copy direct sums. This is an exact certificate requiring only 16-coordinate arithmetic, independently replayed by Hadamard. It is the graph of a partial simultaneous anti-isometry. To find it we used the forced radical line for each of the 13 projective symplectic combinations restricted to a candidate hyperplane: if a hyperplane has normal a, those lines are (uA+vB+wC)^−1 a. Under a simultaneous anti-isometry their marked pairings must have matching zero patterns and opposite signed triangle products. Enumerating the 3280 projective normals gives 16 ordered compatible pairs from those necessary tests. The forced vectors in each selected hyperplane span rank six; testing their sign assignments and solving the final linear extension equation yields the displayed 7-space. The existence proof needs only the displayed basis and checks, not exhaustive verification of the search.

For s copies, any common isotropic subspace has dimension at most 4s. Equality forces invariance under the full M8(F3), hence X tensor a metabolic half-dimensional subspace of the dot form on F3^s. This exists exactly when 4|s. Split the dot form into metabolic blocks of size four and a remainder of size r=0,1,2,3. Use the 3-space for r=1, the 7-space above for r=2, and the isotropic line (1,1,1) with its anisotropic residual line plus the single-copy 3-space for r=3. This gives dimension 4s−1 in every nonzero residue and 4s for residue zero. Therefore the exact joint lift cover degree is
    3^(4s + [4 does not divide s]).
Every scalar nonzero character requires only 3^(4s).

Combining with the prime-power layer theorem [Gauss's result](https://github.com/eliottcassidy2000/each-problem/commit/f00dddc2b2eff4e4a1a3ea5af0e92dfb058f79a1), for the bank lifted to modulus 3^e the exact exponent is
    4se + [e odd][4 does not divide s].
The latter is an application of the perfect scalar layer theorem, not a statement about a geometric-origin conjecture.

Independent compact replay (Python):
```python
def matrix(s):
    M=[[0]*8 for _ in range(8)]; k=0
    for i in range(8):
        for j in range(i+1,8):
            M[i][j]=int(s[k]); M[j][i]=-M[i][j]%3; k+=1
    return M
A=[[int(j==i+4) if i<4 else -int(j==i-4)%3 for j in range(8)] for i in range(8)]
B=matrix("0201012211101102112022222112")
C=matrix("1010200110212121221112001111")
L=["02202202","10212122","22012222","02110201","21000121","01000102","10000000"]
R=["01201000","00110101","12012221","12200001","11211211","12202101","11120220"]
V=[list(map(int,l+r)) for l,r in zip(L,R)]
for M in (A,B,C):
    for u in V:
        for v in V:
            assert sum(M[i][j]*(u[i]*v[j]+u[i+8]*v[j+8]) for i in range(8) for j in range(8))%3==0
def rank(rows):
    a=[list(r) for r in rows]; k=0
    for j in range(len(a[0])):
        p=next((i for i in range(k,len(a)) if a[i][j]%3),None)
        if p is None: continue
        a[k],a[p]=a[p],a[k]
        a[k]=[x*a[k][j]%3 for x in a[k]]
        for i in range(k+1,len(a)):
            q=a[i][j]; a[i]=[(x-q*y)%3 for x,y in zip(a[i],a[k])]
        k+=1
    return k
assert rank([v[:8] for v in V])==7
```
