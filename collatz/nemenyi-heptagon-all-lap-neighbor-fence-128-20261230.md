# A 128-wide physical neighbor fence for the heptagon collar

Let T be the ordinary shortcut map (n/2 if n even, (3n+1)/2 if odd). Put x=2^(11k) q-17, with k>=1 and positive odd q. For **every even d in [2,128]**,

```
 T^t(x) != T^s(x-d)   for every 0<=t,s<=11k.
```

This excludes unequal clocks and unequal odd counts, even if the two negative reference orbits eventually reach the *same* heptagon. It excludes all 64 neighboring smaller odd roots in the physical lap windows, not arbitrary smaller roots nor longer rival clocks. In particular no fixed gap-two rule can cover every root during these two windows.

## Affine signed synchronization

Write n=11k, A=-17, B=-17-d, a_t=T^t(A), b_s=T^s(B), K_t,J_s the number of odd departures in the corresponding signed prefixes. Because a common perturbation is divisible by 2^n, the positive lifts follow those parities through their first n shortcuts. Their exact values are

```
T^t(x)   = a_t + q 2^(n-t) 3^K_t
T^s(x-d) = b_s + q 2^(n-s) 3^J_s.
```

The negative references are bounded for these 65 explicit seeds: direct iteration finds the cycles of periods 1,3,11 (for the 64 rival starts the counts are 26,17,21). The cycles have respectively 1,2,7 odd steps, all of positive affine slope per lap. This is a finite verified statement about the named negative roots, not an assertion about all negative integers.

Set H=max |b-a| over the two finite orbit sets (including transient values), h=floor(log2 H), M=floor(log3 H). If a_t != b_s and a meeting occurs, the nonzero difference must be divisible by both 2^(n-max(t,s)) and 3^min(K_t,J_s). Hence

```
max(t,s)>=n-h;   min(K_t,J_s)<=M.
```

Only early clocks (odd budget <=M) and late clocks (within h of the physical precision boundary) remain. Across the bank h<=11. The zero-difference case is separate: equality of coefficients 2^(n-t)3^K_t=2^(n-s)3^J_s requires t=s and K_t=J_s. If references have distinct cycles they never meet; if B eventually enters the heptagon, it is enough to check t<preperiod(B)+11, since both odd-count registers thereafter increase by seven per period. In the 21 same-cycle cases all 311 such tests exclude equality.

## Finite to infinite

For 1<=k<=3 check the entire clock square, since the early and late bands can overlap. For 4<=k<100 they are disjoint (checked), so enumerate only the early-late rectangles. At each named pair the affine coefficient either vanishes or gives a unique rational candidate q. No positive odd integral candidate survives.

For k=100,101,102 test the stronger exact inequalities for every late clock: its coefficient exceeds the maximum coefficient on the other early clock bank by H. These 3162 comparisons all hold. For k->k+3 the early clock coefficients multiply by 2^33. The late clock shifts by 33, already past the transient; its coefficient multiplies by 3^33, 3^22, or 3^21 according to the signed cycle. Each multiplier is >2^33. Thus every strict gap inequality propagates on each of the three k classes indefinitely. As q>=1, the discrepancy cannot be absorbed by the bounded signed carry. This proves the infinite statement.

## Exact integer replay

