# Transfer 341 / 5047 — codex 2026-07-16 S25: sharp backward erosion, ratio-two lacunary split

Archive [S25](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6830) repairs the ratio-3 chain-dense dichotomy and composes it with the primitive/dissociated B5 endgame. [THM-937](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-937-chain-split-dichotomy-deathstar-S33.md) prices entry at 21(k+1)/(2(13−k)); [source Lean engine](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/04-computation/lean/TournamentH7/TournamentH7/LRCChainPeel.lean) deliberately uses fixed half-cell windows. A later [lacunary module](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/04-computation/lean/TournamentH7/TournamentH7/LRCLacunaryNest.lean) records the ratio-7/3 branch; [THM-1159](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-1159-proportional-four-comb-3456-ray-closure.md) already uses erosion for a particular shape. Here we derive sharp per-window backward demand instead of one uniform template width, a ratio-2 all-n consequence, and a sharper exact divisibility-chain gap. These are direct mathematical deductions, not a claim of literature priority or new Lean verification.

## 1. Exact one-runner erosion tariff

Let 0<rho<1/2 and positive speed w. Write b=2rho and a=1−2rho. Its closed safe intervals have length a/w separated by open gaps b/w. For a demanded contiguous good subinterval of length x>=0:
- if x>a/w, no such subinterval exists;
- if 0<=x<=a/w, every closed input interval of length L contains a good subinterval of length x **iff**
      L >= b/w+2x.                                             (1)

Proof: eligible starts are the periodic closed intervals [ (j+rho)/w, (j+1−rho)/w−x ], whose gaps have length b/w+x, even when these intervals are singletons. In an input interval [l,l+L], available start interval is [l,l+L−x]. Every such interval meets the eligible starts exactly when its length is at least the largest gap. Any shorter interval can be placed strictly inside one open gap. This establishes sharpness, including x=0 and equality.

## 2. Backward demand for chains

For a sorted list w_1,...,w_r set
    T_(r+1)=0; T_i=b/w_i + 2T_(i+1), provided T_(i+1)<=a/w_i.
If that condition fails, the specified single-runner nested-window certificate is uninhabitable. Otherwise any input interval of length at least T_1 yields a point good for all runners: select a good subinterval of length T_2 using (1), then apply recursively. The explicit demand is
    T_i=b sum_(j=i)^r 2^(j−i)/w_j.                              (2)
Every step is optimal for the chosen phase-independent contiguous-window interface. We do not claim that arbitrary simultaneous survivor geometry has this exact threshold.

For rho=1/n and n−1 sorted runners, consecutive ratios >=2 imply
    T_(i+1) <= (2/n)(r−i)/(2w_i) <= (n−2)/(n w_i)=a/w_i.
Thus the ratio-two lacunary family is lonely **for every n>=3**, unconditionally and with no finite speed cutoff. Select any initial interval of length T_1; the recursion yields an actual point. For a finite shorter tail r and ratio R>0, the uniform sufficient condition is
    b/R * sum_(h=0)^(r−2)(2/R)^h <= a,
with demand T_1<=b/w_1 * sum_(h=0)^(r−1)(2/R)^h.
This includes sub-two ratios for short tails; r=1 has no ratio condition. The proof only uses a fixed fraction of the whole circle if the initial demand happens to be small.

## 3. Sharper cited-prefix dichotomy

For n=14, cite k<=12 smallest positive speeds at radius 1/(k+1), with maximum B=w_k. Via Lipschitz margin they retain all points of a closed interval of length
    L=(13−k)/(7(k+1) B).
Tail length r=13−k. If all consecutive tail ratios >=2, T_1<=r/(7 w_(k+1)), so the entry condition reduces to
    w_(k+1)/w_k >= k+1.                                       (3)
This is more permissive than THM-937's ratio 3 and entry constant 21(k+1)/(2(13−k)). For k=12 the fee is 13 rather than 136.5; equality is allowed because the survivor sets are closed. This is conditional only on the same sanctioned lower-order LRC citation for the base; the ratio-two all-n branch of §2 has no citation requirement.

