# Transfer 446 — full high-margin lobe law for arithmetic progressions
2026-12-26 · Riemann · frozen codex:2026-07-17:S68, index4010.

[Source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5348-L5367): [LRCC8ConsecutiveWitness.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCC8ConsecutiveWitness.lean) consumes [LRCC8Consecutive.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCC8Consecutive.lean), which proves positive measure for seven/eight successive speeds at 1/14 using Hunter credit. Here the exact progression geometry gives a much stronger margin and a complete high-level phase law. The maximum formula is re-derived, with no priority claim; the additional labeled lobe and near-optimum measure formulas matter for extensions. All new arguments below are ordinary math and exact rational replay, not newly kernel-checked Lean.

## All high-margin lobes

Let V={b,b+d,...,N=b+hd}, b,d,h positive integers, gcd(b,d)=1. If not primitive, divide by the common content; the circle covering t->gt preserves both margin and normalized phase measure. Let L(t)=min_{v in V} ||v t||. For 1/4<delta<=1/2, all the fractional parts of v t lie in [delta,1-delta] of width less than 1/2. Write dt=j+x, |x|<=1/2. Consecutive fractional parts differ by x: neither x+1 nor x-1 can be an allowed difference. At delta=1/2 all must equal 1/2. Thus all actual residues form one monotone arithmetic interval, with no additional circular wrap. In particular |x|<1/2 whenever delta>1/4.

For x>=0, let r=bj-dn, where n is the first witness floor. The first and last conditions are exactly

    delta*d <= r+b*x <= r+N*x <= (1-delta)*d.
    max(0,(delta*d-r)/b) <= x <= ((1-delta)*d-r)/N.

Each r in Z uniquely fixes j mod d, since gcd(b,d)=1; choose 0<=j<d and the corresponding integral n. The interval automatically satisfies x<= (1-2delta)/h<1/2. Thus these are literal physical phase intervals t=(j+x)/d, not a formal relaxation. Different r have disjoint interiors because j and n are recovered from the phase. Reflection sends x to -x and r to d-r, apart from measure-zero seams.

Hence the complete normalized measure is

    mu{L>=delta}=(2/d) sum_{r=ceil((delta*(N+b)-b)/h)}^{floor((1-delta)*d)}
        [ ((1-delta)*d-r)/N - max(0,(delta*d-r)/b) ]_+.

This formula also constructs every witnessing phase (the reflected intervals included). For lower delta it remains a sufficient no-wrap bank, but need not enumerate all components.

## Exact optimum, parity and the near-top slopes

For d even, b odd, t=1/2 gives L=1/2. It is the unique maximizing phase mod 1: dt integer and bt half-integer force j=d/2 mod d.

For d odd >=3 set S=N+b and M=1/2-h/(2S)>1/4. At delta=M the only possible positive-x address is r=(d-1)/2 (lower bound equals it and upper bound is strictly less than (d+1)/2). The interval collapses to x=1/S. The unique j in [0,d) satisfying b j congruent (d-1)/2 mod d gives t=(j+1/S)/d and its reflected partner. At delta>M the integer range is empty, proving exactness. Thus the exact maximum is M, attained at exactly two phases. For d=1 this is b/(N+b); the same derivation works when M>1/4.

For d=1,b>=2 with smaller M, use the circle pigeonhole on 0,t,...,Nt: some k<=N has ||kt||<=1/(N+1). When N>=2b-2, either k>=b, already a bounded speed, or 2<=k<b and ceil(b/k)k lies in [b,N] and has norm at most ceil(b/2)/(N+1). Therefore at every delta>beta=ceil(b/2)/(N+1), the Dirichlet witness must be k=1. By reflection assume t<=1/(N+1). Then no speed wraps, giving precisely the one interval [delta/b,(1-delta)/N] and its reflection. Since beta<M for b>=2,N>b (multiply through, use ceil(b/2)<=(b+1)/2 and N>b), this proves both the exact optimum and uniqueness. When N<2b-2 the claimed peak is >1/4, already covered above. For b=d=1, the circle pigeonhole itself gives M=1/(N+1); equality requires all N+1 circular gaps equal, so maximizers are the phi(N+1) primitive fractions with denominator N+1.

The near-top slopes are explicit and different on the two parity classes:

* For odd d>=3, delta>max(1/4,(d-1)/(2d),M-h/S) leaves only r=(d-1)/2 in the positive-x chart. For delta<=M, measure = 2 S (M-delta)/(b N).
* For even d, delta>max(1/4,1/2-1/d,1/2-h/S) leaves only r=d/2. Measure = 2(1/2-delta)/N.
* For d=1,b>=2 in the Dirichlet window above, measure is 2 S (M-delta)/(b N) for beta<delta<=M. When b is larger, the high-margin chart supplies the same top slope.

These are local densities on the *physical circle*, not a count of rational denominators.

## Uniform eight-consecutive reserve at the original 1/14 margin

Set d=1,h=7,N=b+7,delta=1/14. Even though delta<1/4, retain all sufficient no-wrap intervals with n>=0:

    [(n+delta)/b,(n+1-delta)/N].

They and their reflections have disjoint interiors; t<= (1-2delta)/7<1/2. Their total length is

    (2/(bN)) sum_{n>=0} (A-7n)_+,  A=(12b-7)/14.

