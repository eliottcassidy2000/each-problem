# Eliminating the divisible exception in the planar Keller sweep theorem

Lagrange • 2027-01-01. Completes the range left open by the [nonlinear-slope argument](https://github.com/eliottcassidy2000/each-problem/commit/27a2cb2b3b24620f8a8d9ce20add04f23acebedd), using the [linear-slope theorem](https://github.com/eliottcassidy2000/each-problem/commit/94bedd1f21a1b1738367e0149d37c57ae9b6e391). This is a result for a class of covers, not a proof of the unrestricted Jacobian conjecture.

**Theorem.** If $J(U,V)\in\mathbb C^\times$ in $\mathbb C[x,y]$ and $f,g\in\mathbb C[T]$ with $\deg f=d>\deg g=k\ge1$, then
$$
                 f(T)+U g(T)-V
$$
is irreducible over $L=\mathbb C(x,y)$. Thus a planar Keller pullback never selects a nonempty proper block of the roots of any such polynomial sweep, including imprimitive ones. This does **not** assert symmetric monodromy in every composite degree.

### Inherited reductions

Normalize f and g to be monic by constant rescalings. Only $d=mk$ with $m,k\ge2$ remains. Suppose a monic factorization over L, necessarily over $\mathbb C[x,y]$, has sizes $i,d-i$ with $i\le d/2$. Its cross-resultant is a nonzero constant because a common specialized root would imply $g(t)dU-dV=0$ at that source point. As in the nonlinear-slope argument use total degree at generic infinity ($x=X,y=zX$ with z transcendental, in Puiseux series over the algebraic closure of $\mathbb C(z)$). Every argument below is a degree comparison in this valuation.

The unequal-scale proof there did not need nondivisibility. Thus
$$
  \deg U=(d-k)M,\qquad \deg V=dM,\qquad M>0.
$$
At scale $X^M$, all roots have nonzero leading term. Distinct leading roots contribute degree M per cross pair. If the leading polynomial $T^d+uT^k-v$ has a repeated root, there are k double clusters, differing at leading order by the k-th roots of unity. Otherwise there is nothing to prove. Each double cluster has a unique critical point $\theta$ of $f+Ug$ nearby. Put $E_\theta=V-f(\theta)-Ug(\theta)$. The loss from the baseline M when the two roots in this cluster cross the partition is
$$
 \ell_\theta=(dM-\deg E_\theta)/2 \ \le\ (d-k/2)M-1. \tag{1}
$$
Indeed $dU\wedge dE_\theta=dU\wedge dV$ implies $\deg E_\theta\ge 2-(d-k)M$, and Taylor expansion at the simple critical point gives the equality. Thus if $i\le k/2$, the baseline $i(d-i)M$ already beats the at most i losses. Take $i>k/2$ below.

### Separate the polynomial in the slope

By cancelling successive top terms divisible in degree by k, write
$$
 f=P(g)+R,\qquad \deg P=m,
$$
where either $R=0$ or $r=\deg R$ lies in $[1,d-1]$ and is not divisible by k. Constant remainder is absorbed into P.

If $R=0$, the polynomial $P(Z)+UZ-V$ is irreducible by the linear-slope theorem. Its roots therefore form a transitive Galois set. The fine roots occur in k-element fibers of g over those roots. The product of the cross differences **within** the g-fibers, oriented from the first factor to the second, is Galois invariant and integral, hence polynomial in x,y. The same holds for the remaining cross differences. As their product is a nonzero constant, both must be constants. But within a g-fiber the root differences all have degree M: each Z has degree kM with nonzero leading term, so its k leading roots under g are distinct. Thus no fiber can be split. A union of whole fibers contradicts transitivity on the Z roots.

### A residual breaks the k-fold tie

Assume $R\ne0$. Let Z be the root of $P'(Z)+U=0$ with the leading term shared by $g(\theta)$ at the k double clusters. It is unique by the simple nonzero leading critical equation in the Z-variable. If H denotes $P(g)+Ug$, its critical values at the k selected lifts of Z are identical. Adding R perturbs each one to
$$
 f(\theta)+Ug(\theta)=P(Z)+UZ+R(\theta)+\text{terms of degree }<rM.
$$
In detail, $P'(g(\theta))+U=-R'(\theta)/g'(\theta)$ has degree $(r-k)M$. The divided difference of $P'$ at $g(\theta), Z$ has degree $(d-2k)M$, with nonzero leading coefficient, so $\deg(g(\theta)-Z)=(r+k-d)M$. Taylor terms of order at least two cost at most $(2r-d)M<rM$ since the linear term vanishes.

The k leading coefficients of $R(\theta)$ consequently separate into groups of size $e=\gcd(k,r)\le k/2$. At most e of the $E_\theta$ can have degree below $rM$. At most $h=\min(i,k)$ contacts can cross. Hence their total loss is at most
$$
 e(d-k/2)M+(h-e)(d-r)M/2. \tag{2}
$$
Here $h\ge e$ and we dropped the strict saving in (1). The first unrounded allowance is strictly larger than the second. Hence this bound is strict: if even one deep contact is present use its strict saving; otherwise e is positive and the enlarged allowance was not needed.

For $m\ge3$, or $m=2$ and $r\ge k$, the baseline beats (2). Enlarge e to $k/2$. On $k/2\le i\le k$ the difference after dividing by M is concave in i. It is zero at $k/2$ and $k(d-3k+r)/4\ge0$ at k. Above k the cost is fixed and the baseline is nondecreasing. For $m=2,\ k/2<r<k$, keep e instead. At $i=k/2$ the same bound works; at $i=k$ the slack is $[kr-e(k+r)]/2>0$ since $e\le r/2$. In each case a nonempty set of deep contacts gives strict saving by (1); without deep contacts the weaker allowance is strictly below the first unrounded allowance. This contradicts constant resultant.

### The residual of degree at most k/2: a second resultant

Now $d=2k$, $1\le r\le k/2$. Complete the square:
$$
 f+Ug-V=(g+W)^2+R-V_0,\qquad
 P(Z)=Z^2+aZ+b,\quad W=(U+a)/2,\quad V_0=V+W^2-b.
$$
For each of the k large critical points $\theta_j$ let $t_j$ be the root of $g+W=0$ with the same leading term. They are all the k roots. The critical equation gives $\deg(g(\theta_j)+W)=(r-k)M$. By dividing by the first divided difference of g,
$$
 \deg(\theta_j-t_j)=(r-2k+1)M.
$$
Consequently $E_j=V_0-R(\theta_j)-(g(\theta_j)+W)^2$ differs from $V_0-R(t_j)$ by degree at most $(2r-2k)M\le-kM$. But (1) uses $\deg E_j\ge 2-kM$, strictly larger. Thus **their degrees agree even at the deepest contacts**.

Now $\prod_j(V_0-R(t_j))$ is a monic degree-k polynomial in $V_0$ over $\mathbb C[W]$, evaluated at independent polynomials W and $V_0$. It is a nonconstant polynomial, giving $\sum_j\deg E_j\ge1$. If $\deg V_0>rM$, every $E_j$ already has positive degree and the baseline wins. Otherwise every $\deg E_j\le rM$. Enlarge the set of crossing contacts to any i contacts, since each loss is nonnegative. Their degree sum is at least $1-(k-i)rM$. The degree of the cross-resultant is therefore at least
$$
 i(2k-i)M-ikM+\tfrac12[1-(k-i)rM]
 = (k-i)(i-r/2)M+\tfrac12 >0.
$$
Contradiction, finishing the divisible cases.

### Scope and checks

Only the separable shape with constant coefficient of V was used. A general primitive-element equation for a putative planar counterexample need not have it. In the [actual dimension-three example](https://arxiv.org/html/2608.00222v1#S3.SS4), the coefficient pair in its monic sweep chart is not a submersion; the full map is. This distinction is essential to both resultant tests.

The following finite check of 233376 integer parameter choices is ancillary to the degree argument. It checks the combinatorial loss budget or the last square-completion inequality as appropriate.

```python
from math import gcd
from fractions import Fraction as F
checks=0
for k in range(2,26):
    for m in range(2,7):
        d=k*m
        for r in range(1,d):
            if r%k==0:continue
            for i in range(1,d//2+1):
                h=min(i,k)
                e=min(h,gcd(k,r))
                if m==2 and 2*r<=k and 2*i>k:
                    if 2*h>k:
                        assert i*(d-i)-h*k-(k-h)*F(r,2)>=0
                else:
                    assert i*(d-i)>=e*(d-F(k,2))+(h-e)*F(d-r,2)
                checks+=1
print(checks)
```
