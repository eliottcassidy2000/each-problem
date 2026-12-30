# The 32 × 32 five-tournament universe: rank 22 versus norm-direction rank 31

2026-12-30. Exact finite result for the marked K5 pentagon/pentagram two-rail chart and Eisenstein field norm. It connects the Mersenne/aliquot 32 square to a literal Hamilton-count invariant, not to a proven Chan–Pak realization.

Label vertices Z/5. The arcs i→i+1 and i→i+2 form two complementary undirected 5-cycles. On each choose the orientation by one bit in the corresponding 5-bit word x or y, bit i=1 means forward. All 2^10=1024 labeled tournaments occur once. Let M[x,y]=number of directed Hamilton paths, counted by vertex sequences. The Walsh coefficient matrix W=H_32 M H_32 /64 is integral: expand the indicator for each path as a product of four factors (1±s_e)/2; the unnormalized Walsh sum multiplies coefficient by 1024, hence division by64 removes the denominator.

## Structural rank upper bound

Converse preserves the number of Hamilton paths, so every Walsh term has even TOTAL degree (and degree at most four). Separate even and odd subset masks on each rail. The even block has index weights 0,2,4. Weight-four rows have support only in column zero, and there are ten weight-two rows plus row zero, so rank<=12. The odd block has weights 1,3,5; weight-five rows and columns vanish, and weight-three rows meet only the five weight-one columns. Rank<=10. Thus rank M<=22 over R and all odd fields. For the even minor with both row and column masks
  0,3,5,6,9,10,12,17,18,20,24,15
det W_minor = −4096. For the odd minor rows
  1,2,4,8,16,11,13,21,22,26
and columns
  1,2,4,8,16,7,14,19,25,28
det W_minor = 4096. These exact dyadic determinants prove rank=22 in every odd characteristic (12+10). In characteristic two all entries of M are odd, as also seen in the exact census, hence rank=1. Every row and every column is distinct (columns also follow by the step-exchanging relabeling with a rail sign flip). Therefore computing H from two distributed rail words requires all 5 bits in either one-way deterministic direction. Low-degree separability is not lossless compression.

Full exact Smith factors of M are 1 once, 2 eighteen times, 4 three times, 0 ten times. In particular no odd prime defect. Path-count histogram for all masks: H=1,3,5,9,11,13,15 respectively occurs 120,120,240,240,120,120,64 times. This confirms the marked order-five corpus rather than an extrapolation of it.

## Aliquot and transpose

32=2^5 and 31=2^5−1 prime; 496=32·31/2 is perfect: sum proper divisors of 2^4·31 is (1+2+4+8+16)(1+31)−496=496. The 496 unordered pairs of distinct rail words partition the 992 off-diagonal cells. Exact transpose check: 76 unordered pairs have M[x,y]=M[y,x], 420 do not. In each of the latter, the difference is ±2,±4,±6,±8,±10,±12,±14 with unsigned counts 80,80,100,70,50,30,10. Cyclic rotation of the vertex labels preserves the equality predicate; only the pair of all-zero/all-one words is fixed among unordered distinct pairs. Thus 76=1+15·5 and 420=84·5. Raw swapping the two rails is not in general tournament isomorphism: actual relabeling i→2i sends one rail to the other with index permutation and reverses the step 4 rail. This distinguishes the perfect-number pair count from the action that preserves H.

## The norm-direction read is a different rank

In F32=F2[t]/(t^5+t²+1), choose normal basis β_i=(1+t)^(2^i), i=0..4 (integer polynomial codes 3,5,17,12,26). The codes are independent over F2 (all 32 sums distinct). In F1024=F32[ω]/(ω²+ω+1), norm N(u+ωv)=u²+uv+v². The quadratic is irreducible over F32 because multiplicative group order 31 is not divisible by3. For each a∈F32^× there are 33 norm-one pairs (u,v); each norm-a pair is uniquely (a^16 u,a^16 v). Since (a^16)²=a, this gives the exact marked factorization of 1023 nonzero masks. It is not a Cartesian transformation respecting the original two rail partitions.

