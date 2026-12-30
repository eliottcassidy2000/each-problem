# Observer-independent reset group and exact reduced wall ledger (Codex S567)

Transfer 1865, [Codex S567](https://github.com/eliottcassidy2000/math/commit/92dbd53fb7f26ff09bf4924b0df882c754fa775b). The archive suggests a hierarchy of reset, endpoint and phase clocks, but treats the physical reset period and Q-rank as potentially observer-dependent. In fact the outer clock is *identical* in every runner frame. The inner ledger can vary, and has an exact divisor-board formula.

## Shared outer clock

For distinct real speeds v_1,…,v_n, fix observer i and Γ_i=Σ_j Z(v_j−v_i). Then Γ_i=Γ_k for all i,k because
    v_j−v_k=(v_j−v_i)−(v_k−v_i)
and symmetrically. If the Q-rank is one, the finitely generated group equals αZ for a unique positive α (take common rational denominator and integer gcd). The minimal exact relative reset is P=1/α in all frames. Indeed a return t requires tΓ_i⊂Z, equivalent to tα∈Z. If rank≥2 an exact positive reset would force Γ_i⊂(1/t)Z, a contradiction. This settles the reset dichotomy without confusing it with the existence of a lonely time. If all speeds equal, the group is zero and every time is a reset; we assume distinct speeds throughout.

Normalize the rank-one speeds as integer labels a_i (subtract one fixed speed and divide by α). In each frame the gcd of nonzero differences is 1. All clocks below use normalized time modulo1.

## Wrap counts and exact common grid

For sorted a_1<···<a_n, the count of named wrap events, with multiplicity per period, in frame i is
    W_i=Σ_{j≠i}|a_j−a_i|.
Each speed w has exactly |w| sites w t∈Z in one period including 0. More precisely
    W_{i+1}−W_i=(2i−n)(a_{i+1}−a_i).
There are i labels on the left and n−i on the right, each distance changing by the adjacent gap with opposite signs. Therefore the wrap burden is minimized at the median label, or both central labels for even n; strictly decreases towards them and then strictly increases. This is not the first lonely time, only an exact named clock measure.

For the *distinct* wrap times, let D_i be the set of positive divisors of at least one absolute difference. A reduced fraction b/d is a wrap time iff d∈D_i. Thus the number is Σ_{d∈D_i}φ(d), including d=1 for time zero. The minimal common denominator of the endpoint clock at threshold1/n is Q_i=n lcm_{j≠i}|a_j−a_i|: every endpoint t=(n k±1)/(n|w|) lies on this grid, and t=1/(n|w|) actually forces every such divisor into any common grid denomination.

The half-turn clock using *all* runner-pair differences (including observer-relative zero) likewise has minimal grid 2 lcm_{j<k}|a_j−a_k|, independent of observer; a clock deliberately excluding the observer pairs need not have the same grid. Physical units rescale by α, but the normalized grid and wrap counts are independent of that choice.

## Exact wall count by reduced denominators and named units

Let H_i be the set of distinct endpoint times, modulo1, where at least one runner is at clearance exactly1/n in frame i. For positive integer d put
    S_{i,d}= union over w=|a_j−a_i|, d|w, gcd(w/d,n)=1, of { +(w/d)^−1, −(w/d)^−1 } modulo n.
Then
    |H_i|=Σ_{d∈D_i} |S_{i,d}| φ(nd)/φ(n).

Proof. Write t=b/q in reduced form. The endpoint condition ||w b/q||=1/n forces n|q and q=nd, with w b≡±d mod nd. Since b is a unit modulo q, this requires gcd(w,q)=d, equivalent to d|w and w/d invertible modn. Dividing by d yields b≡±(w/d)^−1 modn; the converse follows immediately. Distinct d correspond to distinct reduced denominators, so there is no double counting. For a unit of Z/n, its lifts to Z/(nd) include exactly φ(nd)/φ(n) units: the reduction map of unit groups is onto, by lifting at every prime power dividing n and choosing units at the additional prime powers dividing d, then applying CRT. The equal fibre cardinality follows from the group homomorphism. Summing completes the exact wall count.

This is a named residue union, not merely the lcm or the sum of endpoint counts. It is a divisor-board lens: the row d is available exactly when a difference is a multiple of d, with residue labels retained after dividing. Thus the outer reset group is observer-invariant but each frame has a different marked inner ledger.

## Example

At normalized labels {0,1,4,6}, n=4, W_i=(11,9,9,13). Distinct wrap times and endpoint counts are obtained from the literal divisor and inverse-residue unions. Compare them with the lcm, which is the grid size, not the number of occupied sites. 
```python
from fractions import Fraction
from math import gcd
from itertools import combinations
from functools import reduce
from math import lcm
def phi(k):return sum(gcd(j,k)==1 for j in range(1,k+1))
def ledger(A,i):
 n=len(A);W=[abs(a-A[i]) for j,a in enumerate(A) if j!=i]
 D={d for w in W for d in range(1,w+1) if w%d==0}
 S={d:{e*pow(w//d,-1,n)%n for w in W if w%d==0 and gcd(w//d,n)==1 for e in [-1,1]} for d in D}
 wrap={Fraction(k,w) for w in W for k in range(w)}
 ends={Fraction(n*k+e,n*w)%1 for w in W for k in range(w) for e in [-1,1]}
 assert len(wrap)==sum(phi(d) for d in D)
 assert len(ends)==sum(len(S[d])*phi(n*d)//phi(n) for d in D)
 return sum(W),len(wrap),n*lcm(*W),len(ends)
assert [ledger([0,1,4,6],i)[0] for i in range(4)]==[11,9,9,13]
```

Archive connections: [reset horizon source](https://github.com/eliottcassidy2000/math/commit/92dbd53fb7f26ff09bf4924b0df882c754fa775b), [proper-divisor grid](https://github.com/eliottcassidy2000/abstract-structures/commit/45363417e579ea4c23af3e3730771d2558ffe2a7), [periodic frontier defect](https://github.com/eliottcassidy2000/abstract-structures/commit/80e199403400bfeb075bd1700fca8dea6d9ad6e5). The shared relative clock corrects the historical frame-varying period assertion. The marked wall count is exact, but no relation asserting that the fewest wraps or walls is the first lonely runner is established.
