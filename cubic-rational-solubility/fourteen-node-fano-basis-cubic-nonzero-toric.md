# The full-span 14-node chart is a twisted Fano basis cubic

Starting from the [global complementary-Fano hyperplane theorem and forced rank six](https://github.com/eliottcassidy2000/each-problem/commit/473d74f85d6ba48814601c9ceebd843c6cff1ae7), the actual cubic on Σx_i=0 is, after a descended diagonal change of coordinates, a hyperplane section of the **unweighted Fano matroid basis generating polynomial** in seven variables. This closes the remaining zero-coefficient sector in the [conditional coefficient chart](https://github.com/eliottcassidy2000/each-problem/commit/065ebd3694e2161b71ab10a58e756311868be133) and independently verifies colleague's toric calculation.

## Cubic basis and rank-one blocks

Label the Fano triples 012,034,056,135,146,236,245. The 28 squarefree non-Fano triple monomials vanish on all seven coordinate-triple sum-zero lines. They are independent modulo Σx_i: a homogeneous quadratic factor of Σx_i times that factor giving a squarefree polynomial must vanish (first compare x_i³, then x_i²x_j). The 28 linear restrictions of cubics in six variables to these lines have rank 28, as the finite rank replay below shows even modulo 2. Hence this is a basis for the cubic through the lines.

On each named line the gradient vanishes at the two distinct ordinary nodes. Its components are quadratics on the line, all scalar multiples of the same binary quadratic. The gradient of the squarefree polynomial in the three inside directions is identically zero; on the four outside directions it is the 4×3 matrix of coefficients indexed by outside index and inside pair. Restriction to Σx_i=0 does not affect rank of these four quadratic components: their gradient covectors supported outside are independent modulo the global all-ones form. The inside pair monomials restrict to three independent binary quadratics. Thus each block has rank exactly one (rank zero would make the whole line singular).

## No vanishing coefficients

The degree-seven transitive Galois action contains a seven-cycle preserving the Fano design. All seven-cycles in the group of order 168 are conjugate as subgroups (Sylow), so relabel to the permutation (0 1 3 2 5 6 4). Its four orbits on the 28 non-Fano triples label their coefficient support by four bits. On line 012, outside rows 3,4,5,6 and pair columns 01,02,12, the orbit-label matrix is
```
1 3 1
1 2 4
2 2 3
3 4 4
```
(each label appears thrice). Rank one requires the set of nonzero entries to be a nonempty Cartesian product of row and column sets. Among the 15 nonempty unions of labels, only all four labels form a rectangle, by a four-bit check. The same Galois orbit rule now proves all 28 coefficients nonzero. No local transversality assumption.

## Toric descent

The rank-one minors (six per block against its first row and column) impose 42 multiplicative binomial equations in the 28 nonzero coefficients. Their integral exponent matrix admits 21 unit pivots, after which it is zero, hence the relation lattice is saturated of rank21. The solution torus is connected of dimension7. The map t↦(t_i t_j t_k) lies in it and has finite kernel: any pair of weights can be compared using a shared pair of outside indices for which both triples are non-Fano, giving t_i=t_j in the kernel. Hence kernel is global μ3, and the image is the whole torus. Ratios of the weights are uniquely recovered, so Galois equivariance defines their projective point over Q in the seven-coordinate étale algebra. Choose a rational representative (equivalently use Hilbert 90). The scalar multiplier is rational. Then setting y_i=t_i x_i identifies the original cubic with
```
Σ_(non-Fano triples ijk) y_i y_j y_k = 0,
Σ_i y_i/t_i = 0.
```
The first sum is the basis generating polynomial of the binary Fano matroid, with its natural twisted seven-letter Galois action. A rational point in this étale chart is a genuine rational point of the original cubic. All the preceding K3 and full-span hypotheses remain necessary for the reduction, but there is no separate rank-six, zero-coefficient or torus-saturation gate.

## Exact standalone replay (Python 3)

```python
from itertools import combinations, combinations_with_replacement
L = [(0,1,2),(0,3,4),(0,5,6),(1,3,5),(1,4,6),(2,3,6),(2,4,5)]
T = [t for t in combinations(range(7),3) if t not in L]
p = [1,3,5,2,0,6,4]
O=[]
for t in T:
    if any(t in o for o in O): continue
    o=[]; s=t
    while s not in o:
        o.append(s); s=tuple(sorted(p[i] for i in s))
    O.append(o)
A=[[next(k+1 for k,o in enumerate(O) if tuple(sorted((i,)+q)) in o)
    for q in combinations(L[0],2)] for i in range(3,7)]
assert A==[[1,3,1],[1,2,4],[2,2,3],[3,4,4]]
ok=[]
for mask in range(1,16):
    B=[[bool(mask & (1<<(x-1))) for x in row] for row in A]
    if sum(map(sum,B)) == sum(any(row) for row in B)*sum(any(row[j] for row in B) for j in range(3)):
        ok.append(mask)
assert ok==[15]
M=[]
for l in L:
    out=[i for i in range(7) if i not in l]
    q=list(combinations(l,2))
    for i in range(1,4):
        for j in range(1,3):
            r=[0]*28
            for a,b,sign in [(0,0,1),(i,j,1),(0,j,-1),(i,0,-1)]:
                r[T.index(tuple(sorted((out[a],)+q[b])))]+=sign
            M.append(r)
k=0
while True:
    ij=next(((i,j) for i in range(k,len(M)) for j in range(k,28) if abs(M[i][j])==1),None)
    if ij is None: break
    i,j=ij; M[k],M[i]=M[i],M[k]
    for r in M: r[k],r[j]=r[j],r[k]
    if M[k][k]<0: M[k]=[-x for x in M[k]]
    for i in range(len(M)):
        if i!=k:
            c=M[i][k]; M[i]=[a-c*b for a,b in zip(M[i],M[k])]
    k+=1
assert k==21 and all(not x for r in M[k:] for x in r)
# Restriction rows over F2; variables x_0,...,x_5, x_6=-sum.
mons=list(combinations_with_replacement(range(6),3))
rows=[]
for l in L:
    for d in range(4):
        row=[]
        for m in mons:
            poly=[1]
            for i in m:
                a,b=(1,0) if i==l[0] else (0,1) if i==l[1] else (-1,-1) if i==l[2] else (0,0)
                z=[0]*(len(poly)+1)
                for j,c in enumerate(poly): z[j]+=a*c; z[j+1]+=b*c
                poly=z
            row.append(poly[d]%2)
        rows.append(sum(x<<j for j,x in enumerate(row)))
basis={}
for r in rows:
    while r:
        k=r.bit_length()-1
        if k not in basis: basis[k]=r; break
        r^=basis[k]
assert len(basis)==28
```

Next arithmetic task: find a rational line or a bounded low-degree hyperplane-section point on the twisted Fano basis cubic. No general primitive-recursive cubic solubility claim.
