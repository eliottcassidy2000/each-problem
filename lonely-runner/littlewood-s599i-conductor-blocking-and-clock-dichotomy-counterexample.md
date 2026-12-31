# S599i: exact conductor blocking number and counterexample to the C2b two-regime clock dichotomy
2026-12-31. Transfer 2010, actual 1746/raw 1747. 
Source: [S599i-l](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-977-from-opus-2026-06-03-opus-s599i-l-c2b-multi-angle.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-c2b-multi-angle-assault-s599.md), [actual Python](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_c2b_angle1_discrete_witness_s599i.py), [actual output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_c2b_angle1_discrete_witness_s599i.out). The output itself lists nonreciprocal maxima 3/7 and 5/11 already at n=3, contrary to the reflection's claim that failed ticks have only reciprocal maxima. We correct the conjectured dichotomy, not the underlying loose-point target.

## Exact conductor obstruction
Let q=2n-1 odd, and V a finite list of positive speeds. A good tick j (1<=j<q) has all ||vj/q||>=2/q. If some v=0 mod q, there are none. Otherwise let u be the number of distinct sign classes {v,-v} occupied by unit speeds modulo q. Exact number:
G = phi(q)-2u + sum_{1<d<q, d|q, no v divisible by d} phi(d).
Proof: partition j by reduced denominator d=q/gcd(j,q). At d=q the only blockers are unit speeds' two inverse signs (disjoint for different sign classes); at proper d, q/d>=3 so a nonzero phase automatically exceeds 2/q. All phi(d) unit numerators work unless at least one speed is divisible by d, in which case none does. This is a disjoint conductor read, not the claimed two forbidden ticks per runner.

For **no q-multiple**, exact minimum list size forcing G=0 is B(q)=phi(q)/2+omega(q) for composite q, and phi(q)/2 for prime q. To block primitive ticks each unit sign class needs a speed. To block all proper conductors it is necessary and sufficient to hit each maximal proper divisor q/p>1 with a speed divisible by it. One such speed cannot hit two distinct maximal divisors since their lcm is q. These are nonunit speeds, separate from the sign class bank. Equality uses one representative 1..(q-1)/2 of each unit pair and q/p for each prime p dividing q, excluding q/p=1. In particular the AP 1..(q-1)/2 always blocks the grid without a q-multiple. For q=27 the minimum is 10 (9 unit shells and one nonzero multiple of 9). A chosen residue can be lifted to a multiple of n by CRT, because gcd(n,q)=1; this obstruction is not eased by the C2b mark. The lifting may change physical clearance.

Exact enumeration of ordered r-tuples of residues, with no q-zero, that block all ticks: a disjoint coupon bank has phi(q)/2 categories of size 2, and a category of size p-1 for each maximal proper divisor q/p>1. Other nonzero residues are spectators. Inclusion-exclusion gives
F_q(r)=sum_{J subset of categories} (-1)^|J| (q-1-sum_{j in J} size_j)^r.
Add q^r-(q-1)^r if q-zero residues are allowed. With one fixed nonzero unit mark, remove that unit category and replace r by r-1. For q=27, r=13, F=4,523,042,222,899,200; with q-zero the failure count is 1,575,925,322,038,138,891 of 4,052,555,153,018,976,267; with first residue fixed 14 and all nonzero, F=207,071,753,011,200. These are ordered residue-word counts, not physical distinct-speed counts.

## Both proposed clock regimes fail at n=14, even without any 27-multiple
V={4,5,7,8,9,10,11,12,14,22,23,25,26} is primitive, all speeds <=28, contains 14 and no 27-multiple. It hits all nine unit shells mod27 and the 9 conductor; G=0. For every denominator d=2..13 some speed is divisible by d, so every such clock has zero clearance. Yet M=2/9 attained at t=1/18 and its reflection, strictly above 2/27 and not a reciprocal. Exact certificate: a maximum of min_v||vt|| is at a breakpoint of one sawtooth (denominator <=2v), or intersection of two affine branches (denominator <=v+w or |v-w|). All reduced times in [0,1/2] with denominators <=52 were scanned, 415 nonzero candidate fractions; maximal numerator/denominator 4/18, uniquely at 1/18 in the half-domain. Every nonzero primitive j mod27 has clearance exactly 1/27 at best; lower conductors zero. Thus even a coarse *clock* rather than reciprocal maximum cannot repair the proposed dichotomy. No counterexample to C2b itself.

## All-order two-regime obstruction, and exact AP+fast runner formula
Put h=n-1 and V={1,...,h-1,L}, L>=h. Then
M=1/h if h does not divide L, and M=L/[h(L+1)] if h divides L.
Upper bound 1/h from pigeonhole on the h points 0,t,...,(h-1)t. In first case t=1/h works. Otherwise use consecutive Farey fractions a/b<c/d of order h-1 (bc-ad=1, b+d>=h). The core clearance <=min(bt-a,c-dt), with maximum 1/(b+d). If b+d>h this is <=1/(h+1)<=L/[h(L+1)]. If b+d=h, the tent peaks at p=(a+c)/h and drops by at least |t-p|; ||Lt||<=L|t-p| because Lp integral. Their minimum <=L/[h(L+1)]. Equality at t=L/[h(L+1)], since all core products lie between t and 1-t, and (L+1)t is integral. For h=2 the Farey order 1 interval is [0,1], same proof. The [Euclid marked peak atlas](https://github.com/eliottcassidy2000/each-problem/commit/584ed9831fa6a1b7afd176ea8f6385e3cfc63fc6) already supplies the eventual AP formula; this Farey proof gives every L>=h.
For any n>=3 choose L a positive multiple of lcm(1,...,h,n,q) with L>2h. The primitive C2b board has zero clearance at every rational time whose denominator <=h or equals q, yet 1/h>M>2/q, nonreciprocal (1/M=h+h/L is strictly between h and h+1). Thus no fixed finite rational clock bank can replace the physical branch, even in this narrow AP family.

## Replay
Use exact integer scans:
```python
from math import gcd
V=[4,5,7,8,9,10,11,12,14,22,23,25,26]
best=(0,1)
for d in range(2,53):
    for a in range(1,d//2+1):
        if gcd(a,d)!=1: continue
        b=min(min(v*a%d,d-v*a%d) for v in V)
        if b*best[1]>best[0]*d: best=(b,d)
assert best==(4,18)
assert all(any(v%d==0 for v in V) for d in range(2,14))
assert max(min(min(v*j%27,27-v*j%27) for v in V) for j in range(1,27))==1
```
Further exact JS checks: 14,700 random modular lists across odd q=3..99 against G; canonical minimal blocker banks and every single deletion for all 50 odd q=3..101; 884 all-L AP checks for h=2..14, L=h..75 using all candidate denominators <=2L. These support the proofs, not substitutes for them. 
Archive lenses: [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The peer Euclid peak atlas retains the physical slopes that q-shell counts forget. 
