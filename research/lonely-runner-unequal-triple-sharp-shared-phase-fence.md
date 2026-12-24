# The arithmetic triple is the unique extremizer of the shared-phase fence

For all *integer* gaps d,e>=3, the shared-phase limiting good mass in I=[0,1/14], normalized by 14, is at most 2/3. Equality occurs exactly at d=e=3. Thus the [previous arithmetic triple result](https://github.com/eliottcassidy2000/each-problem/commit/186241ae25ad82b743e60a03d43430e430e71ce1) extends to unequal gaps. Its block lemma with v=1 bounds the actual normalized good mass for (a,a+d,a+d+e) by 2/3+(16d+8e+14)/a. Use the [reflected-window correction](https://github.com/eliottcassidy2000/each-problem/commit/8702cafded31402cbb862bb0a7cd0a3cab49ecd3) for a global consequence; no general Lonely Runner claim.

**Analytic tail.** Write p=1/7. The averaged pair overlap with gap m is J(m)=14 integral_I (p-||mt||)_+ dt. The period-one tent has mean p². Its zero-mean primitive is at most (p-p²)²/2: the first positive lobe of the centered tent ends at p-p², and for the rest of the period the primitive decreases until the reflected positive lobe brings it back to zero. Therefore J(m)<=1/49+36/(343m). Direct integration gives J(3)=1/21, and the displayed bound is smaller than 1/21 for m>=4. If max(d,e)>=32, then at least two of d,e,d+e are >=32. The total of all three pair overlaps is at most 1/21+2/49+72/(343·32)<2/21. Bonferroni now shows that the bad union has mass strictly larger than 3/7-2/21=1/3.

**Exact finite remainder.** By reflection swap d and e if necessary. For 3<=d<=e<=31 only 435 pairs remain. At fixed t, place centers at 0,dt,(d+e)t mod1. The forbidden union is the sum over circular gaps of min(p,gap). Its breakpoints occur when one of mt, m in {d,e,d+e}, is an integer or lies at an integer plus or minus p. On the complement it is linear. Include extra mesh points at all k/(7m) for convenience. In the following integer replay the common denominator L clears all these points and the endpoints. The quantity 7S/L² is the normalized bad union. The second smallest value *within the finite bank* is 61/180 at (3,15).

```python
from math import lcm
from fractions import Fraction

def mass(d,e):
    L=lcm(14,7*d,7*e,7*(d+e))
    B={0,L//14}
    for m in (d,e,d+e):
        a=L//(7*m)
        B.update(range(a,L//14,a))
    B=sorted(B)
    def f(t):
        x,y=sorted([d*t%L,(d+e)*t%L])
        return sum(min(L//7,g) for g in [x,y-x,L-y])
    S=sum((v-u)*(f(v)+f(u)) for u,v in zip(B,B[1:]))
    return Fraction(7*S,L*L)

bank=sorted((mass(d,e),d,e) for d in range(3,32) for e in range(d,32))
assert len(bank)==435
assert bank[0]==(Fraction(1,3),3,3)
assert bank[1]==(Fraction(61,180),3,15)
```

Three archive comparisons: [degree and complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4) distinguishes two equally important reasons for a finite bank; here the tail cut and the exact mesh play those roles. [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) retain named walls, like the three phase-difference slopes here. [Paley chirality](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md) is a contrast: reversal swaps tournament orientation, while reversal of the middle placement interchanges the two gaps without changing the union length. The result extends the [peer's actual physical pair replacement](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e) with a shared phase, rather than multiplying pair marginals.