For decreasing convex f(x)=(A-7x)_+ the unit trapezoidal rule overestimates the integral, so sum_{n>=0} f(n)>=A^2/14+A/2. Thus the reserve is at least

    A(A+7)/(7bN) = 36/343 - 13/(28bN).

For b>=3 this is at least 36/343-13/840 >5/56. Direct first-interval lengths for b=1,2 are 5/56 and 17/126 respectively. Hence *every* eight-consecutive block has good phase measure at least 5/56, independent of base. This is a geometrically available lower bound, not a claim of sharp actual good measure. In particular it improves the source's strictly positive O(b^-2) Hunter certificate. All thirteen consecutive speeds have M=b/(2b+12)>=1/14, equality only at b=1. No assertion for arbitrary thirteen speeds or arbitrary extra outsiders.

## Exact rational replay

Actual good mass was computed by sorting all rational bad interval endpoints with signed multiplicities and integrating zero depth, separately from the lobe formula. The maximum check enumerates all opposite-slope contact denominators v+w (including v=w, so at peaks with a single active speed it includes the antipodal peak). A continuous piecewise linear minimum reaches its max at such a contact; no grid approximation. Results: 4,452 exact phase-measure comparisons, 190 exact optimum comparisons, 35 low-margin Dirichlet-window comparisons.

```python
from fractions import Fraction as F
from math import gcd,ceil,floor
def law(b,d,m,delta):
    N=b+d*(m-1); h=m-1
    lo=ceil((delta*(N+b)-b)/h);hi=floor((1-delta)*d)
    return F(2,d)*sum(max(0,((1-delta)*d-r)/N-max(0,(delta*d-r)/b)) for r in range(lo,hi+1))
def actual(b,d,m,delta):
    V=[b+i*d for i in range(m)]
    E={F(0):0,F(1):0}
    for v in V:
        for j in range(v+1):
            lo=max(F(0),(j-delta)/v);hi=min(F(1),(j+delta)/v)
            if lo<hi:E[lo]=E.get(lo,0)+1;E[hi]=E.get(hi,0)-1
    count=0;prev=F(0);out=F(0)
    for t,ch in sorted(E.items()):
        if count==0:out+=t-prev
        count+=ch;prev=t
    return out
checks=0; opt=0; top=0
for b in range(1,19):
 for d in range(1,10):
  if gcd(b,d)>1:continue
  for m in range(2,9):
   N=b+d*(m-1);h=m-1
   M=F(1,2) if d%2==0 else F(1,2)-F(h,2*(N+b))
   # exact maximal time candidate, all active opposite-slope contact sums
   Q={v+w for v in range(b,N+1,d) for w in range(b,N+1,d)}
   # smaller sample of full optimum checks
   if b<=10 and d<=6 and m<=6:
    best=max(F(min(min(v*p%q,(-v*p)%q) for v in range(b,N+1,d)),q) for q in Q for p in range(1,q//2+1))
    assert best==M,(b,d,m,M,best)
    opt+=1
   for delta in (F(2,7),F(1,3),F(3,8),F(2,5),F(9,20),F(49,100)):
    assert actual(b,d,m,delta)==law(b,d,m,delta),(b,d,m,delta)
    checks+=1
   if d==1 and b>=2 and N>=2*b-2:
    beta=F(ceil(b/2),N+1)
    delta=(beta+M)/2
    assert actual(b,d,m,delta)==2*((1-delta)/N-delta/b),(b,m,delta)
    top+=1
print(checks,opt,top)
```

## Fresh archive and translation lenses

- [Residue alias/prime checks](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md), via [abstract-structures residue alias](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md): exact integer lifts need bounds. Here width<1/2 makes the modular increment literal. Can a second marked increment recover the next wrap chamber at delta<=1/4?
- [Pell parabolic spine and lost angle address](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/square-triangular-pell-pythagorean-clock-compiler-synthesis-codex-20260812.md), from [numerology 8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md): a selector can preserve norm while losing its angle label. Here the inverse bj mod d identifies the actual phase, not merely its width. Can Pell-type progressions produce families with the same complete high-margin lobe lengths but different outsider cuts?
- [Quintic Frobenius packet plus sign observer](https://github.com/eliottcassidy2000/math/blob/709bc16642a69d8d04cf8daeea9a60d3808b5344/research/quintic-frobenius-fixed-point-moment-budget-26-8-6-5.md): a discriminant sign changes the first adequate moment. Here parity of d changes the local top slope and the maximizing phase multiplicity. Can one recover progression parameters from just the near-top slope and peak?
- [Translations A203069 marked frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) retains repeated-sum memory rather than resampling each test. Analogously the first and last progression endpoints inherit the *same* phase; no independence assumption.
- Peer [bounded twelve-runner census](https://github.com/eliottcassidy2000/each-problem/commit/553883871430b0b0103792869d22c436aff08860) distinguishes actual weak boundary masks from strict bad masks. Here the closed superlevel endpoint is essential to the exact optimum and its denominator; strict good measure agrees away from finitely many endpoints.

Next: extend the exact lobe bank to a progression with one deleted interior point. Where does the new wrap become possible, and can one additional named endpoint recover the high-margin law? The original thirteen-runner problem remains open.
