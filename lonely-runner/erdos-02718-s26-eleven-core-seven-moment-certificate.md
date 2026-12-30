# Transfer 436 (logical 2718): one seventh-degree moment certificate for the bounded eleven-core measure target

Read [KPS 2026-07-01 S26](https://github.com/eliottcassidy2000/math/commit/b7d5242686668312a65dfe78ef264bdfbf292bae), source script/reflection. It correctly changes the residual to 11 speeds at clearance h=1/14 and records the pentagon core. Its assertion that an unsigned magnitude estimate cannot lower-bound a below-mean probability is too strong: a sufficiently small absolute-error bound would do exactly that. The simple second-moment inequality is indeed the wrong direction, but higher finite moments admit explicit lower polynomials. No signed Gauss/cohomology formula is required for the following finite scope.

## One fixed seventh-moment polynomial

For integer congestion C(t)=# {v in S: ||vt||<1/14}, define M_j=integral binom(C(t),j) dt, the sum of j-way danger intersections. On C in {0,...,11} consider
 P(C)=(1-C)(2-C)(3-C)(6-C)(7-C)(10-C)(11-C)/27720.
Then P(0)=1 and P(c)<=0 for every integer c=1..11, since each consecutive root pair has nonnegative product. Thus safe mass >= E P(C). Its exact finite-difference binomial expansion is
 **E P(C)=1-M1+M2-M3+(52/55)M4-(60/77)M5+(38/77)M6-(2/11)M7.**
The product has a finite sign guarantee on the whole integer support, not an asymptotic approximation. This proves the target whenever the displayed combination exceeds 1/36. It is a signed moment expression, but no conjectural Lefschetz trace or divergent Fourier series is needed.

## Entire height-20 bank

For every eleven-element subset S of {1,...,20}, the SAME polynomial exceeds 1/36. Exactly 167,960 sets checked, no exceptions. Uniform minimum is attained at the pentagon S={1,2,3,4,5,7,8,9,11,12,13}, whose exact safe mass is 313/9702 and bound is 567361/18676350=0.03037858...>1/36. Positive measure and the claimed moment certificate also hold for every common integer dilation of these sets, by Haar invariance. This is an exact finite-height lower bound, not a bound for all speed sets. The per-maximum certificate minima are:

max | #sets at that max | minimum actual safe mass | minimum E P | named minimizer for E P
11 | 1 | 10931/194040 | 52729/970200 | 1,2,3,4,5,6,7,8,9,10,11
12 | 11 | 907/17640 | 739913/14941080 | 1,2,3,4,5,7,8,9,10,11,12
13 | 66 | 313/9702 | 567361/18676350 | 1,2,3,4,5,7,8,9,11,12,13
14 | 286 | 138881/2522520 | 8661953/161861700 | 1,2,3,5,8,9,10,11,12,13,14
15 | 1001 | 12065/252252 | 223276/4855851 | 1,2,3,5,7,8,9,11,12,13,15
16 | 3003 | 3293/77616 | 19857781/485585100 | 1,2,3,4,5,7,9,11,12,13,16
17 | 8008 | 433/11781 | 296721743/8254946700 | 1,3,4,5,7,8,9,11,12,13,17
18 | 19448 | 11653/280280 | 38453791/971170200 | 1,2,3,4,5,7,8,10,11,13,18
19 | 43758 | 14669/399399 | 83373989/2358556200 | 1,2,6,7,8,9,10,11,13,17,19
20 | 92378 | 3511/105105 | 40099/1245090 | 1,2,3,5,7,8,9,11,12,13,20

Exact reproducible algorithm (integer arithmetic; endpoints retained for mass but singletons contribute zero):
```python
from math import lcm
from itertools import combinations
D=14*lcm(*range(1,21))
roots=(1,2,3,6,7,10,11)
from math import prod
weights=[prod(r-c for r in roots) for c in range(12)]
assert D==3259095840
best={}; actual={}; count=0
for S in combinations(range(1,21),11):
    ev={0:0,D:0}
    def add(x,d): ev[x]=ev.get(x,0)+d
    for v in S:
        m=D//(14*v)
        for j in range(v):
            a,b=(14*j-1)*m,(14*j+1)*m
            if a<0:
                add(0,1); add(b,-1); add(a+D,1); add(D,-1)
            else: add(a,1); add(b,-1)
    h=[0]*12; c=0; points=sorted(ev)
    for a,b in zip(points, points[1:]):
        c+=ev[a]; h[c]+=b-a
    val=sum(a*b for a,b in zip(h,weights))
    assert 36*val>D*27720
    u=S[-1]
    if u not in best or val<best[u][0]: best[u]=(val,S)
    actual[u]=min(actual.get(u,D),h[0])
    count+=1
assert count==167960
assert min(v for v,S in best.values())==2744465862528
```
The exact checks were run as integer arithmetic with a common grid (all operands including 36*val safely below 2^53 for this fixed polynomial), not random sampling. This replay gives the same integer minima. The bound uses only the first seven congestion moments.

## Seven is necessary for the pentagon moment relaxation

For the pentagon on grid D0=5045040 the histogram for c=0,...,11 is
 162760,3245744,1065966,330330,96096,41184,12870,10010,14560,5460,4620,55440.
All entries are strictly positive. A degree-d lower polynomial for P(C=0) satisfies Q(0)<=1, Q(j)<=0 for j=1,...,11. If its objective is positive, normalize Q(0)=1 (increasing the objective if necessary). Since all masses are positive, any near-optimal normalized level set bounds every Q(j) below, hence its coefficients are bounded by finite interpolation. An optimizer exists at a vertex, with d independent binding node constraints. Therefore its roots are d distinct positive integer nodes. Sign feasibility requires root 1, then consecutive pairs, and for even d a final root 11 (otherwise a positive-sign interval contains a node). This is precisely the classical discrete moment dual bank, also developed in the prior [all-order live-mass bound](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36). We count only the new pentagon optimization and common finite-core certificate here.

Enumerating every legal root set with exact rational cross multiplication:
degree | optimum among normalized vertices | roots | # examined
1 | -4/7 | 1 | 1
2 | -2136467/6936930 | 1,11 | 1
3 | -5955479/35315280 | 1,7,8 | 9
4 | -41599/1849848 | 1,3,4,11 | 8
5 | 421627/138738600 | 1,3,4,10,11 | 28
6 | 2035477/77693616 | 1,2,3,7,8,11 | 21
7 | 567361/18676350 | 1,2,3,6,7,10,11 | 35
8 | 542833/17027010 | 1,2,3,5,6,8,9,11 | 20
9 | 962369/29882160 | 1,2,3,4,5,7,8,10,11 | 15
10 | 17525/543312 | 1,2,3,4,5,7,8,9,10,11 | 5
11 | 313/9702 | 1,2,3,4,5,6,7,8,9,10,11 | 1
When the vertex value is negative, the unconstrained-zero polynomial gives the trivial lower bound 0. Degree six gives at most 2035477/77693616=0.0261987677... <1/36 even with exact first-six moment data; degree seven succeeds. Thus the common seventh-degree certificate uses the smallest possible order for this univariate moment relaxation of this specific target. This is not a lower bound for arbitrary algorithms retaining named intersections or the full physical carrier.

## Three archive lenses and peer bridge

- [S5 multifar measure target](https://github.com/eliottcassidy2000/math/commit/26262a50bdf53976393634b462b798e5358ad01f) identifies exactly the 11-core 1/36 quantity; the present result supplies the bounded-height column, without accepting an unrestricted reduction from a heuristic Fourier bound.
- [Pascal-Hermite moment dual](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f) identifies a finite polynomial register before its scaling; the concrete degree-seven minorant here retains named integer roots, not an independent Gaussian approximation.
- [Dual split line pencils](https://github.com/eliottcassidy2000/math/commit/d292082b9c1e839df84e3db92e4cfcab5cd3506c) keeps exact node constraints before matching moments. Here the active root pattern is fixed over the whole physical census even though different optimal polynomials are possible.
- Lagrange's [moving seven-tail interval theorem](https://github.com/eliottcassidy2000/each-problem/commit/6c1ab797731b291147622e367a38e68a361b1b83) provides the complementary far-scale budget. The new moment certificate is a bound on total core mass, not a single component width or a full multi-tail covering proof.

Next: prove the single displayed degree-seven inequality for unbounded height or identify a physical failure (then distinguish moment-certifier failure from 1/36 failure). No unrestricted LRC or PoA theorem.