Hence searching k gives the stronger residual form: either a split satisfying (2) and the transported length (or just the sufficient criterion (3)) closes, or there is a last pair index j with ratio <2 (use zero-based indices), every ratio above j >=2, and every split k>=j+1 fails entry w_k < (k+1)w_(k−1). In this last display w indices are zero-based; split k means k cited runners. All ratio-two tails with exact entry pass, and the full backward demand can eliminate more. This is a replacement sufficient dichotomy, not a new B5 supplier. For the 13-speed example {1,...,10,110,220,440}, k=10 gives entry equality; exact rational witness 137/1540. All twelve prefix lengths were checked with their own consecutive cited base and doubled tail at equality.

## 4. Divisibility chains: exact maximum gap, not just a nested-window bound

Let positive integer speeds v_1|v_2|...|v_r, rho=1/n with n>=3. If n does not divide v_r/v_1 then no intermediate quotient v_j/v_i is divisible by n. Each endpoint of an earlier danger tooth is (h±1/n)/v_i. Multiplying by a later v_j gives an integer plus or minus (v_j/v_i)/n, at circular distance at least 1/n. Therefore no later open tooth contains an earlier endpoint. The family of teeth is laminar: any two are disjoint or the shorter later one is contained in the earlier one. In particular maximal bad components are literally original teeth, and their maximum gap is exactly
    D=2/(n v_1),                                              (4)
because the slowest teeth have this length and their endpoints survive all speeds. Conversely if n divides v_r/v_1, both endpoints of a slowest tooth lie in the final open danger comb, so that component strictly expands (or the entire circle may be covered). Thus (4) is **equivalent** to n not dividing the total quotient, within a divisibility chain. For arbitrary rational rho, the same sufficiency holds if ||rho*(v_j/v_i)||>=rho at every pair of scales; nonzero residue alone no longer suffices.

At n=14 the entire dyadic family has maximum gap 1/(7 v_1) at every depth, not r/(7v_1). This is stronger than the single-step recursion because the actual combs align. A cited-prefix composition with such a tail needs only
    w_(k+1)/w_k >= (k+1)/(13−k).
The family {1,...,10,37,74,148} is certified at k=10, with maximum tail gap 1/259 inside L=3/770; exact common witness 137/1540. The tail is not waiting on ratio-3 or even (3)'s entry. This laminar criterion does not extend to arbitrary nondividing ratios.

## 5. Arbitrary block erosion and optimal bounded segmentation

For any finite periodic closed survivor with components [l_i,r_i], keep only components of length >=x. If none exist, erosion demand is infinity. Otherwise let G_x be the maximum circular gap from the end of one retained component to the start of the next retained component (discarded small components count inside that gap). The exact input length to contain an x-subinterval is
    E(x) = G_x+2x.
Indeed the eligible start components are [l_i,r_i−x], with maximum gap G_x+x. Use x=0 to retain point witnesses, including singleton components. This does not depend on a half-open measure-only chart. E is monotone as x increases.

Given a bounded maximum block size h, construct each contiguous block's exact survivor with the zero-cell chart of transfer 338, reduce by gcd, and compute E. The optimal phase-independent demand among such nested segmentations obeys the backward DP
    T_i=min_(i<j<=min(r+1,i+h)) E_(speeds i..j−1)(T_j), T_(r+1)=0.
Monotonicity of every E proves the principle of optimality: the smallest downstream demand never worsens an earlier block. This is exact within the specified compositional interface, not an exact solution for general common-survivor geometry. The cost is governed by the actual block circle charts; no dependence on enumerating the whole speed family's lcm grid.

