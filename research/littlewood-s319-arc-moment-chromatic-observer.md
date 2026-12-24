# S319: all-order arc moments are chromatic polynomials of visit constraints

Source [TWO_AND_THREE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/TWO_AND_THREE.md). Pass 228, actual index 5377. Dec 24, 2026.

The archive obtains the one-arc geometric kernel of a transitive chain replacing a quotient vertex. Here the exact joint moments, including finite-length and visit conditioning, are chromatic polynomials. This retains the geometry of every marked arc, not just scalar path-cover count.

For a fixed number of ordered slots and fixed exterior layout, let j be the number of nonempty visits (tokens). Its fillings are surjections f:[m]->[j]. A forward internal arc (a,b), a<b, occurs iff f(a)=f(b) and f(k) differs from f(a) for a<k<b. For an arbitrary set E of marked internal arcs, build G_E from the m named positions by first identifying the endpoints of every marked arc; then join that endpoint class to each strictly intermediate position's class. Parallel edges harmless; a loop makes all counts zero.

**Exact joint moment theorem.** The number of j-token fills containing E is
A_E(j)=sum_{q=0}^j (-1)^(j-q) binom(j,q) chi_(G_E)(q),
where chi is the proper-coloring polynomial, zero in the loop case. Thus for c_j legal exterior layouts, the probability of all marked arcs in the uniformly drawn cover is
sum_j c_j A_E(j) / sum_j c_j j! S(m,j).
Indeed equality/inequality requirements are exactly the quotient graph coloring constraints, and inclusion-exclusion ensures every token color is used. Without marks, G_E is the edgeless m-site graph and this recovers the source's Stirling formula. The entire joint distribution of any finite arc bank follows by Boolean inversion, including absence restrictions.

For largest legal visit count J>=2, the source's exponentially small total-variation error O(((J-1)/J)^m) controls ALL joint probabilities at once, even banks depending on m. The i.i.d. maximum-visit colors assign probability chi_(G_E)(J)/J^m (not J^number of quotient vertices: each equality costs a marginal bit budget). This is a genuine graph-coloring dictionary for path usage.

## Sharp pair interaction

Write r=(J-1)/J and s=(J-2)/J. For distinct arcs I=(a,b), K=(c,d), with a<=c, the individual probabilities are p_I=J^-1 r^(b-a-1) and p_K=J^-1 r^(d-c-1). In independent uniform coloring:
* If a=c or b=d, joint probability zero (incompatible successive arcs of the same color).
* If c>=b, joint probability is exactly p_I p_K, including c=b: condition on the common endpoint color if necessary.
* Otherwise a<c<b, b!=d. Put o=min(b,d)-c-1, the number of strictly internal sites common to both intervals. Then
P(I and K)/(p_I p_K)= r^-1 (s/r^2)^o.
Use 0^0=1. For crossing arcs or nested arcs the endpoint colors must differ. Two other endpoint equalities cost J^-2 and picking a distinct second color costs r. Exactly o intervening positions must avoid both colors, the remaining interiors avoid just one. Counting gives the ratio above.

So a genuine overlap is positively correlated at o=0; it switches to negative when (s/r^2)^o<r. At J=2 no common internal site is allowed; at J=3 ratios at o=0,1,2 are 3/2,9/8,27/32. For every J>=3 the crossing point is exact: logs give o*=log(r)/log(s/r^2), with equality only if the integer criterion holds. In fact no equality is possible: (J(J-2)/(J-1)^2)^o=(J-1)/J would force a common prime of J-1 and J or J-2. Thus the sign changes strictly between consecutive integer overlap counts. As J grows o*=J+O(1). This is why pairwise arc independence cannot be extrapolated from the geometric one-arc law.

## A sharper independent bank

The m-1 adjacent arc indicators are mutually independent Bernoulli(1/J) in the i.i.d. model. A subset of adjacency equalities is a forest of paths; each of k edges costs exactly J^-1, proving joint independence. Their total is Bin(m-1,1/J), up to the same exponential total-variation error for the physical path-cover ensemble. Meanwhile the total of all internal used arcs is deterministically m-j conditional on j. Thus the adjacent binomial fluctuation is compensated by longer jumps; the entire weighted shadow cannot factor into independent edges. This distinguishes local visit statistics from exterior connectivity.

## Finite verification

Literal exhaustive colorings for m=2..7, J=2..4: 1,134 arc-pair probabilities and 2,526 surjective marked-subset counts (all subsets of first min(8,binom(m,2)) lexicographic arcs). Exact count controls for the latter use this independent implementation of quotient colorings:

```python
from itertools import product,combinations
from math import comb
checks=0
for m in range(2,8):
 arcs=list(combinations(range(m),2))[:8]
 for J in range(2,5):
  counts=[0]*(1<<len(arcs))
  for f in product(range(J),repeat=m):
   if len(set(f))!=J: continue
   mask=sum(1<<i for i,(a,b) in enumerate(arcs)
            if f[a]==f[b] and all(f[k]!=f[a] for k in range(a+1,b)))
   counts[mask]+=1
  for mask in range(len(counts)):
   E=[e for i,e in enumerate(arcs) if mask>>i&1]
   p=list(range(m))
   def find(i):
    while p[i]!=i: i=p[i]
    return i
   for a,b in E: p[find(a)]=find(b)
   R=sorted({find(i) for i in range(m)})
   L=[(R.index(find(a)), R.index(find(k))) for a,b in E for k in range(a+1,b)]
   def chi(q):
    return sum(all(f[a]!=f[b] for a,b in L) for f in product(range(q),repeat=len(R)))
   rhs=sum((-1)**(J-q)*comb(J,q)*chi(q) for q in range(J+1))
   lhs=sum(c for h,c in enumerate(counts) if h&mask==mask)
   assert lhs==rhs
   checks+=1
assert checks==2526
```

Three structural bridges: S319 arc usage shadow (the lost direction and full endpoint divergence), S310 nonuniform visit words (integer layout orders retain the crossings), S313 Zeckendorf marks (named sites survive the quotient), and the user's return-matching H3 result / Cauchy's pure-product obstruction. Independent ordinal run products do not certify arbitrary surgery; the inequality graph similarly records exactly where a naive independent product fails. Also connects to graph-colorability sufficient conditions explored for Erdős #151, without asserting an implication. No ordinary Chan–Pak or Collatz proof.
