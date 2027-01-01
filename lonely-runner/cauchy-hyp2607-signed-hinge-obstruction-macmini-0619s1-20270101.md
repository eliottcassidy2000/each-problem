# Signed hinge order, not convex order, for the empty-sector moment

2027-01-01 — chronological transfer mac-mini 2026-06-19 S1. Actual [source synthesis](https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592) and [moment script](https://github.com/eliottcassidy2000/math/blob/5d6eb531e4428e2ce3ce8046194a0ff3feffc592/04-computation/lrc14_hyp2607_moment_extremal_macmini_0619s1.py) read. The synthesis refers to convex order on the number N of empty sectors, but its own dual is not convex. We give an exact obstruction and a more specific signed hinge target, with finite evidence, not an all-height proof of HYP-2607.

For a set E containing 0, let h_i=P(N_E=i) where N counts unoccupied sectors among 1,...,6 of equal width 1/7 for the orbit {e x}, x uniform on [0,1). Put H_j(E)=E[(N_E-j)_+] for j=0,...,5. For any function f on {0,...,6},
f(N)=f(0)+(f(1)-f(0))N+sum_{j=1}^5 (f(j+1)-2f(j)+f(j-1))(N-j)_+.
The source duals scaled to integers are f_8=10g_8=(10,0,0,1,0,0,10), and f_9=f_10=36g_9=(36,10,0,0,4,6,0). Hence coefficients are (-10,10,1,-2,1,10) and (-26,16,10,4,-2,-8). These negative second differences rule out deriving their expectations from ordinary convex order alone. Moreover ordinary convex order requires equal means, which fail; even increasing convex order fails in both directions on an explicit anchored bank.

For k=8 and E=(0,1,2,3,4,5,6,8), normalized histogram denominator 194040 gives consecutive numerators (63492,47388,33000,20592,15708,9900,3960) and E numerators (40425,74613,30261,21714,13860,9702,3465). Consecutive minus E hinge numerators (-13761,9306,5148,3729,1188,495), of both signs, give the exact obstruction. The signed sum of coefficient times hinge difference is nevertheless positive.

**Exact signed-block audit.** Enumerate every size-k subset of {0,...,16} containing 0. Denominator D=7*lcm(1,...,16)=5045040; all rational cell endpoints integral at this scale. Evaluate the occupied-sector mask at each literal midpoint; its constant value between endpoints gives the exact histogram. For each nonempty subset J of the six hinge indices test the signed sum restricted to J on every E. A complementary bipartition of indices works iff both group sums are nonnegative. The total dual is maximized by consecutive in all 35,750 banks (11,440,12,870,11,440), with 2,2,1 ties respectively (including the dilated AP whenever present). The full lists below give ONE side of each successful unordered split (containing subset with smaller binary mask); complements implicit:
- k=8: {0,1,3}, {0,1,2,3}, {4}, {0,1,3,4}, {0,1,2,3,4}.
- k=9: {3}, {0,1,2,4}, {3,4}.
- k=10: {0,1,2}, {3}, {0,1,2,4}, {3,4}.
Thus no fixed partition into two signed hinge groups works for all three rows in this finite bank. Row-specific candidates survive, including {4,5} vs {0,1,2,3} for k=8, and {3,5} vs {0,1,2,4} for k=9,10.

A split can survive the smaller original spread-12 bank at all three k and fail at spread 16: J={0,1,3} with complement {2,4,5}. For k=9, E=(0,2,4,6,7,8,10,12,14) has first signed group numerator -2184468/D; E=(0,1,2,7,8,9,14,15,16) has second -3658512/D. Each eventual algebraic proof must handle such marked resonance; finite positive values for the total do not justify separate monotone coupling. This also distinguishes the signed ledger from the previous coordinatewise binomial-moment obstruction. The exact failures do not refute HYP-2607 itself.

Replay (Python 3, integer arithmetic only):

```python
from itertools import combinations
from math import lcm
for k in (8,9,10):
    M=16; D=7*lcm(*range(1,M+1))
    b=sorted({i*D//(7*e) for e in range(1,M+1) for i in range(7*e+1)})
    cells=[(y-x,[1<<((7*e*(x+y)//(2*D))%7) for e in range(M+1)])
           for x,y in zip(b,b[1:])]
    def hist(E):
        h=[0]*7
        for w,a in cells:
            m=1
            for e in E:m|=a[e]
            h[7-m.bit_count()]+=w
        return h
    def H(h):return [sum(max(0,i-j)*v for i,v in enumerate(h)) for j in range(6)]
    g=[10,0,0,1,0,0,10] if k==8 else [36,10,0,0,4,6,0]
    c=[g[1]-g[0]]+[g[j+1]-2*g[j]+g[j-1] for j in range(1,6)]
    h0=hist(range(k)); V=H(h0)
    good=set(range(1,64)); ties=bad=count=0
    for R in combinations(range(1,M+1),k-1):
        E=(0,)+R; h=hist(E); d=[x-y for x,y in zip(V,H(h))]
        a=[x*y for x,y in zip(c,d)]
        assert sum(a)==sum((x-y)*w for x,y,w in zip(h0,h,g))
        good={m for m in good if sum(a[j] for j in range(6) if m>>j&1)>=0}
        count+=1;bad+=sum(a)<0;ties+=sum(a)==0
    print(k,count,bad,ties)
    print([[j for j in range(6) if m>>j&1] for m in sorted(good)
           if m < (63^m) and (63^m) in good])
```
