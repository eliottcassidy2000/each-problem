# S287 — exact joint additive order of the correlated 2/13 reset surface

Source [S287 reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/reset/PROOF.md) proves distinct additive orders 2 in Z_2 and 3 in Z_13 but deliberately leaves the correlated product open. We solve the simultaneous formal-addition question using the SAME address in both coordinates.

Let K={(Psi_2(x,y),Phi_13(x,y)): x,y binary infinite addresses} subset Z_2 x Z_13, with exactly the normalizations and bilinear formulas of the source. Then

    11 K = Z_2 x Z_13,   and 10 K is proper.

Thus eleven is the sharp joint additive basis order, not 2 or 3 and not their product 6. Addition here is of normalized observables, not an operation on actual Hamilton counts.

**Proof: first and subsequent layers.** At the joint first layer mod (8,13), the four paired digits labelled by (x0,y0)=(00,01,10,11) are
    R=[(0,0),(7,3),(5,11),(4,5)].
For each summand fix that outer state i. At every later level, changes from its next bit-pair, after division by the respective powers of 8 and 13 and a COMMON unit per prime, belong to the paired derivative alphabet
    A_i=[(0,0),(7,b_i),(5,a_i),(4,a_i+b_i)]
where (a_i,b_i)=(11,3),(2,3),(11,7),(2,7) modulo13; the first coordinates are modulo8. This follows directly from the bilinear source (q^t factors, product of new digits negligible at next precision for t>=1). The known lower digits contribute possibly different carries in the two primes; these are already fixed by the selected prefixes. The common units depend on depth, not on which summand is chosen, so joint fullness of the derivative sumset absorbs every such pair of carries.

For h summands, enumerate outer-state multiplicities c=(c0,c1,c2,c3) of total h. Their root residue is sum c_i R_i. A multiplicity vector is GOOD if the finite joint sumset sum c_i A_i is all 104 residues of Z/8 x Z/13. Enumerating these finite compositions shows:

```json
[{"h":1,"root":4,"good":0,"counts":0},{"h":2,"root":10,"good":0,"counts":0},{"h":3,"root":20,"good":0,"counts":0},{"h":4,"root":34,"good":0,"counts":0},{"h":5,"root":51,"good":0,"counts":0},{"h":6,"root":68,"good":14,"counts":14},{"h":7,"root":83,"good":61,"counts":69},{"h":8,"root":94,"good":88,"counts":129},{"h":9,"root":100,"good":99,"counts":186},{"h":10,"root":103,"good":103,"counts":263},{"h":11,"root":104,"good":104,"counts":346}]
```

At h=10 only 103 root residues occur, so 10K is proper. Since 0 belongs to K, every smaller additive order fails as well. At h=11 every root target has a good multiplicity vector. Fix any such vector for the target's first residue. At each later level the good derivative sumset selects the next h address pairs for any demanded pair of digits, irrespective of prior choices. Induction and completeness give exact simultaneous representation in Z_2 x Z_13. QED.

Independent integer replay (no rational precision or CRT independence assumption):
```python
from functools import lru_cache
from itertools import product
R=[(0,0),(7,3),(5,11),(4,5)]
ab=[(11,3),(2,3),(11,7),(2,7)]
A=[[(0,0),(7,b),(5,a),(4,(a+b)%13)] for a,b in ab]
def add(x,y): return ((x[0]+y[0])%8,(x[1]+y[1])%13)
@lru_cache(None)
def tail(c):
    if not any(c): return frozenset([(0,0)])
    i=next(i for i in range(4) if c[i])
    d=list(c); d[i]-=1
    return frozenset(add(x,y) for x in tail(tuple(d)) for y in A[i])
def layer(h):
    roots=set(); good=set(); good_count=0
    for i in range(h+1):
        for j in range(h-i+1):
            for k in range(h-i-j+1):
                c=(i,j,k,h-i-j-k)
                z=(sum(c[t]*R[t][0] for t in range(4))%8,
                   sum(c[t]*R[t][1] for t in range(4))%13)
                roots.add(z)
                if len(tail(c))==104:
                    good.add(z);good_count+=1
    return len(roots),len(good),good_count
assert layer(10)==(103,103,263)
assert layer(11)==(104,104,346)
```
The finite replay suffices because the derivative alphabets stabilize after the **first** outer digit; no inference from finitely many increasingly large product moduli.

**Literal finite precision.** At depth r, use 11 physical words each of length 2r as in S287 and its exact normalized pair theorem. Their joint formal sum exhausts all (8^r,13^r) residues, both using the same word list. Each tournament has 10r+13 vertices. This is a stronger simultaneous local supply statement than the separate 2 and 3 results; no conversion of this sum to a single actual path count or absolute height guarantee is asserted.

Roots: S287's two-ended boundary digit code, the 1/8 wedge of odd-table carries, and old prime-power common-anchor CRT. Recent pair-blind affine-bank constructions underscore that separate local surjectivity cannot justify simultaneous independence. This proof prices their correlation exactly at the paired root and stable tangent layers.
