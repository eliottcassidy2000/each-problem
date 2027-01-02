# Joint apex gap-jet and clearance-germ ambiguity

Read [S123 Steinhaus tight-locus log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48523-L48544) and actual [sequence probe](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_steinhaus_tight_locus_sequences_codex_s123.py), including its three-gap counterexample. We strengthen the information-loss test from apex residue histograms to exact local gap derivatives and the full local clearance at all six unit times. 

Let q>=3, v_0=0 denote the observer and v_i=i+q b_i, b_i integers >=0 for 1<=i<q, where b_0=0. All q phases are distinct and equally spaced at t=a/q with gcd(a,q)=1. Let d=a^{-1} mod q (1<=d<q). For small signed perturbation delta, the order of the labelled phases on the circle does not change, and each cyclic gap starting at residue i is exactly

 gap_i(a/q+delta)=1/q + delta (v_(i+d mod q)-v_i).

For example |delta|<1/(4q max v) suffices, keeping every pair of initially distinct phases separate, including the observer. Therefore the **marked** ordered list of slopes at a=1 recovers all v_i by cumulative sum from v_0=0. But the **unmarked** multiset of slopes, even jointly at every unit a, need not recover the clearance beyond that immediate germ.

For q14, consider the binary lift family b_i in {0,1}, 8192 labelled rows. A full apex-gap jet histogram is encoded by the three sorted slope lists for d=1,3,5, since their negatives cover the other three units. The clearance function min_i ||v_i t|| is locally the minimum of the two active affine branches (the others have a strict 1/14 margin). Explicitly, for delta>=0 sufficiently small the value is 1/14-delta*v_(14-d), while for delta<=0 it is 1/14+delta*v_d. Thus the exact joint clearance germs at all unit times are equivalent to retaining those six named unit-residue speeds v_1,v_3,v_5,v_9,v_11,v_13. 

Exact census of all 8192 binary choices:
* full unmarked gap histograms at all six unit times: 979 keys, 30 singleton fibers, maximum fiber 107;
* additionally retain all six exact clearance germs: 4166 keys, 2172 singleton fibers, maximum fiber 18.

These fibers are an exact classification on the finite binary lift family, not a general classification of arbitrary real circle data. A concrete collision even in the stronger register is
```
 S = {2,...,13,15},
 T = {3,...,13,15,16}.
```
Both are primitive, full-residue and apex-locked; the only changed speed between the two is nonunit 2 ->16. The unmarked derivative histograms at steps 1,3,5 are identical:
```
 d=1: -13 twice, 1 eleven times, 15 once
 d=3: -11 three times, 3 eleven times
 d=5: -9 five times, 5 nine times
```
They also have the same six unit-residue speeds, hence the same local clearance functions at every unit apex on a common open neighbourhood. Their global clearances are different: M(S)=2/17 (witness 1/17) and M(T)=3/19 (witness 1/19). These values were verified by exact rational binding-pair enumeration, using the fact that at a maximum the active tent must either turn at its own peak or meet an opposite-slope tent, so t is an integer multiple of 1/(v_i+v_j) for some pair (allow i=j for a peak). This avoids grid discretization. The local unmarked series contains no higher-order correction before the next order wall; thus equality persists on an open neighbourhood, not merely in an isolated derivative.

Replay (Python exact integer arithmetic):
```python
from collections import Counter
from fractions import Fraction as F
def row(mask): return [0]+[i+14*((mask>>(i-1))&1) for i in range(1,14)]
def key(v):
    return tuple(tuple(sorted(v[(i+d)%14]-v[i] for i in range(14)))
                 for d in (1,3,5))
def germ(v): return tuple(v[i] for i in (1,3,5,9,11,13))
a=Counter(); b=Counter()
for mask in range(8192):
    v=row(mask); k=key(v)
    a[k]+=1; b[k,germ(v)]+=1
assert (len(a),max(a.values()),sum(x==1 for x in a.values()))==(979,107,30)
assert (len(b),max(b.values()),sum(x==1 for x in b.values()))==(4166,18,2172)
assert key(row(1))==key(row(3)) and germ(row(1))==germ(row(3))
def M(v):
    v=v[1:]; best=F(0)
    for i,x in enumerate(v):
        for y in v[i:]:
            d=x+y
            for k in range(1,d//2+1):
                r=[k*z%d for z in v]
                best=max(best,F(min(min(j,d-j) for j in r),d))
    return best
assert (M(row(1)),M(row(3)))==(F(2,17),F(3,19))
```
The obstruction is to turning a finite collection of unmarked local germs into a global clearance oracle. It does not claim to distinguish actual tight from loose rows in this collision (both are loose), nor prove that a stronger global statistic cannot determine tightness. No unrestricted LRC14 result.