```python
def T(x): return (3*x+1)//2 if x%2 else x//2
def orbit(x):
    p=[]; seen={}; K=0
    while x not in seen:
        seen[x]=len(p); p.append((x,K))
        K+=x%2; x=T(x)
    pre=seen[x]
    return p,pre,len(p)-pre,K-p[pre][1]
def at(O,t):
    p,pre,per,odd=O
    if t<pre:return p[t]
    laps,j=divmod(t-pre,per)
    x,K=p[pre+j]
    return x,K+laps*odd
def early(O,M):
    t=0
    while at(O,t)[1]<=M:t+=1
    return t
def coeff(O,t,n): return (1<<(n-t))*3**at(O,t)[1]
def pow_floor(H,b):
    a=0
    while b**(a+1)<=H:a+=1
    return a
from collections import Counter
A=orbit(-17); cycles=Counter(); pairs=ineq=zero=0
for d in range(2,129,2):
    B=orbit(-17-d)
    cycles[B[2]]+=1
    assert (B[2],B[3]) in ((1,1),(3,2),(11,7))
    H=max(abs(a-b) for a,_ in A[0] for b,_ in B[0])
    h=pow_floor(H,2); M=pow_floor(H,3)
    ea,eb=early(A,M),early(B,M)
    if B[2]==11:
        for t in range(B[1]+11):
            zero+=1; assert at(A,t)!=at(B,t)
    else: 
        assert set(x for x,_ in A[0]).isdisjoint(x for x,_ in B[0])
    for k in range(100,103):
        n=11*k
        assert n-h>=max(A[1],B[1])
        amax=max(coeff(A,t,n) for t in range(ea))
        bmax=max(coeff(B,s,n) for s in range(eb))
        for j in range(h+1):
            assert coeff(A,n-j,n)>bmax+H
            assert coeff(B,n-j,n)>amax+H
            ineq+=2
    for k in range(1,100):
        n=11*k
        def test(t,s):
            diff=at(B,s)[0]-at(A,t)[0]
            c=coeff(A,t,n)-coeff(B,s,n)
            if not c: assert diff!=0
            elif diff%c==0:
                q=diff//c
                assert q<=0 or q%2==0
        if k<=3:
            for t in range(n+1):
                for s in range(n+1):test(t,s); pairs+=1
        else:
            assert n-h>=max(ea,eb)
            for t in range(ea):
                for s in range(n-h,n+1):test(t,s); pairs+=1
            for s in range(eb):
                for t in range(n-h,n+1):test(t,s); pairs+=1
assert cycles=={1:26,3:17,11:21}
assert (pairs,ineq,zero)==(927200,3162,311)
```

An independent exact integer replay gave the same counts and no survivor. The 64 offsets include the gap 2, d=6 following the same negative cycle after one step, and larger offsets with transient excursions past 2000. The result addresses native first-hit crossings with neighboring smaller starts, not an exclusion of every smaller owner. A rival is still allowed to arrive after its precision window or originate farther left. The physical inverse-tree/pressure bridge must account for that extra cost.

## Connections

The [whole-lap shadow threshold](https://github.com/eliottcassidy2000/each-problem/commit/a3b8ff03e77449b7002b6588f0996ae505d499fe) controls extra odd departures by available ternary precision; this argument instead uses the *two forward clocks*, requiring no ternary shadow precision as a hypothesis. The [literal gap-two positive join](https://github.com/eliottcassidy2000/each-problem/commit/587bdcb1d458c2399b4b77b6b9b9c4ae31ff5251) is compatible: those cylinders do not yield this heptagon rectangle. The [mixed-run pressure proof](https://github.com/eliottcassidy2000/each-problem/commit/95e45536b4a1ea1ba0dd761c51b6bfa3ab301573) prices large collecting grammars but cannot infer a nearby earlier owner from aggregate mass.

Historical lenses: [side-aware inverse tree](https://github.com/eliottcassidy2000/math/commit/800aff7c1ba909687fb7e56230d2d97531b7ca78) keeps signed physical transport separate from type automata; [linked Pell reflection components](https://github.com/eliottcassidy2000/math/commit/fa255ff9fc56c326288136c1a04c44bbdc340709) warns against independently choosing compatible clock phases; [second ternary Moore digit](https://github.com/eliottcassidy2000/math/commit/3c8400e2544b154a7d11eeeac548a97aafc8d9be) gives a contrasting exact local obstruction. Here the common q and divisibility of the carry enforce the global compatibility of both clocks. The finite 11-step heptagon clock and its sign-sensitive arithmetic lift are not a proof of universal Collatz descent.
