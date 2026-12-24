# S281: sharp weighted width envelope, exact stability and physical lift criterion

[Source Klein S281](https://github.com/eliottcassidy2000/math/commit/3b1e6c172e6a21bd71fd02a26594c83c18f23554) proposes any power-saving in Q_s over quadratic growth and suggests thin-arc weights suppress clustered endpoints. [S280 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e3fd5c650afdc9b90afd59990e956cc4d0e71e74) disproves every such uniform saving on a primitive physical prime family. The correct replacement is the following optimal width-only theorem, including a stability identity, a criterion for when widths alone CAN yield subquadratic energy, and a named physical lift test. It extends [Boxeph S78's independent exact unweighted variance extrema](https://github.com/eliottcassidy2000/each-problem/commit/42ca890ae52b1e8c4a3b40295bd30a85fa6b2ec4) to weighted convex order and exact placement cost.

## Widths give sharp convex order, but not a universal saving

Let original disjoint intervals have lengths L_i, fold by integer w, and write wL_i=k_i+α_i, 0≤α_i<1. Each contributes k_i+1_(A_i)(y), where A_i is the residual circular arc of length α_i beginning at the folded left endpoint. Thus after dropping constants the unweighted count is X=Σ1_Ai. As proved in S280, the all-sign endpoint energy is Q=4π² Var X.

More generally take Y=Σ c_i1_Ai, c_i≥0. Negative weights can be reduced to positive by complementing the corresponding residual arcs and subtracting constants: −c1_A=c1_(A^c)−c. Write W=Σc_i, T=Σc_iα_i. Then
    Var Y ≤ Σ_(i,j)c_i c_j[min(α_i,α_j)−α_iα_j].
The upper bound is simultaneous pairwise overlap maximality, attained when all arcs are nested from the same start. It is stronger than an upper bound on variance: nested arcs maximize Eφ(Y) for EVERY convex φ. For the upper-tail integrated quantile of Y, using any measurable E of measure p,
    ∫_E Y ≤ Σ c_i min(α_i,p).
Nested arcs achieve this for E=[0,p) at every p, and their mean is T. Equivalently for each stop-loss function (Y−h)_+, use its supremum over measurable E of ∫_E(Y−h); linear terms agree and every convex piecewise-linear function is a positive combination of stop-loss functions and an affine function. Approximation on [0,W] gives all convex φ. This controls higher moments as well as the quadratic ledger.

For unit weights, the minimum in convex order is the integer variable supported on floor(T),ceil(T) with mean T: its distribution is attained by laying the residual arcs consecutively around the circle. Every possible integer count of mean T majorizes it by convexity of the chord connecting the two adjacent integers. Hence the sharp unweighted lower variance is {T}(1−{T}), as in Boxeph's result.

The exact upper-stability identity, valid for arbitrary nonnegative weights, is
    W²/4−Var Y = (T−W/2)² + Σ_(i<j)c_i c_j |A_i△A_j|.
Proof: W T−E Y²=Σ_(i<j)c_i c_j(α_i+α_j−2|A_i∩A_j|). Complete the square. All terms on the right are nonnegative. Equality on the universal upper bound requires T=W/2 and all nonzero-weight arcs identical a.e.; their common length is 1/2. For unit weights, Q≤π²r² replaces S281's 4π²r²/3 and is sharp, with an exact geometric explanation of approaching equality. This is still quadratic.

There is also a precise criterion for widths **alone** to ever force power-saving. For unit weights let m_r=r^-1Σ α_i(1−α_i). The maximal variance over residual placements satisfies
    r² m_r² ≤ Var_max ≤ r² m_r.
The first follows from min(a,b)−ab≥a(1−a)b(1−b) for a,b∈[0,1]; the second from Cauchy–Schwarz on the indicator covariances. Therefore the width-only envelope is o(r²) iff m_r→0, equivalently the fraction of residual widths in [ε,1−ε] tends to zero for every ε>0. This is a necessary and sufficient *width-only* criterion. It is not a criterion for the actual placements, which may cancel much more. Physical widths L_i→0 are insufficient: the relevant values are α_i={w L_i}, not L_i. In particular when L_i=1/(2w), arbitrarily thin original arcs have α_i=1/2.

## Exact physical lift cost for named residual arcs

Given residual arc starts θ_i mod1 with fixed scaled lengths ℓ_i=wL_i=k_i+α_i, and a prescribed cyclic order of the original named arcs, define the minimum gap
    g_i = {θ_(i+1)−θ_i−ℓ_i}, with cyclic indices.
Then these residual placements can be lifted to disjoint original half-open intervals on a circle of circumference w iff
    w ≥ Σ_i(ℓ_i+g_i).
Indeed the next lifted start must have the specified residue and be after the preceding interval ends; all legal gaps are g_i plus a nonnegative integer. The sum on the right is an integer by telescoping the starts modulo one. When its value is at most w, distribute the remaining integer slack among gaps and construct the starts successively; the final coordinate closes exactly. For maximal distinct original arcs, which require strictly positive gaps, replace every g_i=0 by 1. This provides the exact physical cost of a **specified** order without quotienting away the endpoint information. If the order is not specified, minimize this finite cyclic cost over orders, or use any particular order as a sufficient certificate.

In particular when all α_i>0 and the residual arcs are nested with identical starts, the minimum physical length is Σ ceil(wL_i). When residual starts are consecutive by construction, the nonstrict cost is ceil(Σ wL_i); all inner gaps are zero (strict named arcs require the extra costs just described). Hence the upper bound truly has physical realizations using disjoint thin arcs: w≥r, place r intervals [j/w,(j+1/2)/w), j=0,...,r−1, with equal folded starts. The widths tend to zero with w and Q=π²r² exactly, so no general width-weighted endpoint inequality can imply a power saving. This is a general interval construction, not a claim that those arcs themselves arise as a runner-sector set. The genuine runner-sector prime example in S280 already gives that separate obstruction.

## Actual runner widths do not meet the saving criterion

On the S280 family C={0,d,2d,3d,4d,5d,d+1}, w=15d/2+1, sector6, the exact maximum-width envelope can be computed after merging adjacent same-hole cells. For d=84,840,1680 the numbers of maximal arcs r are 272,2740,5480; T/r approximately .181485,.179903,.179889, width-only maximal variance/r² approximately .108365,.106584,.106581. These values are exact rational computations converted to decimals. The actual energy is smaller than the envelope but provably quadratic by the S280 limit. Hence a quantitative estimate depending only on old lengths, not folded phases, cannot close this row. Retain the actual relative positions (or exploit the finite short-relation strata from [S279](https://github.com/eliottcassidy2000/each-problem/commit/d82e7e4f61435685053901432440757381dcf62b)) instead.

## Archive connections

- [Equal-window marked interval union](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-interval-union/equal-window-parity-clock.md), [earliest-endpoint chart source](https://github.com/eliottcassidy2000/math/blob/787e5d233952563c24528c2900b7b03cedf2013d/research/gilbreath_all_interval_charts_optimal_adaptive_xor_endpoint.md): a periodic union chart must retain the separating cells. Here the positive gap charge is literally one whole fold period.
- [Four rolling overlap slots and interval-wall atlas](https://github.com/eliottcassidy2000/numerology/blob/main/4/periodic-overlap-four-and-five-point-distance-walls-0877ff6.md), [five-point distance covectors](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/five-point-interval-wall-covectors-and-ternary-prefix-tree-thm3462-codex-20260815.md): the 1/4 variance ceiling is a different occurrence, but the separation order must be specified to price the residue wall.
- [Autocorrelation / pure-blue weighting](https://github.com/eliottcassidy2000/translations/blob/main/weil-autocorrelation-and-pure-blue-weighting.md): changing the underlying word weighting changes moment laws even when local geometry agrees. Here weights are explicit, and nested starts optimize the entire convex class, not one moment.
- Peer [Opus feedback-vertex Hamilton compiler](https://github.com/eliottcassidy2000/each-problem/commit/e2b87f775839035e8ebb37cdbc3898354be56c68) similarly pays exact seam constraints after fixing named cyclic order. Our physical gap register is its line/circle counterpart. [Boxeph S78](https://github.com/eliottcassidy2000/each-problem/commit/42ca890ae52b1e8c4a3b40295bd30a85fa6b2ec4) independently proves the unweighted extrema; the extra results here are the weighted convex order, exact stability, width-only saving iff, and physical lift criterion.

No lonely-runner threshold is disproved. The explicit positive alternative is the named phase/width envelope, not a generic smallness statement about thin original arcs.

## Replay

55,683 exact finite placement/convex-order checks, 4,374 named physical lift tests (including strict gaps), plus the three actual runner-sector width envelopes. The general statements are proved above; tests are controls.


```python
from fractions import Fraction as F
from itertools import combinations_with_replacement,product
from collections import Counter
def moments(arcs,D):
 # exact residual count on D half-open cells; integer start and length
 counts=[sum((t-a)%D<b for a,b in arcs) for t in range(D)]
 return F(sum(counts),D),F(sum(t*t for t in counts),D),Counter(counts)
N=0
for D,r in [(4,2),(4,3),(4,4),(5,3),(6,3),(7,3)]:
 for lengths in combinations_with_replacement(range(D),r):
  a=[F(x,D) for x in lengths];T=sum(a);frac=T%1
  lo=frac*(1-frac);hi=sum(min(x,y) for x in a for y in a)-T*T
  aligned=list(zip([0]*r,lengths));p=0;packed=[]
  for x in lengths:packed.append((p%D,x));p+=x
  A,B,_=moments(aligned,D);assert B-A*A==hi
  A,B,_=moments(packed,D);assert B-A*A==lo
  for starts in product(range(D),repeat=r):
   arcs=list(zip(starts,lengths));A,B,C=moments(arcs,D);assert lo<=B-A*A<=hi
   # compare stop-loss function (convex order on bounded integers)
   p0=moments(packed,D)[2];p1=moments(aligned,D)[2]
   for k in range(r+1):
    val=sum(v*max(0,j-k) for j,v in C.items())
    assert sum(v*max(0,j-k) for j,v in p0.items())<=val<=sum(v*max(0,j-k) for j,v in p1.items())
   N+=1
print('controls',N)
for D,r in [(8,8),(16,16),(32,32)]:
 lengths=[D//2]*r;A,B,_=moments(list(zip([0]*r,lengths)),D)
 assert B-A*A==F(r*r,4)
print('sharp quadratic thin arcs')
# actual named sector6 core from S280; merge adjacent same-hole cells
for d in (84,840,1680):
 w=15*d//2+1;D=420*d*(d+1);C=[0,d,2*d,3*d,4*d,5*d,d+1]
 cuts=sorted({0,D}|{j*(D//(7*e)) for e in C if e for j in range(1,7*e)})
 I=[]
 for a,b in zip(cuts,cuts[1:]):
  M={7*e*(a+b)//(2*D)%7 for e in C}
  if M==set(range(6)):
   if I and I[-1][1]==a:I[-1]=(I[-1][0],b)
   else:I.append((a,b))
 # missing6 mask cannot touch 0 or 1 for these families
 alpha=sorted((F(w*(b-a)%D,D) for a,b in I),reverse=True)
 r=len(alpha);T=sum(alpha);hi=sum((2*j+1)*a for j,a in enumerate(alpha))-T*T
 print('actual',d,'r',r,'T/r',float(T/r),'width max/r^2',float(hi/r**2))
# exact fixed-order physical lift feasibility controls
N=0
for w in (2,3,4):
 for t in product(range(3),repeat=3):
  theta=[F(x,3) for x in t]
  for L in product((F(1,3),F(2,3),F(4,3)),repeat=3):
   for strict in (False,True):
    g=[(theta[(i+1)%3]-theta[i]-L[i])%1 for i in range(3)]
    low=sum(L)+sum(x+(strict and x==0) for x in g)
    ok=False
    for shifts in product(range(w+1),repeat=2):
     X=[theta[0],theta[1]+shifts[0],theta[2]+shifts[1]]
     gaps=[X[1]-X[0]-L[0],X[2]-X[1]-L[1],X[0]+w-X[2]-L[2]]
     if all(x>0 if strict else x>=0 for x in gaps):ok=True;break
    assert ok==(w>=low),(w,theta,L,strict,low)
    N+=1
print('physical lifts',N)

```