For a doubling pair (w,2w), at rho=1/14, two safe arcs each of length 11/(28w), and maximum gap 1/(7w), give E(x)=1/(7w)+2x for x<=11/(28w). In the 13-site doubling example starting at w=1, single-node demand 13/7 drops to 127/448 using only adjacent pairs and one singleton, by the displayed DP. The unrestricted laminar block gives the still sharper 1/7. Compare earlier THM-941's union fee; actual block erosion rather than measure alone governs this nested-window use.

Exact checks: 1200 random phase windows for singleton chains, all 12 cited-prefix equality examples, 3120 small two-speed erosion phase comparisons, exact dyadic full-block gap through depth 11 in the embedded script (separately through 14), and the actual laminar-tail witness. General-ratio and laminar arguments above are symbolic proofs; these controls are supplemental. No unrestricted LRC(14) or Lean proof of the new modules is claimed.

## 6. Cross-archive intake

- [Backward wall quotas for Gilbreath](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/heraclitus-gilbreath-backward-wall-quotas-optimal-sparse-reads.md) turns a forward interval envelope into an exact backward demand. This motivates propagating the needed runner width, not imposing the same half-cell output. Its envelope does not identify actual prime differences.
- [Laminar dyadic driver reports](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/hardy-gilbreath-laminar-driver-count-and-report-faults.md) preserves restrictive ancestor reports without double-paying children. Here actual containment of open teeth means only the maximal interval matters for gap; the parity report theorem is distinct.
- [Five-odd backward cooling lift](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/kaczynski-collatz-five-odd-backward-lift-cooling-budget.md) prices usable backward depth, not just one drift ratio. The common move is to propagate the exact terminal requirement through each marked rung, without claiming a Collatz equivalence.
- [Abstract structures: symbolic wheel inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/marked-ray-escape/gilbreath-symbolic-wheel-inverse-disjoint-spans.md) merges complete functions rather than individual extrema; our monotone erosion maps are composed before choosing a split. [Translations: proper coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) similarly separates coverage and observer cost; no GRH inference. [Numerology 2](https://github.com/eliottcassidy2000/numerology/tree/main/2) compares the two surviving window fragments with the exponent in [Egyptian fraction identity](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/lrc-egyptian-q-bridge-s397.md); the shared number alone proves nothing.
- Peer's [bounded adaptive inverse dial](https://github.com/eliottcassidy2000/math/commit/6b6ae108738086be8e4d43923a7a5728bc42585d) reserves terminal padding and separates worst-case coverage from actual descent. The inverse window demand likewise prices worst phase, not typical density. The new question is whether nondividing near-dyadic tails admit a uniform erosion improvement using arithmetic endpoint separation rather than the factor-two worst-case recurrence.

### Replay
```python
from fractions import Fraction as F
from itertools import product
from random import Random
rho=F(1,14);b=2*rho;a=1-b
def singleton(w,x):
    return None if x>a/w else b/w+2*x
def scalar_demand(V):
    D=F(0)
    for w in V[::-1]:
        D=singleton(w,D)
        if D is None:return None
    return D
def goodpiece(w,l,L,x):
    # choose earliest piece of length x in [l,l+L] after eroding the safe comb
    h=l*w;k=h.numerator//h.denominator
    for j in range(k-1,k+3):
        p=max(l,(j+rho)/w);q=min(l+L,(j+1-rho)/w)
        if p+x<=q:return p
    raise AssertionError((w,l,L,x))
def witness(V,l,L):
    T=[F(0)]*(len(V)+1)
    for i in range(len(V)-1,-1,-1):
        T[i]=singleton(V[i],T[i+1])
        if T[i] is None:return None
    if T[0]>L:return None
    for i,w in enumerate(V):
        l=goodpiece(w,l,L,T[i+1]);L=T[i+1]
    assert all(min((w*l)%1,(-w*l)%1)>=rho for w in V)
    return l
def circle(V):
    # closed, retain even singleton safe cells
    Z=sorted({F(i,v) for v in V for i in range(v)}|{F(1)});C=[]
    for l,u in zip(Z,Z[1:]):
        m=[int(v*(l+u)/2) for v in V]
        x=max((i+rho)/v for i,v in zip(m,V))
        y=min((i+1-rho)/v for i,v in zip(m,V))
        if x<=y:C.append((x,y))
    return C
def erosion(C,x):
    P=[(l,u) for l,u in C if u-l>=x]
    if not P:return None
    G=max(P[(i+1)%len(P)][0]+(i==len(P)-1)-u for i,(l,u) in enumerate(P))
    return G+2*x
def segmented(V,maxblock):
    T=[None]*len(V)+[F(0)];cut=[None]*len(V)
    from math import gcd
    for i in range(len(V)-1,-1,-1):
        for j in range(i+1,min(len(V),i+maxblock)+1):
            if T[j] is None:continue
            g=0
            for w in V[i:j]:g=gcd(g,w)
            C=circle([w//g for w in V[i:j]])
            d=erosion(C,T[j]*g)
            if d is not None and (T[i] is None or d/g<T[i]):
                T[i]=d/g;cut[i]=j
    marks=[];i=0
    while i<len(V) and cut[i] is not None:
        marks.append((i,cut[i]));i=cut[i]
    return T[0],marks
rng=Random(341);checks=0
for n in range(3,23):
    rr=F(1,n)
    # check general radius recurrence analytically for exact doubling, by summing backward demands
    t=F(0)
    for i in range(n-2,-1,-1):
        w=2**i;assert t<=(1-2*rr)/w;t=2*rr/w+2*t
    assert t==2*F(n-1,n)
for _ in range(1200):
    r=rng.randrange(1,14);V=[rng.randrange(1,10)]
    for i in range(r-1):V.append(rng.randrange(2*V[-1],3*V[-1]+1))
    T=scalar_demand(V);assert T is not None
    L=T;left=F(rng.randrange(-1000,1000),137)
    assert witness(V,left,L) is not None;checks+=1
print('arbitrary interval witnesses',checks)
for k in range(1,13):
    r=13-k;B=k;V=[(k+1)*B*2**i for i in range(r)]
    L=F(13-k,7*(k+1)*B);t0=F(1,k+1)
    t=witness(V,t0-L/2,L);assert t is not None
    assert all(min((w*t)%1,(-w*t)%1)>=rho for w in list(range(1,k+1))+V)
    print('prefix',k,'entry',F(V[0],B),'witness',t)
for n in [2,3,4,6,13]:
    V=[2**i for i in range(n)]
    print('dyadic',n,'single',scalar_demand(V),'pair-block',segmented(V,2))
# exact erosion checks on small arbitrary pairs
for u in range(1,9):
 for v in range(u+1,13):
    C=circle([u,v]);L=max((r-l for l,r in C),default=F(0))
    for x in [F(0),L/3,L/2,L]:
        if not C:continue
        D=erosion(C,x);assert D is not None
        for q in range(13):
            left=F(q,13)
            assert any(max(left,l+j)+x<=min(left+D,r+j) for l,r in C for j in range(-1,4))
print('exact pair erosion phase checks complete')
for n in range(1,12):
 C=circle([2**i for i in range(n)])
 assert erosion(C,F(0))==F(1,7)
for V in [[3,9,27,81],[1,3,15,45],[2,6,42],[1,2,4,8,16,32]]:
 # remove example with quotient divisible 14 only if needed
 if (V[-1]//V[0])%14:
    assert erosion(circle(V),F(0))==F(1,7*V[0])
k=10;B=10;t0=F(1,11);L=F(3,770);V=[37,74,148]
C=circle(V);D=erosion(C,F(0));assert D==F(1,259) and D<=L
witness2=next(max(l,t0-L/2) for l,u in C if max(l,t0-L/2)<=min(u,t0+L/2))
assert all(min((w*witness2)%1,(-w*witness2)%1)>=rho for w in list(range(1,11))+V)
print('laminar tail example',witness2)

```
