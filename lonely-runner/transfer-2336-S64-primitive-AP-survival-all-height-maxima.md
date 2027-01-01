# Transfer 2336 — exact survival gates on all primitive true-wide arithmetic-progression blocks

## Source and theorem

Read actual historical commit [S64 integrate HYP-2701](https://github.com/eliottcassidy2000/math/commit/e0a422c40786cbef6d81af264e80667c88f332b3) and its pinned [HYP-2701 survival gate](https://github.com/eliottcassidy2000/math/blob/e0a422c40786cbef6d81af264e80667c88f332b3/05-knowledge/hypotheses/HYP-2701-lrc14-truewide-survival-middle-mass-gate.md), [related sparse-tail HYP-2702](https://github.com/eliottcassidy2000/math/blob/e0a422c40786cbef6d81af264e80667c88f332b3/05-knowledge/hypotheses/HYP-2702-lrc14-sparse-tail-deficit-automaton.md), and subsequent exact [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_truewide_survival_middle_mass_codex_s64.py) / [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_truewide_survival_middle_mass_codex_s64.out). The old survival currency is 1−U4=p1+p2+p3+p4−4p6. The valid optimized quartic U*=p0+p3/10+p6 from [S59](https://github.com/eliottcassidy2000/each-problem/commit/ccb3fb3b5e9d94fe227bfbd41a539ba492f8a150) gives the entirely nonnegative survival read
```
1−U*=p1+p2+(9/10)p3+p4+p5.
```
The raw middle-tail debit disappears, without any invalid claim that U* is universally optimal.

**Theorem (restricted physical stratum).** For every primitive anchored row
```
E={0} ∪ {M,M+d,...,M+(m−1)d},   M,d≥1, gcd(M,d)=1,
m∈{7,8,9,10,11},  M+(m−2)d>14,
```
the optimized quartic satisfies U*(E)<(m−5)/7. The raw U4 satisfies the same strict floor bound except for exactly three rows at m=7, specified below. All ten constrained global maxima of U4/U* by m, including their unique (M,d) addresses, are computed exactly. This closes the all-height primitive true-wide **single arithmetic-progression block** survival gate, extending the d=1 actual coverage result of [transfer2333](https://github.com/eliottcassidy2000/each-problem/commit/f463059f20c1a2bcd1130b088dd21a472b82b211). Arbitrary non-AP shapes and multiple carriers remain open. Primitivity is material; scaling a nonprimitive AP may change the true-wide constraint without changing its measured law.

## 1. Two independent quadrature directions on the physical torus line

Let f(x,y)=q(M_m(x,y)) on the two-torus, where M_m is the number of missing inner sectors among y+i x mod1 for i=0,...,m−1. Use either q=(1,0,0,0,0,1,5) (raw, scale1), or q=(10,0,0,1,0,0,10)/10 (star, scale10). Put H=∫∫ f, J_x=∫ TV_x(f(·,y))dy, J_y=∫ TV_y(f(x,·))dx (both include circular seam). Conditional on y={Mt}=y, the original x={dt} points are
```
x={(dj+dy)/M}, j=0,...,M−1.
```
Coprimality permutes the M residues, so these are precisely a shifted uniform M-grid. Conversely conditional on x={dt}, y is a shifted uniform d-grid. For any periodic step h on a circle, grid average minus true mean has absolute value at most TV(h)/(2n) for a shifted n-grid: write h as its constant plus sum of signed jumps times steps. Each step discrepancy lies in an interval of length 1/n independent of its location, and the signed jumps sum to zero. Subtract the common midpoint and bound absolute values. Exceptional phase-wall coincidences have zero parameter measure. Consequently the physical line integral U=∫ f(dt,Mt)dt obeys
```
|U−H| ≤ min(J_x/(2M), J_y/(2d)).
```
No probabilistic independence of the actual two phases is assumed. Both directions are legitimate precisely because the row is primitive.

The exact weighted variation has a reflection shortcut. Along a wall y+i x=j/7 mod1 let Δ_i,j(x) be the signed jump as y increases, at a generic x. Let A_i=Σ_j∫|Δ_i,j|dx. Then J_y=Σ_i A_i, J_x=Σ_i i A_i (counting every crossing including wraps of the circle). The map (x,y)→(−x,y+(m−1)x) permutes the block coordinates, taking slope i to m−1−i and preserving the transverse signed jump. Therefore A_i=A_(m−1−i), and exactly
```
J_x=(m−1)J_y/2.
```

For the integer weights Q, divide all counts by scale. The common rational x walls are x=j/(7d') for 1≤d'≤m−1. Endpoint order is constant on each open slab. At a rational midpoint sort y walls, mark the missed-count value before/after every distinct cut, sum weighted jump magnitude (including circular seam). This produces J_y; a direct independent x-wall sweep confirms J_x. Conditional y-integral is affine on each slab, so its midpoint integral is exact (unlike multiple carrier products).

## 2. All-height floor bound

For each m all Haar H values are below floor F=(m−5)/7. Thus any M or d reaching the strict cutoff floor(J_x/[2(F−H)])+1 or floor(J_y/[2(F−H)])+1 respectively forces U<F. This leaves finite **rectangles in two integer parameters**, not a bound on their span.

|m|raw H|raw Jx|raw Jy|raw M,d cut|star H|star Jx|star Jy|star M,d cut|
|---:|---|---|---|---|---|---|---|---|
|7|26/105|170/7|170/21|319,107|31/147|576/25|192/25|154,52|
|8|3631/10290|3662/105|7324/735|231,66|5503/17150|2519/75|5038/525|156,45|
|9|2333/5145|29744/735|7436/735|172,43|6247/14700|143422/3675|71711/7350|134,34|
|10|10937/20580|21641/490|21641/2205|121,27|3471/6860|104473/2450|104473/11025|103,23|
|11|25057/41160|37277/882|37277/4410|86,18|361591/617400|3987/98|3987/490|75,15|

Exact independent finite rectangle enumeration, with gcd=1 and the actual second-largest condition:

|m|raw candidates|raw failures|star candidates|star failures|
|---:|---:|---:|---:|---:|
|7|20538|3|4799|0|
|8|9185|0|4206|0|
|9|4393|0|2727|0|
|10|1921|0|1373|0|
|11|918|0|653|0|

No equalities for either read anywhere. The only raw exceptions are
```
m=7, (M,d)=(1,3): U4=282319/968240;
m=7, (M,d)=(1,4): U4=238778/812175;
m=7, (M,d)=(2,3): U4=107271/366520.
```
Their respective U* values are73133/302575,665079/2707250,11279/45815, all less than2/7. Every witness was checked by literal direct integer sector-wall integration, independently of the faster Bernoulli evaluator described next. This proves the theorem at the floor, and hence at the source cap, for all primitive AP rows in this true-wide regime.

## 3. Exact endpoint compiler and a product-scale tail bound

For completeness, the exact finite scan need not visit the physical M+i d walls, which grow with height. At a fixed slow x slab [a,b] a vertical step with signed jumps Δ_{i,j} at y=j/7−ix mod1 has the grid discrepancy
```
(1/d) Σ_(i,j) Δ_(i,j) B1({d j/7−(M+i d)x}),
B1(z)=z−1/2.
```
This follows from the shifted-grid count of a step as in part1 (the common constant cancels); the endpoint conventions at coincident cuts affect only null sets. Equivalently use the Bernoulli multiplication formula for the uniform grid. Integrate in x with B2(z)=z²−z+1/6, whose derivative away from integers is 2B1 and whose periodic extension is continuous. Summing over the slow slabs,
```
U−H = − Σ_(i,j,slabs[a,b]) Δ_(i,j)
   [B2({d j/7−(M+i d)x})]_a^b / [2d(M+i d)].
```
The sign convention here uses the positive y jump and the indicated orientation of B1. If integer weights Q are used divide by scale. Group at each circular x vertex v: w_(i,j,v)=Δ_prev−Δ_next, and Σ_v w_(i,j,v)=0 separately for each wall address. Then one can subtract the midpoint of B2's range (1/24); |B2−1/24|≤1/8. With C=Σ_{i,j,v}|w| for integer weights,
```
|U−H| ≤ Σ_{i,j,v}|w|/[16 scale d(M+i d)]
      ≤ C/(16 scale d M).
```
This second bound comes from the *marked* endpoint jump changes, not a smoothness assumption or a covariance-decay claim. It complements the two directional bounds and makes exact global extremum certification much cheaper.

Integer implementation: choose D=7 lcm(1,...,m−1). A vertex v=a/D has residue r=(d j D/7−(M+i d)a) mod D. B2's common constant cancels and its remaining numerator is r²−Dr. Compute S_i=Σ_{j,v} w_(i,j,v)(r²−Dr) by integer sums, then obtain the exact rational result
```
U = H − [1/(2 scale d D²)] Σ_i S_i/(M+i d).
```
This is the actual line integral, not a quadrature approximation.

## 4. Exact all-height extrema

Given a known candidate V>H, apply all three sufficient tails to V−H instead of F−H. If any of M,d,Md reaches its cut floor(bound coefficient/(V−H))+1, then U<V. Check the rest exactly. Here C counts integer-weight endpoint changes (star scale10). The table includes all exact globally maximizing values, their unique primitive (M,d), the three cutoff addresses, and the count of checked eligible rows inside all three bounds. Counts across different observables need not be disjoint.

|m|raw exact max|(M,d)|raw M,d,Md cut|checked|star exact max|(M,d)|star M,d,Md cut|checked|
|---:|---|---|---|---:|---|---|---|---:|
|7|238778/812175|1,4|262,88,1014|2524|11279/45815|2,3|327,109,1316|3424|
|8|2089918/5360355|3,2|472,135,2270|5967|203617/589050|3,2|678,194,3392|9602|
|9|60693/119119|1,2|361,91,1882|4393|393157/850850|1,2|526,132,2846|7244|
|10|722471/1261260|7,1|534,119,2949|7272|19427689/37035180|12,1|1147,255,6566|19121|
|11|659093/1009008|6,1|476,96,2993|6762|68674741/113163050|1,2|960,192,6279|16699|

C raw values by m:752,1344,1688,1952,2128; integer-scaled star:7432,13456,16896,19536,21296. All maxima are unique, none added beyond the original floor-rectangle candidates. The tail compiler handles arbitrary positive M,d, not merely a finite span box. Exact direct literal integrated checks of every maximizing row and the three exceptions match the endpoint formula. The independent implementation constructs the wall-jump table differently and verifies the global recuts. Total83,008 objective comparisons in the two maximizer-recut families (26,918 raw and56,090 star), separate from the floor-rectangle audit.

## 5. Reproducible endpoint construction

This concise Python pseudocode is a literal evaluator using rational walls; the faster version stores integer residues as above. No source midpoint product is used on multiple carrier factors.

```python
from fractions import Fraction as F
from math import gcd
def walls(m):
    return sorted({F(0),F(1)}|{F(j,7*d) for d in range(1,m)
                                        for j in range(7*d+1)})
def weight(m,x,y,Q):
    h={int(7*((y+i*x)%1)) for i in range(m)}-{0}
    return Q[6-len(h)]
def setup(m,Q):
    w=walls(m); jumps=[]; H=F(0); Jy=F(0); Jx=F(0)
    for a,b in zip(w,w[1:]):
        x=(a+b)/2
        y=sorted((((F(j,7)-i*x)%1),i,j) for i in range(m) for j in range(7))
        p=[weight(m,x,(z[0]+(y[v+1][0] if v+1<len(y) else y[0][0]+1))/2,Q)
           for v,z in enumerate(y)]
        H+=(b-a)*sum(p[v]*((y[v+1][0] if v+1<len(y) else y[0][0]+1)-z[0])
                     for v,z in enumerate(y))
        d={(i,j):p[v]-p[v-1] for v,(_,i,j) in enumerate(y)}
        Jy+=(b-a)*sum(abs(z) for z in d.values())
        Jx+=(b-a)*sum(i*abs(z) for (i,j),z in d.items())
        jumps.append(d)
    verts=[{key:jumps[v-1][key]-jumps[v][key] for key in jumps[v]}
           for v in range(len(jumps))]
    C=sum(abs(z) for d in verts for z in d.values())
    return H,Jx,Jy,C,list(zip(w,verts))
def B2(t):
    t%=1
    return t*t-t+F(1,6)
def evaluate(M,d,prep):
    H,_,_,_,verts=prep
    return H-sum(F(z)*B2(F(d*j,7)-(M+i*d)*v)/F(2*d*(M+i*d))
                      for v,A in verts for (i,j),z in A.items())
# Use Q=(1,0,0,0,0,1,5) or (1,0,0,F(1,10),0,0,1).
# Check gcd(M,d)=1 and M+(m-2)*d>14.
```
All variables in setup except i,j are exact rationals. The floor cut uses scale-free C from this q; equivalently multiply q by10 and divide result by10 as in our integer implementation.

## 6. Cross-topic lenses

[Exact coprime L7 residue-grid formula](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/hypotheses/HYP-2739-lrc14-l7-sharp-residue-closed-form.md) is another physical torus-line count whose gcd guard matters; the present weighted moving-wall formula is different. The [decimal clock proof portfolio](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/decimal_clock_proof_portfolio_20261209.md) retains circular interval runs and summation-by-parts variation instead of counting individual teeth. The [four-zero Pythagorean grid reflection](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/gilbreath_four_zero_grid_simplex_defect_and_finite_state_obstruction_20261213.md) illustrates a reflection pairing marked axes without erasing the physical weights; here the block-reversal map proves the exact Jx/Jy ratio.

The arbitrary true-wide inequality remains open. The new exact floor theorem is a genuinely unbounded stratum only because every remaining AP parameter lies within rigorous directional/product tail bounds. It does not establish that a non-AP row can be compressed to an AP.
