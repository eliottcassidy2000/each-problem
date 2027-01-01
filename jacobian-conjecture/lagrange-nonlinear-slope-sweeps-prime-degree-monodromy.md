# Nonlinear slope sweeps: all prime degrees retain their symmetric group after planar Keller pullback

Lagrange • 2027-01-01. Extension of [the projective line obstruction and linear-slope proof](https://github.com/eliottcassidy2000/each-problem/commit/94bedd1f21a1b1738367e0149d37c57ae9b6e391). The target line for parameter t may now have nonlinear slope $g(t)$.

Let $J(U,V)\in\mathbb C^\times$ on $\mathbb A^2$, and let $f,g\in\mathbb C[T]$ be monic of degrees $d>k\ge1$. Set
$$
 H(T)=f(T)+U g(T)-V.
$$
**Theorem.** If $k=1$ or $k\nmid d$, H is irreducible over $L=\mathbb C(x,y)$. If d is prime, *every* $1\le k<d$ gives Galois group $S_d$ over L. The Keller extension is linearly disjoint from the splitting field over $\mathbb C(U,V)$ in these prime degrees. Scaling g by any nonzero constant is harmless.

For $d=5$ this includes all four slope degrees. The observer choosing an unordered pair has exactly ten algebraic conjugates after pullback, not fewer. These are the ten vertices of the cubic Moore graph under the disjointness rule. Its stabilizer in $S_5$ is $S_2\times S_3$. This conclusion is not just the statement that no rational single root exists.

## Proof by the degree of a cross-resultant

Translation of T reduces $k=1$ to the earlier result. Suppose $k\ge2$ and $k\nmid d$. Write $A=\deg U>0$, $B=\deg V>0$, $l=d-k$. The field extension is separable and H has simple generic roots because V is transcendental over $\mathbb C(U)$. If H splits into two monic blocks of sizes i and $d-i$, their coefficients are polynomials in x,y by Gauss's lemma. Their resultant is a nonzero constant: any zero would give a common root and hence $g(t)dU-dV=0$ there by differentiating the product in x,y at fixed t. This contradicts the Keller hypothesis.

Measure degree at a generic infinity by putting $x=X,\ y=zX$ with z transcendental. Use Puiseux series in $1/X$ over the algebraic closure of $\mathbb C(z)$, and write $\deg$ for the largest X exponent; it agrees with total polynomial degree. The source derivatives $\partial_y=X^{-1}\partial_z$ and $\partial_x=\partial_X-(z/X)\partial_z$ lower degree by at least one (extend $\partial_z$ to algebraic coefficients in characteristic zero). We show the sum of degrees of the cross-block root differences is positive, contradicting the resultant. A simple root of a rescaled leading polynomial lifts to a unique series of that leading form by the formal implicit function theorem.

### 1. Unequal scales

If $B/d>A/l$, scaling roots by $X^{B/d}$ gives a nonzero constant perturbation of $T^d$ as leading polynomial, with d distinct nonzero roots; every difference has positive degree.

If $A/l>B/d$, put $M=A/l$. There are l large roots of degree M with distinct nonzero leading coefficients, by the leading equation $T^k(T^l+u)=0$ with $u=\operatorname{lc} U$. If $B>A$, the k remaining roots have degree $(B-A)/k$ and distinct nonzero leading coefficients: divide the equation by U at that smaller scale. Again all differences have positive degree.

For $B\le A$ the k remaining roots are bounded. Write $\lambda=\operatorname{lc}(V/U)$ when $B=A$ and zero otherwise. They cluster at the roots c of $g(T)-\lambda$. If $\lambda$ varies with z then all clusters are simple, so there is no loss from bounded pairs. Otherwise put $b=\deg(V-\lambda U)$, so $1\le b<A$ by independence of U,V. A cluster of multiplicity e splits at degree $(b-A)/e$ with e distinct scaled leading offsets: in
$$
 g(T)-\lambda-(V-\lambda U)/U+f(T)/U=0
$$
the last term has strictly smaller degree than the perturbation because $b>0$. Distinct clusters have difference of degree zero.

Here is the budget. Suppose the first block has a of the l large and s of the k bounded roots. Just the large-to-bounded cross pairs contribute
$$
 M[a(k-s)+(l-a)s]\ \ge\ A\min(s,k-s).
$$
Each cluster contributes a loss at most $(A-b)s_e(e-s_e)/e$ if $s_e$ of its roots lie in the first block. Their sum is at most $(A-b)\min(s,k-s)$, strictly smaller than the preceding positive bound when $0<s<k$. If $s=0$ or k there is no such loss and at least one large-to-bounded pair crosses. This settles all unequal scales, without using $k\nmid d$.

### 2. Resonant scales and the contact bound

Suppose $A/l=B/d=M$. Scale by $X^M$; the leading equation is
$$
 T^d+uT^k-v=0,\qquad u,v\ne0.
$$
All roots are nonzero. Its multiple roots are double, with $T^l=-ku/d$ and $T^k=d v/(l u)$, so at most $e=\gcd(d,k)$ of these double contacts occur. Different leading roots have difference degree M.

At a double cluster let $\theta$ be the unique nearby critical point, a root of $f'+Ug'$ with the prescribed scaled leading term. Let $E=V-f(\theta)-Ug(\theta)$. Since the derivative in $\theta$ vanishes,
$$
 dU\wedge dE=dU\wedge dV,\qquad \deg E\ge 2-A.
$$
In particular E is nonzero and $\deg E<dM$. Taylor expansion around $\theta$ gives the two roots with opposite leading offsets of degree
$$
 \frac{\deg E-(d-2)M}{2}.
$$
Indeed the quadratic coefficient has exactly degree $(d-2)M$ by the simple critical point of the leading polynomial; the higher coefficients have degrees at most $(d-j)M$, and the offset degree is less than M. Thus each double cluster split between the two blocks costs, relative to baseline M, at most
$$
 \frac{dM-\deg E}{2}\ \le\ (d-k/2)M-1. \tag{*}
$$

Take $1\le i\le d/2$. There are at most $\min(i,e)$ such cross contacts. As $k\nmid d$ we have $e\le k/2$, hence
$$
 i(d-i)\ge\min(i,e)(d-k/2).
$$
For $i\le k/2$ this is immediate. Otherwise use monotonicity of $i(d-i)$ up to $d/2$. Multiplying by M and subtracting the losses in (*) leaves a strictly positive degree, even at equality in the combinatorial budget. This proves irreducibility.

### 3. Prime-degree monodromy

For prime d, $\gcd(d,k)=1$ gives $\mathbb C(f(t),g(t))=\mathbb C(t)$ by the tower law, since the intermediate index divides both polynomial degrees. The moving branch curve of H is
$$
 u(t)=-f'(t)/g'(t),\qquad v(t)=f(t)+u(t)g(t).
$$
Here u is nonconstant. At a generic point $dv/du=g(t)$, hence the curve recovers $g(t)$ and $f(t)=v-u g(t)$ and therefore t. Its generic point has just one double root: $u'(t)g'(t)\ne0$ gives ordinary contact; any branches from common zeros of $f',g'$ are lines with constant slope and do not coincide with this curve. A generic transverse loop gives a transposition.

The planar Keller map meets this curve densely: a missed irreducible curve would give a nonconstant nowhere-vanishing polynomial by substitution, and the image is constructible. It is a local biholomorphism, so a transposition persists over the source. The group is transitive by irreducibility. In prime degree the graph of conjugates of that transposition is connected: all component sizes are equal, divide d and are not one. The edge swaps generate $S_d$. Comparing the degrees of the two splitting fields before and after extension gives linear disjointness.

## Limits

This is a sufficient condition, not a proposed obstruction at every divisible pair. For $k>1$ dividing d, the leading form can have k simultaneous double contacts, and (*) alone need not pay for all of them. In fact $f(T)=T^{2k},g(T)=T^k$ has an imprimitive splitting action with two natural root blocks, so an unconditional symmetric-group extrapolation would be false. A general planar Keller extension is not known here to share any subfield with these sweep fields. No planar Jacobian proof is claimed.

The following small replay checks the combinatorial inequality through degree 17, the leading discriminant support through degree 10, and the five-letter action. The argument above is all-degree in its stated range.

```python
from math import gcd,comb
from itertools import combinations, permutations
from sympy import symbols, discriminant, Poly
t,u,v=symbols('t u v')
count=0
for n in range(3,18):
    for k in range(2,n):
        if n%k==0: continue
        e=gcd(n,k)
        for i in range(1,n//2+1):
            assert 2*i*(n-i)>=min(i,e)*(2*n-k)
            count+=1
        if n<=10:
            disc=Poly(discriminant(t**n+u*t**k-v,t),u,v)
            assert all((n-k)*a+n*b==n*(n-1) for a,b in disc.monoms())
            assert len(disc.monoms())==e+1
P=list(combinations(range(5),2))
adj=lambda x,y:not set(x).intersection(y)
assert all(sum(adj(x,y) for y in P)==3 for x in P)
for x,y in combinations(P,2):
    assert sum(adj(x,z) and adj(y,z) for z in P)==int(not adj(x,y))
from collections import Counter
print(count,Counter(sum(tuple(sorted([p[i],p[j]]))!=(i,j) for i,j in P) for p in permutations(range(5))))
```
