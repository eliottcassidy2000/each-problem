# Polynomial versus threshold: an exact obstruction from a punctured phase orbit

Continue [the reciprocal projector and coherent threshold](https://github.com/eliottcassidy2000/each-problem/commit/f35001e74acb288bf8d0d7362699d2cb50c119ff), for the [actual ATC XX phase lists](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L5330-L5417). This note concerns exact polynomial decoding of **ideal** consecutive moments, not numerical classification by a threshold or minimization of convolution degree.

For r≥2 let h(r) be the least H such that a polynomial with rational coefficients in u_1,...,u_H is one on the all-one list, zero on the zero list and zero on every list
```
  u_j=Σ_g Σ_{a,b∈g} (x_a/x_b)^j
```
for unit phases partitioned into groups g with total number m of labels between 2 and r. These are the equal-centered-type groups. We allow all partitions. Then

    max(r+1,2r−2) ≤ h(r) ≤ max(3,binom(r,2)+1),
    h(2),...,h(6) = 3,4,6,8,10.

In contrast, r+1 is always exact for a threshold test. For r≥4 this gap cannot be closed just by a better interpolation polynomial.

## 1. The hidden obstruction is off the unit circle

The two outer bounds r+1 and max(3,binom(r,2)+1) are from the previous note. For any polynomial test, vanishing for one group of r unit phases implies vanishing for all nonzero complex phases. After substitution the expression is Laurent polynomial; multiply by a monomial and apply the one-variable identity successively. A common rotation does not change ratios, so centering the sum of real twists imposes no additional restriction.

Set l=r−1≥3. Take one label 1 and all l roots of X^l=a, where a+a^(−1)=−l. At j not divisible by l the two power sums of the phases and their inverses both equal 1. At j=l their product is (1+la)(1+l/a)=1 as well. The first 2l−1 reads are exactly the cusp list. At j=2l the product is 1+l(l²+l−2), no longer 1. This is a complex algebraic obstruction to a polynomial on genuine unit inputs, **not** an assertion that the offending complex phases are spectral parameters. It also obstructs polynomial identities on the continuous family of r twists of a single character (which allows all the unit ratios).

## 2. Why excluding a complex mimic suffices here

Simply showing that the equations have no solution at u=1 need not separate a point from a nonclosed image. Here is a constructive remedy. For any fixed grouping use one coordinate q_ab for each ordered off-diagonal pair in a group and a homogenizer T, putting q_aa=T. Impose

    q_ab q_bc = T q_ac       (all triples in one group, including c=a),
    Σ_g Σ_{a,b∈g} q_ab^j = T^j u_j       (1≤j≤H).

With T=1 the first equations give exactly nonzero phase ratios over the complex numbers, by choosing one base label per group. With T=0 the nonzero ordered entries have no directed path of length two, including returns. Their tails and heads are disjoint, so there are at most floor(m²/4) nonzero entries. When H≥floor(m²/4), the vanishing power sums then force all entries zero by Newton identities. There is no projective solution at infinity, for any u.

Suppose now that no complex mimic exists at the all-one list. By the homogeneous Nullstellensatz the specialized ideal contains every monomial of some sufficiently large common degree D: each variable has a power in the ideal. Form the matrix with all degree-D monomials as rows and every monomial multiple of every displayed relation of that degree as columns. At u=1 it has full row rank; fix a full minor nonzero there. At any realizable read the vector evaluating all degree-D monomials at that projective solution annihilates all columns and is nonzero. Thus the minor vanishes identically on the grouping. Divide by its value at 1. This produces a rational polynomial test, found by increasing D until full rank at 1, with no need to numerically compute the complex phases. With H≥floor(r²/4) this works simultaneously by taking the product over all groupings and multiplying by u_1 to remove the all-zero case.

## 3. Finite certificates through rank six

Take H=2r−2 for r=4,5,6; these values are ≥floor(r²/4). Proceed by increasing rank, so m<r is already covered by the earlier test at rank m (which excludes all complex mimics by the Laurent identity). Except for a single group of size r, and the partition 5+1 in rank six, every partition with m=r has k=Σ_g binom(|g|,2) with k+1≤H. For m≥3 the central reciprocal difference from the previous note already separates each such list, and at m=2 three reads suffice.

For one group write p_j for the jth power sum, q_j for its reciprocal counterpart. At a mimic p_1 q_1=1, so scale all phases to get p_1=q_1=1. The elementary symmetric coefficients of the phases are A=(1,1,...,e,e), e≠0; those of their inverses are the reversed list divided by e. Introduce t=1/e. Impose p_j q_j=1 for j=2 through H. For 5+1 the singleton already contributes one, so p_j q_j=0 for the five-group. Invert all phases if necessary to arrange p_1=0 and scale to product one. Then A=(1,0,b,c,d,1). The following exact rational calculation successively replaces generators by a Gröbner basis of the same ideal. All four ideals contain 1, excluding even complex mimics.

```python
from sympy import symbols,groebner,expand,QQ
def ps(A,H):
    ans=[len(A)-1]
    for j in range(1,H+1):
        ans.append(expand(sum((-1)**(i-1)*A[i]*(ans[j-i] if j!=i else i) for i in range(1,min(j+1,len(A))))))
    return ans
b,c,d,e,t=symbols('b c d e t')
for A in [[1,1,b,e,e],[1,1,b,c,e,e],[1,1,b,c,d,e,e],[1,0,b,c,d,1]]:
    mixed=A[1]==0
    B=A[::-1] if mixed else [1,1]+[t*x for x in A[2:-2][::-1]]+[t,t]
    H=5 if mixed else 2*len(A)-4
    p,q=ps(A,H),ps(B,H)
    G=[] if mixed else [e*t-1]
    V=[b,c,d] if mixed else A[2:-1]+[t]
    for j in range(2,H+1):
        G=list(groebner(G+[p[j]*q[j]-int(not mixed)],*V,domain=QQ,order='grevlex'))
        if G==[1]: break
    print(A,j,G,flush=True)
    assert G==[1]
```

Replay (SymPy 1.14.0), first unit ideal at j=6,8,10 and 5 respectively. Using successive bases avoids recomputing the entire high-degree system. The r=2,3 values already follow from the matching outer bounds. The forms at r≥7 need further work; in particular the simple no-infinity test at 2r−2 stops applying from r=8 on.

For the source application these are fixed-rank polynomials. On bounded inputs each has a bounded derivative with constant depending on the rank. Consequently the same linear-in-Q approximation error and a prime ceiling 2P^H follow under the previous note's hypotheses. No assertion is made that the size of the resulting polynomial is efficient.
