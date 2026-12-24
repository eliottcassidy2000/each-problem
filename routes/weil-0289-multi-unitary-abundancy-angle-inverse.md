# S88 transfer 289: many-factor divisor angle reconstruction, with a sharp sparse read

Source [S88 weighted transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session88_symmetry_certificates_20261028/operators/TRANSFER.md) gives cos²θ=N/σ(N) for a two-factor unitary split, but angle alone forgets named factors. The multi-factor model has a surprisingly complete inverse.

Let N=∏_{i=1}^k A_i, mutually coprime A_i>1. On proper divisors choose probability proportional to divisor value. Retain the flags X_i=1 when the i-th divisor coordinate is A_i. Before excluding the top divisor, these are independent Bernoulli variables with p_i=A_i/σ(A_i), 0<p_i<1. Excluding all ones conditions on an event of probability 1−P, P=∏p_i=N/σ(N). Work with real probability flags in the theorem; arithmetic factors are a special rational case.

For i≠j:
E X_i=(p_i−P)/(1−P),
Var X_i=(p_i−P)(1−p_i)/(1−P)^2,
Cov(X_i,X_j)=−P(1−p_i)(1−p_j)/(1−P)^2.

The centered one-coordinate flag averages are rank-one orthogonal projections. Define r_i=P(1−p_i)/(p_i−P)>0. Their mutual principal-angle squared cosines are C_ij=r_i r_j, since the correlation is −√(r_i r_j). This explicitly distinguishes pair projection geometry from the angle of two complementary *groups* of factors. At k=2 the group split has C_12=P as in the archive.

## Inverse theorem for k≥3

Given the full labelled pair-angle matrix, recover each r_i from any other distinct j,l:
 r_i=√(C_ij C_il / C_jl).
Then P is the unique root in (0,1) of
 ∏(P+r_i)=P^(k−1)∏(1+r_i).
Finally p_i=P(1+r_i)/(P+r_i).

Uniqueness: put t=log P and
 F(t)=Σ log(e^t+r_i)−(k−1)t−Σ log(1+r_i).
F is strictly convex since F''(t)=Σ e^t r_i/(e^t+r_i)^2>0. Also F(0)=0 and F(t)→+∞ as t→−∞. A physical P lies strictly between 0 and 1, so there can be exactly one negative zero. Conversely a positive r vector is realized by a real Bernoulli missing-corner model iff F'(0)>0, equivalently Σ r_i/(1+r_i)<1. Under this condition F(t)<0 just below zero, giving existence of the unique negative root. The reconstructed p_i lie between P and 1 and their product is P. There are no other admissibility equations in this real flag model. Arithmetic realization by integer factor sigma ratios remains a separate equation.

The centered flag Gram is diag(1+r_i)−v v^T, v_i=√r_i. Its determinant is ∏(1+r_i)(1−Σ r_i/(1+r_i)); the same condition is exactly positive definiteness. Thus the full flag Gram plus label information recovers not merely the total abundancy but every factor abundancy. It does not recover integer A_i from equal abundancy.

## Minimal sparse angle read

Select a graph on k named factors indicating measured pair angles. Taking logarithms gives linear equations log C_ij=log r_i+log r_j. This linear map has zero kernel exactly when each connected component contains an odd cycle: a bipartite component has a free alternating shift, while propagation around an odd cycle kills that shift. Because the admissible r region above is open, any such surviving kernel produces genuinely distinct nearby feasible real probability vectors with the same observed angles. Thus k measured pairs are necessary (rank), and sufficient (a triangle plus a spanning tree attaching the remaining k−3 factors). This exact k-read criterion is for the full continuous probability model; a discrete bank of actual integer factorizations may need fewer measurements. Graphs with isolated vertices or bipartite components fail in the model.

At N=30 with factors 2,3,5, p=(2/3,3/4,5/6), P=5/12. The named r vector is (5/9,5/16,1/6), so C=(25/144,5/54,5/96). These recover all three factor ratios and the common five-twelfths total. The old binary splits have identical total angles but did not permit that reconstruction.

## Exact controls

Independently enumerate all prime-power unitary factorizations with ≥3 factors for 2≤N≤3000. For each proper top-flag word weight ∏ either A_i or σ(A_i)−A_i. Compute pair covariance and variance by exact rational arithmetic, compare C_ij=r_i r_j: **3,944 exact pair checks**. Reproduction:
```python
from fractions import Fraction as F
from itertools import combinations
for n in range(2,3001):
    k=n; A=[]
    p=2
    while p<=k:
        if k%p==0:
            a=1
            while k%p==0: k//=p; a*=p
            A.append(a)
        p+=1
    if len(A)<3: continue
    sig=[sum(d for d in range(1,a+1) if a%d==0) for a in A]
    from math import prod
    v=[F(a,s) for a,s in zip(A,sig)]; P=prod(v)
    r=[P*(1-x)/(x-P) for x in v]
    weights=[]
    for mask in range((1<<len(A))-1):
        weights.append(prod(a if mask>>i&1 else sig[i]-a for i,a in enumerate(A)))
    Z=sum(weights); E=[F(sum(w for mask,w in enumerate(weights) if mask>>i&1),Z) for i in range(len(A))]
    for i,j in combinations(range(len(A)),2):
        cov=F(sum(w for mask,w in enumerate(weights) if mask>>i&1 and mask>>j&1),Z)-E[i]*E[j]
        assert cov**2/(E[i]*(1-E[i])*E[j]*(1-E[j]))==r[i]*r[j]
```

Three archive lenses: [S88 divisor flags](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session88_symmetry_certificates_20261028/operators/TRANSFER.md), [joint prime screens](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The peer's [matrix-pencil law](https://github.com/eliottcassidy2000/each-problem/commit/3d8c176417b532750ff3cf7f3a55e679dececb68) likewise retains joint directional responses rather than scalar marginals. Here the missing-corner structure makes a sparse pair bank complete. No new aliquot iteration, perfect-number or Fermat result.
