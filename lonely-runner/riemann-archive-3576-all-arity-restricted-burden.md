# All-arity restricted sum rigidity and stable two-boundary shape census

**Archive rotation 3576 (opus 2026-07-09 S197).** Source [S197](https://github.com/eliottcassidy2000/math/commit/dd9b973912a527adc95b4f22797c2b68ca431352) cites the kernel-checked minimal pair burden theorem in THM-676(iv), explicitly requiring seven sites and correcting the earlier THM-675 label. This is a mathematical extension of that burden axis, not a new Lean verification or a lonely-runner proof.

## Theorem

Write R_k(A) for sums of k distinct members of a strictly increasing n-set of reals and e=|R_k(A)|-k(n-k)-1. For fixed k>=3, e>=0, and n>=10(e+k)^2:

1. Every such A is positively affinely equivalent to a primitive integer interval with h holes, 0<=h<=e. In particular e=0 forces an arithmetic progression.
2. The number of positively affine equivalence classes is an explicit polynomial of degree floor(e/k). For e=kt or kt+1 its leading coefficient is respectively 1/t! or 2/t!. Reflection is not quotiented out.

There is also an independent sharp zero-excess statement for all 2<=k<=n-2, n>=5, without the large-n restriction.

## Pair shadows by ranks of increasing tuples

The poset of increasing k-subsets of [n] has rank r=sum(i_j-j) and height k(n-k). Every cover strictly increases the actual sum. Freeze k-2 exterior indices of any consecutive block of m=n-k+2 indices. The remaining two indices range freely over this block. The interval of ranks between its minimal and maximal tuples has length 2(m-2). Extend maximal chains below and above the interval to the global endpoints. All sums obtained outside the pair shadow are strictly below or above its whole range. Consequently the pair excess of **each such block** is at most e. This is a genuine inequality on actual sums, not merely rank counting.

For e=0, replace k by n-k if necessary (complements reflect sums). Then k<=n/2, m>=5 for n>=5 and k>=2. Both end blocks have zero pair excess, hence are APs by the archived S197 general theorem (n>=5); their overlap has at least two consecutive elements, so slopes agree. Their union is an AP. The excluded cases k=1,n-1 have automatic equality; n=4,k=2 has non-AP equality, as in S197.

## Quantitative lattice extraction

For integer sets apply [Lev, Restricted set addition in groups I, Theorem 1](https://math.haifa.ac.il/seva/Papers/rsa1.pdf#page=2) to the two end blocks of size m. In primitive normalization, the long-diameter branch forces pair excess >=(phi-1)m-3, impossible by the stated n bound. Each block therefore has at most e holes in its own primitive grid. If steps differ, the common points lie on a common sublattice whose step is at least twice the smaller step. Their count n-2k+4 is then at most floor((m+e-1)/2)+1, contradiction. Thus the grids agree and the full set has at most 2e holes (the spans overlap). Common primitive step remains primitive on the union.

For real sets first approximate inside the finite rational equality chamber of all k-sums and all pair sums (preserve every equality and strict comparison, as well as order). Each rational approximation can be rescaled to integers. The finite list of at most 2e-hole normalized shapes has a constant subsequence, so the limit lies on its same positive affine orbit. This transfers the preceding result to reals.

## Bulk and two boundaries

Let l=n+h-1, A=[0,l] minus H, |H|=h. Define
C=C(h,k)=(k-2)(h+k-3)+2(h+k-2)+1.
Under the n bound and h<=2e, C< n/2. Freeze any k-2 consecutive members of A (consecutive in the ordered list), whose sum is B. Removing these anchors and the h holes destroys at most h+k-2 of the disjoint distinct-pair representations of any integer s. Thus every s in [2(h+k-2)+1,2l-2(h+k-2)-1] is a surviving pair sum. The corresponding translated interval lies in R_k(A). Slide the anchors one place each time: B increases by at most h+k-2, and the intervals overlap since l is sufficiently large. The first B<= (k-2)(h+k-3), and reflection gives the other end. Hence [C,kl-C] is covered. Missing sums can only lie in [binom(k,2),C-1] or its reflection.

Set H_L=H intersect [1,C-1], H_R=(l-H) intersect [1,C-1]. These disjoint windows determine the missing sums exactly, without seeing the interior:
d_k(J)=#{s in [binom(k,2),C-1]: s has no k-distinct representation in [0,C-1] minus J}.
Then e=kh-d_k(H_L)-d_k(H_R).

### Exact shore tariff

Let b_0=0<b_1<...<b_{k-2}=b be the first k-1 surviving local sites and B=sum b_i. (The chosen C is larger than b+1 and B+b+1 under the h bound.) The region below B+b+1 has at most B+b+1-binom(k,2) missing integers; thereafter any missing s maps injectively to the hole s-B>b by using the first k-1 sites. A hole x<b contributes to B+b+1-binom(k,2) by the number of anchors greater than x plus one, at most k-1. A hole after b contributes at most one. Therefore d_k(J)<=(k-1)|J|, and for k>=3 equality requires every hole before the first positive surviving site (an initial run 1,...,|J|). Conversely such an initial run attains equality: the minimum k-sum rises by (k-1)|J|, after which the fixed first k-1 anchors represent every sum through C-1. These conclusions apply for |J|<=h. In particular e>=h, improving the initial lattice extraction from 2e to e.

## Stable polynomial, all k

For each h define the finite polynomial
G_{k,h}(u,v)=sum_{J subset [1,C(h,k)-1], |J|<=h} u^|J| v^d_k(J).
The interior has l-1-2(C-1)=n+h-2C free slots. The exact answer is
N_{k,e}(n)=sum_{ceil(e/k)<=h<=e} [u^h v^(kh-e)] (1+u)^(n+h-2C(h,k)) G_{k,h}(u,v)^2.
All sets so constructed are primitive: more than half the grid sites survive, so some adjacent pair survives. The formula counts named left and right shores distinctly and is bijective.

For a term with j shore holes and h-j interior holes, kh-e<= (k-1)j, so h-j<= floor((e-h)/(k-1))<=floor(e/k). Put e=kt+r, 0<=r<k. Attainment uses h=t+r, r initial shore holes (any split of r between the two shores) and t arbitrary interior holes; the tariff gives defect (k-1)r. Thus degree is exactly t. For leading terms h=t+j, kj-r<= (k-1)j implies j<=r. When r=0 necessarily j=0; when r=1 necessarily j=1 and its unique hole is initial on either shore. This proves the leading coefficients. For k=2,3 the sharper windows in previous rotation records are preferable; this construction is uniform in k, not optimized in n.

## Exact replay

Python integer bitsets calculate R_k without any floating point. Seed 197, k=3..8, h=0..5, 45 fixtures each, n=2C+20; 1620 checks of the two-boundary formula and per-shore tariff, including the equality direction.

```python
import random
def rs(a,k):
    d=[1]+[0]*k
    for x in a:
        for i in range(k,0,-1): d[i]|=d[i-1]<<x
    return d[k]
def C(h,k): return (k-2)*(h+k-3)+2*(h+k-2)+1
def d(J,B,k):
    W=rs([v for v in range(B) if v not in J],k)
    return sum(not (W>>s&1) for s in range(k*(k-1)//2,B))
rng=random.Random(197)
for k in range(3,9):
    for h in range(6):
        B=C(h,k); n=2*B+20; l=n+h-1
        for _ in range(45):
            H=set(rng.sample(range(1,l),h))
            L={x for x in H if x<B}; R={l-x for x in H if l-x<B}
            real=rs([x for x in range(l+1) if x not in H],k).bit_count()-k*(n-k)-1
            dl,dr=d(L,B,k),d(R,B,k)
            assert real==k*h-dl-dr
            assert dl<=(k-1)*len(L) and dr<=(k-1)*len(R)
            if dl==(k-1)*len(L): assert L==set(range(1,len(L)+1))
```

## Active archive dictionary

* [Gauss's commuting hole components](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-commuting-hole-components-exact-palette-partition.md): exact separated whole color classes rather than aggregate missing labels. Here physical shore holes similarly determine all missing sums, whereas the scalar h alone cannot.
* [Numerology 14, cycle-budget LRC](https://github.com/eliottcassidy2000/numerology/blob/main/14/cycle-budget-lonely-runner.md): the tight thirteen-speed cyclic mask's one-hole optimum is mod14. This suggests comparing fixed small hole budgets of parity classes with exact modular gap cover; the present integer theorem cannot directly substitute for the cyclic covering condition.
* [Selector path bundles to laminar maxima](https://github.com/eliottcassidy2000/translations/blob/main/selector-path-bundle-to-laminar-maxima-certificate.md): preserve both total gain and agreement class rather than merely a selected point; here the pair shadow is convex in actual sum order, and the outside chain consumes the exact rank budget.
* [Weil S132](https://github.com/eliottcassidy2000/each-problem/commit/2a9f105ad061236e5fb48395aca75e47935cc81c): an ancestry-respecting Hamilton order versus all arborescences. The analogous operation here is extension of a local order to a global saturated chain plus a proof that it doesn't overlap the local image. Not an implication between the tournament and sumset theorems.

Next: derive a *small-n* higher-arity stability bound via the simultaneous pair shadows, and determine which resulting low-burden class shapes actually fail the modular LRC(14) covering test. The stable polynomial is an arithmetic classification, not the covering conclusion.
