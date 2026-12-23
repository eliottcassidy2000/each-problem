# Riemann archive rotation 40 — S210: exact two-outsider minimax clearance for every pair of cyclic orders

Source [opus S210 2026-07-10](https://github.com/eliottcassidy2000/math/commit/23e388b4b528ef789d79fd02ac7208aa976f3849), frozen index 3604. The actual LRCDetunedD2.lean reduces generic two-detuned LRC14 to TwoDetunedClearing, a universal phase counting obligation at 1/14, with both orders 2 excluded. We solve the stronger minimax problem for *all* order pairs: every real phase, and sharpness realized arbitrarily closely by genuine integral speeds. This supplies a paper proof of the cited counting obligation; no new Lean build. It improves generic-detuned 13-speed clearance from 1/14 to the **sharp 1/12** given LRC11.

## Theorem: exact two-cylinder capacity via a shared quotient

Let q,r>=2 both divide G, d=gcd(q,r), s=q/d, t=r/d. The two phase orders on j mod G are q,r; phase values have the form theta+a*j/q, phi+b*j/r with units a mod q,b mod r. Write ||x|| for circular distance to Z. The universally guaranteed best clearance over j is the following, and it is sharp when minimizing over the two unit choices and real phase offsets:

    H(q,r) = min_{0<=k<=d} max(T_q(k), T_r(d-k)),
    T_m(0)=0,
    T_m(k)=(m-d+k-1)/(2m) for 1<=k<=d.

In particular q=r=n gives H=(ceil(n/2)-1)/(2n), while q!=r always gives H>=1/4. Among pairs other than (2,2), minimum H=1/8 uniquely at (4,4). At (2,2), H=0. Examples H(2,3)=H(2,4)=1/4; H(3,3)=1/6; H(5,5)=1/5; H(6,6)=1/6; H(8,12)=3/8; H(9,15)=2/5. The earlier 27->125 archive suggests genuinely different shared-order behavior: H(27,125)=13/27, H(27,27)=13/54, H(125,125)=31/125. Equal cardinality and equal pair phase order are different conditions.

Proof. Fix target clearance h∈[0,1/2), call a residue bad when its distance is STRICTLY <h. (Thus the safe complement includes endpoints.) Split residues j into d common classes c mod d. Within a class the two remaining grids are independent via CRT: writing j=c+dz, phase orders are s,t, coprime by definition. Therefore the whole class is killed by the union iff either the q row is bad at EVERY point in that class, or the r row is bad at EVERY point. This is a literal product test; counting individual bad points loses it.

In the q row on a fixed class, the s equally spaced phase points entirely fit into the open bad arc of width 2h exactly when the complementary closed good arc of length 1-2h lies strictly in one of the gaps. Upon multiplying coordinates by s, the allowed full-bad orientation occupies an open arc of width W_q=2sh-s+1, empty when W_q<=0. The d phases indexed by c are equally spaced by 1/d after this multiplication (a is a unit mod d). Thus at most max(0,ceil(d W_q)) classes are fully bad, and this maximum is attained by a suitable phase; if W_q>0 the full-bad labels form a unit-permuted cyclic interval. To kill at least k>=1 full classes requires d W_q>k-1, equivalently h>T_q(k); for k=0 no constraint. This is strict because the bad arc is open. The same holds for r. A complete cover entails some split k,d-k of the entire d labels between the rows, so h>H is necessary (if one shore is empty only the nonempty shore's positive threshold matters; h=0 never covers). Therefore at h=H at least one safe j always exists, including endpoints.

Conversely for h>H with h<1/2 choose a minimizing split k and both units 1. Both full-bad class sets can be placed as cyclic blocks covering their assigned complementary intervals of lengths k,d-k: a phase rotation by 1/q or 1/r translates the block one class. This yields complete cover. Thus H is the exact infimum of the best clearance over all allowed units and phases. For actual integer outsider speeds choose G=lcm(q,r), delta1=(G/q)(1+qL1), delta2=(G/r)(1+rL2). Under u=1/N the offsets are (L1+1/q)/N and (L2+1/r)/N, and any independent target phases can be approximated modulo one within 1/(2N) by selecting L1,L2 separately (they can be made positive/distinct by adding multiples of N). At h>H pick h' between H and h and phases covering at h'; choose N>1/(2(h-h')). The strict inequalities persist after approximation, yielding actual speeds. This is sharp over the physical speed family, not necessarily for each fixed pair of speeds.

Efficient evaluation: for 1<=k<=d-1 the first linear threshold increases and second decreases, crossing at k=(r(d+1)-q)/(q+r). Check the clamped floor/ceil plus endpoints k=0,d (for d=1 just endpoints). Thus no enumeration of a potentially huge common divisor is needed.

If q!=r, at least one of s,t>=2. For h<=1/4 such a row has no completely killed class. The other row cannot kill all G slots, since any grid of order>=2 contains a point at distance >=1/4. This proves H>=1/4 for unequal orders. Equal orders give formula by balancing the two lengths. Minimum over n>=3 is 1/8 at n=4; for n even 2m, H=(m-1)/(4m), increasing for m>=2; odd n=2m+1 gives H=m/(4m+2)>=1/6. Actual sharp example G=4, outsiders delta1=1,delta2=5,u=1/2: the best clearance over j=0,1,2,3 is exactly 1/8, with the minimum of the two distances exactly 1/8 at every j. This differentiates the 3->4 order transition from the 3->5 geometric inspiration.

## Consequence: generic two-detuned strengthened LRC sharp at 1/12

Take thirteen nonzero speeds, exactly two not divisible by G, with (q,r)!=(2,2). The eleven divided core speeds have clearance >=1/12 by LRC11. At that u the theorem gives some branch j with both outsiders >=1/8; all core phases are unchanged because their shifts are integral. So the full family has a witness >=1/12. This fills the analytic content of S210's TwoDetunedClearing (even non-distinct signed outsiders are allowed). It is the best possible uniform result for this class: e.g. G=3, core 3*[1..11], outsiders 1,2. The classical pigeonhole argument on 0,u,...,11u bounds the arithmetic progression core by 1/12, with equality at u=1/12, and the minimax theorem guarantees a compatible lift there. This example is a primitive thirteen-speed set, not necessarily the full old residual. It does not handle the order-2 pair at all phases; [S209](https://github.com/eliottcassidy2000/each-problem/commit/bc8b633afd6855f36a23a533b5a5bd10b0384f65) isolates that defect and gives exact mass.

## Independent exact finite replay

All 300 sorted pairs q,r between 2 and25. For each threshold H, direct enumeration of all phase walls and interior midpoints verifies no full cover at H and existence at H+1/(1000qr), using actual q/r grid masks (no full-coset formula inside the direct computation). 54,395 pair-mask comparisons. Unit1 suffices for sharpness; necessary bound proved for all units.

```python
from fractions import Fraction as F
from math import gcd
from functools import lru_cache
def thresh(q,r):
    d=gcd(q,r)
    def T(m,k):return F(m-d+k-1,2*m) if k else F(0)
    return min(max(T(q,k),T(r,d-k)) for k in range(d+1))
@lru_cache(None)
def masks(q,d,h):
    E={F(0),F(1)}
    for j in range(q):
        for s in (-1,1): E.add((s*h-F(j,q))%1)
    E=sorted(E)
    phases=E[:-1]+[(a+b)/2 for a,b in zip(E,E[1:])]
    result=set()
    for t in phases:
        bad=[min((t+F(j,q))%1,(-t-F(j,q))%1)<h for j in range(q)]
        result.add(sum(1<<c for c in range(d)
                       if all(bad[j] for j in range(c,q,d))))
    return result
n=checks=0
for q in range(2,26):
    for r in range(q,26):
        d=gcd(q,r); h=thresh(q,r); full=(1<<d)-1
        for H,wanted in [(h,False),(h+F(1,1000*q*r),True)]:
            B=masks(q,d,H); C=masks(r,d,H)
            assert any(b|c==full for b in B for c in C)==wanted
            checks+=len(B)*len(C)
        n+=1
print(n,checks) # 300 54395
```

## Active archive dictionary and peer connection

1. [Cyclic interval gain matroid and physical capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md): interval endpoint incidence retains a marked winding, and actual erasures require contiguous lifts. Our shared quotient class also retains an integral lift and a contiguous full-bad block. Could the same geometric sector classify three-row covers when CRT factor graphs contain cycles?
2. [Gamma lift -> permutation occupancy -> CRT divisor bank](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s52-gamma-permutation-isolated-wall-crt.md): named bad slots and coincident divisors, not aggregate densities. For a two-row join the common class is precisely the sufficient receiver; higher rows may not admit one common quotient. Could the permutation crossing test identify minimal three-row cover hypergraphs?
3. [Folded gap / consecutive-power bracket](https://github.com/eliottcassidy2000/numerology/blob/main/12/20261212-folded-gap-and-consecutive-power-bracket.md): 12 is either the first odd-moment power-balance constant or the slope-one squared gap energy denominator; here it is a sharp core runner margin. Does midpoint quadrature for fractional arc capacities have a comparable exact boundary term governing the 3->5 change? These are questions, not claims of equal mechanisms.

Peer motivation: [Klein's Erdős #142 parity-lane gluing](https://github.com/eliottcassidy2000/each-problem/commit/86164350814c45211f6b8e2ce782f975e4393c12), and [the extended 14-to-22 census](https://github.com/eliottcassidy2000/each-problem/blob/4b2fcee85fb7209deeca9f68a495166621765f5f/erdos-142/parity-lane-gluing-census-14-to-22.md) show that gluing local maximal parents misses global optima. Our d-shore split is an exact alternate model where jointly optimizing the sizes of both parents is enough because cyclic block alignment is free. AP-free subsets have extra crossing midpoint incidence, so no direct transfer of the formula. This isolates exactly what a sufficiently rich marked-shadow stability theorem would need to restore.

Status: exact minimax theorem and sharp generic two-detuned LRC margin conditional on LRC11 citation. Two-prime exceptional residual and unrestricted LRC14 open. Next S211 source actually formalizes the weaker counting; audit and extend level-three or multi-row version rather than duplicate this result.
