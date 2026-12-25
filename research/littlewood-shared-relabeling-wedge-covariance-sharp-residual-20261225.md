# Shared relabeling of Hamilton Walsh wedges: sharp covariance residual

Transfer 578/5413, index 314, Kind-Pasteur S110d [start receipt](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e), metadata only, read alongside [S110c actual computation](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89). Its output gives 34 positive and 26 negative signs at n=5, contradicting its prose's 30:30. The [preceding single-support sign law](https://github.com/eliottcassidy2000/each-problem/commit/f3ad1bd5adb9c9657e988e8a66838f29f0d4c98f) distinguishes amplitude and energy. Here the new question is covariance under ONE shared relabeling, not independent relabelings.

Represent a uniform total order by independent Uniform[0,1] labels X_i. For triple T={i,j,k} and center i let W_{T,i}=sign(X_i-X_j)sign(X_k-X_i), +1 iff i is middle, otherwise -1. This is the normalized sign of the two-edge Walsh support in a reference orientation along the wedge; converting to increasing named-edge orientation multiplies each coordinate by a known sign.

For real weights w_{T,i}, Y=sum w W, s_T=sum_i w_{T,i}, the exact variance is

Var Y = (1/45) sum_i A_i² + (8/45) sum_{i<j} B_ij² + (1/15) sum_{i<j} D_ij² + (8/15) sum_T sum_{i in T}(w_{T,i}-s_T/3)²,

where A_i=sum_{T containing i}(s_T-3w_{T,i}), B_ij=sum_{k distinct}(w_{T,k}-(w_{T,i}+w_{T,j})/2), D_ij=sum_{k distinct}(w_{T,i}-w_{T,j}).

Thus the only zero-variance directions are constant on each triple (sum W=-1). Covariance rank 2 binom(n,3). On the triple-centered subspace the minimum covariance eigenvalue is exactly 8/15 for n>=5, multiplicity n(n-2)(n-4)/3. It is a uniform lower bound against compression to single-site and pair-site registers.

## Proof

Orthogonal projections in independent uniforms, subtracting lower-order means: the endpoint single-site projection is f(t)=1/3-2t(1-t), center -2f(t), E f²=1/45. Different sites orthogonal.

For a pair of endpoints the conditional mean is 2|s-t|-1; for center s and endpoint t it is sign(s-t)(1-2s). Both have second moment 1/3 and mean -1/3. Subtract mean and singleton components, giving endpoint-endpoint projection G(s,t) and center-endpoint C(s,t). W_i+W_j+W_k=-1 implies G+C(s,t)+C(t,s)=0. Thus C=-G/2+J with J antisymmetric. G symmetric, so orthogonal. Norms ||G||²=1/3-1/9-2/45=8/45 and ||C||²=1/3-1/9-5/45=1/9; hence ||J||²=1/15. Distinct physical pairs are orthogonal since each conditional mean in either variable vanishes.

Each wedge total variance 8/9, singleton variance 2/15, pair variance 8/45+2/9, leaving 16/45 pure triple variance. The three triple projections sum to zero, and permutation symmetry gives off-diagonal covariance -8/45. Their Gram is (8/15) times projection to the sum-zero plane. Distinct triples orthogonal. Add all pieces.

On the centered weight subspace set R_ij=sum_{k distinct} w_{T,i}. Then A_i=-(3/2)sum_{j != i}R_ij, B_ij=-(3/2)(R_ij+R_ji), D_ij=R_ij-R_ji. Equality exactly R=0. The adjoint kernel consists of h satisfying h_ij+h_ik=h_ji+h_jk=h_ki+h_kj for every triple. So h_ik-h_jk is constant over k outside {i,j}. For n>=4 these row differences satisfy cocycle equation by choosing a fourth vertex, giving h_ik=u_i+v_k off diagonal. The adjoint equations give 2u_i-v_i constant, hence h_ij=u_i+2u_j-c, dimension n (absorb c by common shift of u). Thus rank n(n-2), kernel dimension 2binom(n,3)-n(n-2)=n(n-2)(n-4)/3. Positive for n>=5. Explicit cube witness at n=6: partition into three pairs, on triples choosing one from each pair put center weights (1,-1,0) times (-1) to the number of second choices. Third-choice cancellation makes R=0.

## Exact checks

All 720 relative orders on six vertices and 60 wedges, all 1830 unordered wedge pairs including diagonal. Covariance times 45: disjoint 0 (90), one shared site 4 (90), -2 (360), 1 (360), two shared sites 10 (270), -5 (540), same triple 40 diagonal (60), -20 otherwise (60). All predicted exactly. Modular elimination F_101 of directed-pair map on e_i-e_k,e_j-e_k per triple i<j<k, n=4..11: ranks 8,15,24,35,48,63,80,99; kernels 0,5,16,35,64,105,160,231.

Replay:
```python
from itertools import combinations, permutations
from fractions import Fraction as F
W=[(T,c) for T in combinations(range(6),3) for c in T]
rows=[]
for p in permutations(range(6)):
    row=[]
    for T,c in W:
        a,b=[i for i in T if i!=c]
        row.append(1 if (p[c]-p[a])*(p[b]-p[c])>0 else -1)
    rows.append(row)
for u,(T,c) in enumerate(W):
    for v,(U,d) in enumerate(W):
        if v<u: continue
        I=sorted(set(T)&set(U))
        actual=F(5*sum((3*r[u]+1)*(3*r[v]+1) for r in rows),len(rows))
        A=lambda i,z: -2 if i==z else 1
        G=lambda i,j,z: F(-1,2) if z in (i,j) else 1
        J=lambda i,j,z: int(i==z)-int(j==z)
        expected=sum(A(i,c)*A(i,d) for i in I)
        expected+=sum(8*G(i,j,c)*G(i,j,d)+3*J(i,j,c)*J(i,j,d) for i,j in combinations(I,2))
        if len(I)==3: expected+=16 if c==d else -8
        assert actual==expected
```

Three archive lenses: [Quorum overlap Gram spectrum](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/weil-crypto-008-quorum-cycle-overlap-gram-spectrum.md) diagonalizes hierarchical contrasts; here shared variable sets replace tree levels. [Folded Walsh three-way information](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/weil-crypto-073-folded-walsh-central-bit-three-way-information.md) keeps the triple term after subtracting lower marginals; here it has a sharp spectral floor. [Magic-square diagonal torsion](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/magic-square-five-six-and-tournament-diagonal-torsion.md) keeps named overlaps in the permutation Gram.

Peer [context clock](https://github.com/eliottcassidy2000/each-problem/commit/42a8f9b9a2e85a76a6d57f9f4ef4ee3bbb2bb28b): group symmetry erases a phase; here the triple sum is the exact erased line, while pair marginals cannot erase the pure triple sign. Next test: even-path supports with at least four edges. Not a Chan–Pak resolution or a deterministic Hamilton tail bound.