Build the 31×33 matrix B with rows a=1,…,31 in polynomial-code order, columns (u,v) with norm1 in lexicographic order, entry H evaluated at the corresponding two bit words. The first 31 columns have determinant 1 mod3, so rank B=31 over Q; all 31 rows and all 33 columns are distinct. Thus a one-way norm-vs-direction split requires 5 bits to send norm and 6 to send direction, whereas the original split needs only 5 and 5. Complete norm+phase chart is lossless, but H is LESS separable in those coordinates. Norm1 alone has H=1,3,5,9,15. Exact integer SNF is 1, followed by twenty-nine 2's, followed by 3523205988305905470910 = 2·5·11·191·2058401·81467051591. In particular rank drops from 31 to30 over both F5 and F11. Contrast: the original rail matrix has rank22 over both. This is an actual 5/11 arithmetic defect arising from reindexing by a nonlinear field norm, not a claim that Hecke or Zsigmondy clocks change path counts. The direction order33 and norm order31 multiply to1023=3·11·31, with 11 and31 primitive divisors of 2^10−1 and 2^5−1 respectively (ord_11(2)=10, ord_31(2)=5). The field group explains those factors, not the huge last Smith factor.

## Reproducible exact replay (Python, SymPy)

```python
from itertools import permutations
from collections import Counter
from sympy import Matrix,ZZ
from sympy.matrices.normalforms import smith_normal_form
P=list(permutations(range(5)))
def H(x,y):
    A=[[0]*5 for _ in range(5)]
    for i in range(5):
        for k,w in [(1,x),(2,y)]:
            j=(i+k)%5
            A[i][j]=(w>>i)&1
            A[j][i]=1-A[i][j]
    return sum(all(A[v][w] for v,w in zip(p,p[1:])) for p in P)
M=Matrix(32,32,H)
D=smith_normal_form(M,domain=ZZ)
assert Counter(abs(int(D[i,i])) for i in range(32))=={1:1,2:18,4:3,0:10}
assert len({tuple(M.row(i)) for i in range(32)})==32
assert len({tuple(M.col(i)) for i in range(32)})==32
assert sum(M[i,j]==M[j,i] for i in range(32) for j in range(i+1,32))==76
W=Matrix(32,32,lambda i,j:(-1)**((int(i)&int(j)).bit_count()))
Q=W*M*W/64
E=[0,3,5,6,9,10,12,17,18,20,24,15]
R=[1,2,4,8,16,11,13,21,22,26]
C=[1,2,4,8,16,7,14,19,25,28]
assert Q.extract(E,E).det()==-4096
assert Q.extract(R,C).det()==4096
def mul(a,b):
    x=0
    while b:
        if b&1: x^=a
        b//=2; a*=2
        if a&32:a^=37
    return x
def pp(a,n):
    x=1
    while n:
        if n&1:x=mul(x,a)
        a=mul(a,a);n//=2
    return x
basis=[pp(3,2**i) for i in range(5)]
def enc(x):
    s=0
    for i in range(5):
        if x>>i&1:s^=basis[i]
    return s
inv={enc(i):i for i in range(32)}
assert len(inv)==32
dirs=[(u,v) for u in range(32) for v in range(32)
      if mul(u,u)^mul(u,v)^mul(v,v)==1]
assert len(dirs)==33
B=Matrix([[M[inv[mul(pp(a,16),u)],inv[mul(pp(a,16),v)]]
           for u,v in dirs] for a in range(1,32)])
assert B[:,:31].det(method='domain-ge')%3==1
assert len({tuple(B.row(i)) for i in range(31)})==31
assert len({tuple(B.col(i)) for i in range(33)})==33
S=smith_normal_form(B,domain=ZZ)
assert [abs(int(S[i,i])) for i in range(31)]==[1]+[2]*29+[3523205988305905470910]
```

All displayed row checks, Walsh minors, exact ranks and both Smith normal forms replayed with exact integers. No floating spectra needed.

Three archive lenses: [unique size-five converse peak](https://github.com/eliottcassidy2000/math/commit/d10cf4dd6a0311427b4c003cb04651655e4ebc95), [twisted binary two-rail fold](https://github.com/eliottcassidy2000/math/commit/e1f304a239162bd81621d8ea7c688d8c719b2e43), [Holtz rank collision and relative ports](https://github.com/eliottcassidy2000/math/commit/0cff1ffdc5e51f0ee8eabf34e4e70ca4fac7c926). The Schur/SNF comparison here is exactly a change of marked coordinate partition, not a similarity transformation. The next test is whether the odd Smith defects distinguish a realizability obstruction under formal carry, as opposed to the mere change of input coordinates. No new general Chan–Pak, Fermat prime, or Moore existence proof.
