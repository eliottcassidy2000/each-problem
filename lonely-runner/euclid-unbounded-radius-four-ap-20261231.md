# Unbounded radius-four AP neighbourhood, exact interval-state replay

Extends [Cauchy's radius-three theorem](https://github.com/eliottcassidy2000/each-problem/commit/62682bf5d0546b2bc4dd063e5b9fa47da4e71650) using [Gauss's exact fractional-period tariff](https://github.com/eliottcassidy2000/each-problem/commit/06355ce7748967878bbed7ca5f50a9209735319e). No whole speed bound is imposed.

**Theorem.** For every four-element D⊂{1,…,13} and every four distinct integers 14≤v₁<v₂<v₃<v₄, the set ({1,…,13}\D)∪{v₁,…,v₄} has a time t at which every distance to the nearest integer is strictly greater than 1/14.

Proof: represent the positive-length components of the strict-safe set in (0,1/2) by their rational endpoints. Reflection loses no strict witness. Initially there is one interval (0,1/2); adding w intersects each stored interval with the open intervals
    ((14j+1)/(14w),(14j+13)/(14w)),
j=0,…, floor(w/2), clipping at 1/2. At a node only these intervals need be inspected; no global boundary sort or retest of all old speeds is needed. In the local update for a component (a,b), start j=floor(wa) and stop as soon as (14j+1)/(14w)≥b. Earlier lanes end before a. The resulting nonempty intersections are precisely the new components, excluding irrelevant isolated endpoints. A strict witness at 1/2 also has a one-sided open neighborhood.

Let L be the longest retained component and r the number of new speeds remaining. For x=wL, the bad length fraction is at most F(x)=(floor(x)/7+min({x},1/7))/x: full periods plus a remainder that overlaps a bad arc of length 1/7 at most. On each j≤x≤j+1, F increases to its peak at j+1/7 (constant on the increasing piece when j=0), then decreases. A peak reaches 1/r iff j≤(r−1)/(7−r). The final crossing is X_r=r(1+floor((r−1)/(7−r)))/7. For x>X_r, F(x)<1/r. Thus if all r distinct future speeds are ≥ U=floor(X_r/L)+1, their total closed bad length is strictly less than L. A strict-safe point exists. If the smallest new speed is in [lo,U), branch on it; this is finite and exhaustive. We deliberately do not use equality of the measure bound to claim a strict witness.

Exact replay results (columns r in decreasing order):
| radius | row counts | largest U at positive r | nonpositive rows |
|---|---|---|---|
| 3, coarse original tariff | 286, 6602, 29091, 7653 | 103,126,90 | 0 |
| 4, coarse original tariff | 715,25934,257517,417705,30031 | 123,138,161,84 | 0 |
| 3, fractional tariff | 286,2261,7199,2324 | 59,63,77 | 0 |
| 4, fractional tariff | 715,20882,33080,49939,7324 | 105,77,75,72 | 0 |

The fractional tariff reduces radius-four total nodes from 731902 to 111940 (about 6.54-fold). Both interval-state implementations, one linear intersection of precomputed lanes and one local floor-index update, agree exactly for the sharp tariff. Cauchy's original counts independently reproduced. All widths positive; the induction over remaining speeds proves the theorem for unbounded insertions.

Self-contained rational replay (Python equivalent of executed integer cross-multiplication scans):
```python
from fractions import Fraction as Q
from itertools import combinations

def add(A,w):
    C=[]
    for a,b in A:
        j=(w*a)//1
        while Q(14*j+1,14*w)<b:
            l=max(a,Q(14*j+1,14*w))
            h=min(b,Q(14*j+13,14*w))
            if l<h: C.append((l,h))
            j+=1
    return C

def run(R,sharp):
    count=[0]*(R+1); cut=[0]*(R+1)
    def visit(A,r,lo):
        count[r]+=1
        L=max((b-a for a,b in A),default=Q(0))
        assert L>0
        if not r: return
        X=Q(r*(1+(r-1)//(7-r)),7) if sharp else Q(r,7-r)
        U=X//L+1
        cut[r]=max(cut[r],U)
        for w in range(lo,U):
            visit(add(A,w),r-1,w+1)
    for D in combinations(range(1,14),R):
        A=[(Q(0),Q(1,2))]
        for w in range(1,14):
            if w not in D: A=add(A,w)
        visit(A,R,14)
    return count,cut

assert run(3,False)==([7653,29091,6602,286],[0,90,126,103])
assert run(4,False)==([30031,417705,257517,25934,715],[0,84,161,138,123])
assert run(3,True)==([2324,7199,2261,286],[0,77,63,59])
assert run(4,True)==([7324,49939,33080,20882,715],[0,72,75,77,105])
```

The recurrence keeps the *whole* safe interval state even though the stopping tariff uses only its largest width; keeping just the longest prior interval is not a valid update. The proof leaves radius five and higher, and general 14-runner LRC, open. Together with the previously established radius≤3 neighbourhood, exactly the previously known tight cases remain in radius≤4.

Archive lenses: [clean-cut shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [discrete gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [actual phase strip parity](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60).