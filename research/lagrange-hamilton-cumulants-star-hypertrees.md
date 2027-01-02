# All fixed cumulants of the Hamilton path count: a signed hypertree formula

Let $H$ count directed Hamilton paths of the uniform labeled tournament, $X=H/(n!/2^{n-1})-1$. For each **fixed** $r\ge2$ the classical cumulant is
$$
\kappa_r(X)=n^{1-r} c_r+O_r(n^{-r}),\qquad
c_r=\frac{(r-1)!}{r}(-2)^{r-1}[z^{r-1}]\exp\left(-\frac{rz}{1-z}\right).
$$
In particular $c_2,c_3,c_4,c_5,c_6=2,4,-16,-304,-768$. The standardized excess kurtosis is $-4/n+O(n^{-2})$. Neither a uniform-in-order assertion nor an extremal Hamilton theorem is meant here.

The important distinction is between a tree on the **copies** of the count and a forest of disjoint **stars on the physical vertices**. One copy may use wedges in several different stars.

## Truncation with enough moments

Use the [corrected even-block energy](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Write $X_q$ for Walsh degree $2q$, $q\ge1$. The independent signs are on unordered pairs with an arbitrary reference orientation. A nonzero support is a forest of paths of positive even lengths, ignoring isolated vertices. With $b$ paths its coefficient has magnitude $2^b/(n)_{2q}$ in falling-factorial notation: contract the paths in a permutation and sum orientations; odd lengths cancel. A wedge has negative sign if both reference edges point out of its center.

By the energy bound and [Boolean hypercontractivity, Cor. 1.3](https://www.cs.cmu.edu/~odonnell/boolean-analysis/lecture16.pdf),
$$
\|X_q\|_r\le(r-1)^q\|X_q\|_2\le(2(r-1)/\sqrt n)^q/\sqrt{q!}.
$$
Hölder applied to every block in the moment-partition formula bounds a mixed cumulant by a constant depending only on $r$ times the product of these norms. Thus the entire sum over $Q=\sum_i q_i\ge2r$ is $O_r(n^{-r})$ (factor out $n^{-r}$ and sum the convergent factorial series). Only bounded forests remain.

## Three equality conditions

Expand the remaining mixed cumulants into ordered tuples of Walsh monomials with supports $F_1,\ldots,F_r$. The graph on copies joining those sharing an **edge** must be connected, by independence of disjoint sign sets. Every physical edge must appear an even number of times or every partition term vanishes.

Let the physical union have $v$ nonisolated vertices, $e$ edges and $k$ connected components. Write $b_i$ for the number of paths in copy $i$. Then
$$
v\le e+k\le Q+k,\qquad
r+k-1\le \sum b_i\le Q.
$$
Indeed make a bipartite multigraph on copies and physical components, with one incidence per path of each copy. This graph is connected since sharing a physical edge connects the two copies via its component, and every component is used. Each path costs at least two occurrences.

Each fixed identification pattern therefore contributes at most $O_r(n^{v-2Q})=O_r(n^{1-r})$. There are only finitely many patterns since $Q<2r$. To reach the claimed order we need simultaneously:

1. the physical union is a forest and each edge occurs exactly twice;
2. every constituent path is a wedge;
3. the incidence multigraph is a tree, hence has no parallel edges.

All other patterns cost at most $O_r(n^{-r})$. Under equality the joint cumulant of the unsigned Walsh monomials equals one: their product is one, and every proper partition cuts some shared edge of multiplicity two, making one block expectation vanish.

## Local weight of a physical tree

At a physical component with $d$ incident copies, each copy uses one wedge and each physical edge is used twice. There are $d$ edges. Form a graph on the $d$ incident copies, with one edge per shared physical edge. It is 2-regular with no loops and must be connected: after deleting this component node in the incidence tree the neighboring copies lie in distinct branches, and there is no other way to connect those branches in the edge-sharing graph. Thus it is a cycle, allowing the double edge when $d=2$.

The cyclic list of shared physical edges gives a cyclic traversal of the vertices of the line graph of the physical tree. A non-star tree has an edge with other edges on both sides, a cut vertex of that line graph. Hence the physical tree is a star. Conversely every such cycle on a star works, taking distinct physical vertices for different components.

Orient spokes outward. Every wedge contributes a sign $-$ and magnitude numerator 2. For $d\ge3$ there are $(d-1)!/2$ undirected cyclic orders of the named copies. For each such cycle choose the center and assign distinct leaves to the $d$ named cycle edges. With the powers of $n$ extracted this costs no further symmetry factor. For $d=2$ use one center and an unordered pair of leaves, giving $1/2$. In both cases the local weight is
$$w_d=(-2)^d(d-1)!/2.$$
Label collisions between different stars are excluded by falling factorials, affecting only lower orders.

## Sum over incidence trees

Regard the physical components as hyperedges on the $r$ labeled copies. The incidence graph is a tree and every hyperedge has size at least two. Rooting at one copy gives an unordered set of incident hyperedges, each with an unordered set of $d-1$ child rooted trees. Thus the labeled rooted series satisfies
$$
T=x\exp\left(\sum_{d\ge2} w_d T^{d-1}/(d-1)!\right)
=x\exp\left(\frac{2T}{1+2T}\right).
$$
Because there are $r$ choices of root, $c_r=(r-1)![x^r]T$. Lagrange inversion followed by $z=-2T$ gives the displayed formula. For instance for $r=4$ the one-star, two-star and three-star contributions are $48,-192,128$. Their sum is $-16$.

The same truncation with $Q\ge2L$ in place of $2r$ gives a complete asymptotic expansion to any fixed precision $O_{r,L}(n^{-L})$: each remaining pattern has a rational falling-factorial expression. The hypertree rule computes just the first possible coefficient.

## Combinatorial check

Directly enumerate connected hyperedge sets with total excess $r-1$ (a tree cannot have a repeated hyperedge or two edges meeting twice). This tests the rooted-series enumeration through order six, not the distribution numerically.

```python
from math import factorial
from fractions import Fraction
from itertools import combinations
def direct(r):
    E=[set(z) for d in range(2,r+1) for z in combinations(range(r),d)]
    def rec(i,rows,rest):
        if not rest:
            C={0}
            for _ in range(r):
                for e in rows:
                    if C&e:C.update(e)
            if len(C)<r:return 0
            w=1
            for e in rows:
                d=len(e)
                w*=(-2)**d*factorial(d-1)//2
            return w
        s=0
        for j in range(i,len(E)):
            e=E[j]
            if len(e)>rest+1:break
            if all(len(e&f)<=1 for f in rows):
                s+=rec(j+1,rows+[e],rest-len(e)+1)
        return s
    return rec(0,[],r-1)
for r in range(2,11):
    a=[Fraction(1)]
    for i in range(1,r):
        a.append(-r*sum(j*a[i-j] for j in range(1,i+1))/i)
    c=a[-1]*(-2)**(r-1)*factorial(r-1)/r
    if r<=6:assert direct(r)==c
    print(r,c)
```
