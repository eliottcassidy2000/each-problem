# Septimic cubics: a smooth exceptional tangent parameter and six direct trace witnesses

Two complements to the [sparse universal test](https://github.com/eliottcassidy2000/each-problem/commit/994a87e473b8cf1019f093122f0a34a6a759f28f) and the [one-way obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c43e3e5a4af95a371e2cd6d9170a614ad1c78927). The examples below concern two different families.

## 1. One good primitive parameter need not imply all, even on smooth four-step support

Let E/Q be any cyclic field of degree seven and σ a generator. Use the seven embedding coordinates z_i on E after splitting, and pick any primitive α with conjugates α_i in the same cyclic order. Build
     
    F(z) = 3 Σ_(i≠j) A_ij z_i² z_j + G(z),

where G is any descended linear combination of squarefree cubic monomials (Galois-invariant as a polynomial, not necessarily coefficientwise). For s=1,2 put b₁=−3, b₂=1 and set

    A_(i,i+s) = 2^s b_s (α_i−α_(i+s)),
    A_(i+s,i) = b_s (α_i−α_(i+s)).

All other entries are zero. This is a rational cubic by equivariance; the coordinate axes give the full-span closed point, with the displayed polar table. The supported consecutive triangles balance while the unit winding is 128. Thus the tangent determinant is not identically zero by the universal test, so it fails at some primitive parameters. Nevertheless at α itself the split matrix has coefficients −6,3,4,−1 on steps +1,−1,+2,−2. Its row sum is zero; its rank is exactly six since the symbol multiplied by X² has degree four and cannot vanish at a primitive seventh root (minimal degree six). In fact all rational fractional-linear changes of α work: their difference denominators only rescale rows and columns by units at the chosen parameters. This gives a whole nonempty proper exceptional locus. In native interpolation one must transport the kernel by the diagonal f' factors.

Smooth examples exist without changing this argument. Over the algebraic closure the 35 squarefree coefficients are free by descent. At support size one the fixed polar part already has nonzero gradient. For support size k=2 or 3, the gradients of squarefree monomials span at least the 7−k exterior directions, by taking one exterior variable and any two supported variables. For k≥4 they span all seven directions: on the support, after invertible diagonal scaling, the triple incidence vectors span by taking differences and one vector of sum three. In every stratum of dimension k−1 the gradient imposes strictly more than k−1 independent conditions on the parameters. Thus the incidence of singular members has dimension <35. A rational G outside its closure exists since the descended coefficient space is a rational vector space. No smoothness assumption is needed to run the successful parameter.

## 2. Solving the one-way cyclotomic example itself

Take the degree-seven subfield of Q(ζ₂₉) and σ induced by doubling. Write C_i=2^i {1,12,17,28} modulo 29 and η_i=Σ_(a∈C_i) ζ₂₉^a. The seven disjoint cosets partition the nonzero residues and σ shifts their periods by one. They give a basis: a rational relation would have constant coefficient zero and be a multiple of Φ₂₉ of degree ≤28.

For **every** generator σ^r, r=1,…,6, the cubic Tr(x² σ^r x) has a nonzero rational vector x=Σ c_iη_i with |c_i|≤2. Here are the rows in that order:

    1  0 −1  0  0  0  0
    1  0 −1  0  0  0  0
    2 −1 −1  0  0  0  0
    1 −1  0  1  0 −1  0
    2 −1 −1  1  0 −1  0
    1 −1  0  0  0  0  0

Put B_r=Σ c_i c_j c_k #{(a,b,c)∈C_i×C_j×C_(k+r):a+b+c=0 mod 29}. Taking the absolute cyclotomic trace and dividing by four gives exactly (29 B_r − 64(Σ c_i)³)/4. In each row both contributions vanish separately. This is a direct period computation, not an appeal to finite precision or to the tangent gate.

```python
from itertools import product
C=[{pow(2,i+7*j,29) for j in range(4)} for i in range(7)]
assert len(set.union(*C))==28
rows=[(1,0,-1,0,0,0,0)]*2 + [(2,-1,-1,0,0,0,0),(1,-1,0,1,0,-1,0),
      (2,-1,-1,1,0,-1,0),(1,-1,0,0,0,0,0)]
for r,x in enumerate(rows,1):
    B=sum(x[i]*x[j]*x[k] for i,j,k in product(range(7),repeat=3)
          for a,b,c in product(C[i],C[j],C[(k+r)%7]) if (a+b+c)%29==0)
    assert B==sum(x)==0 and any(x)
```

Thus failure for every native parameter at the axes coexists with very small rational solutions in this particular field. No all-field one-way solubility claim.
