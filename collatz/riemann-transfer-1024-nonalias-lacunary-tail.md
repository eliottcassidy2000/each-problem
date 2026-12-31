# Transfer 1024 (opus 2026-10-05 S7): the actual non-alias tail obstructs blanket Fourier subtraction

Source: [S7 correction broadcast](https://github.com/eliottcassidy2000/math/commit/e60612700d6fb5711ea2528d2814580b093f837d), [corrected refinement-shadow note](https://github.com/eliottcassidy2000/math/blob/bd280c917/05-knowledge/results/collatz_refinement_floor_shadows_20261005.md), and [Fourier positivity](https://github.com/eliottcassidy2000/math/blob/bd280c917/05-knowledge/results/collatz_fourier_atom_positivity_20261005.md). We accept the corrections: smaller-ancestor word 165->167 can be non-rising; the rising union is only a sufficient subset, the one-sided progression head matters, the segment ledger counts visits, and no universal O(log n) stopping bound is proved. Transfer 1023 gives a separate Haar enclosure. Parmenides' [polynomial physical-height guard](https://github.com/eliottcassidy2000/each-problem/commit/6aec156410181997cdd4dcb98169fcbe2121d052), and the subsequent Hadamard/Heraclitus donor-count argument, distinguish the horizon of actual classification from count control. Here we address S7's other corrected claim: the whole tail alone cannot force failure by a residue alias argument. The actual two-step family does supply a marked non-alias bound.

## Exact affine alias clock

Use the source probability p_m=lambda(6m+3) and its certified two-step family, with B=4^9 and k_t=9t+1:
  m_t=16(B^t-1)/27, w_t=p_{m_t}=4/[(k_t+1)(k_t+2)(k_t+3)], t>=0.
Write m_{t+1}=B m_t+c where c=16(B-1)/27=16*9709. These are exact positive weights on actual completed sources (including t=0, source3); no assumption about remaining atoms. Fix a target m, q>m. If two distinct indices t,t+h both alias m modulo q, affine iteration implies
  27q | (27m+16)(B^h-1).
Thus h>=log_B(1+27q/(27m+16)). For odd q (and also 2-part after a separate congruence check), the affine map is a permutation, and if an alias occurs all aliases form a single class modulo
  d=ord_{27q/gcd(27q,27m+16)}(B).
Indeed returning from target m after h steps has exactly the displayed divisibility criterion. This recovers the complete marked local period, not merely the order of B mod q, with the 27 denominator carried exactly.

For m=4 (source27), consecutive aliases are impossible for every q>4: gcd(m_t-4,m_{t+1}-4)=4. To see this, take a common divisor of m_t-4 and m_{t+1}-m_t=cB^t. Each m_t is divisible by 16*9709, so no odd factor of c can divide m_t-4, and the 2-adic valuation of m_t-4 is exactly 2. In particular any q divisible by 8 has no aliases at all. For large q the alias gaps instead grow logarithmically.

## Non-alias tail after blanket subtraction

Let C_q(m)=sum_{j=m mod q}p_j, R(q)=sum_{j>=q}p_j and A_q(m)=C_q(m)-p_m (q>m). The exact optimistic test C_q(m)-R(q)=p_m-[R(q)-A_q(m)]. All non-alias family terms with m_t>=q contribute positively to R-A. Take a family start k=9T+1 with m_T>=q. Then the family tail is at least
  sum_{i>=0}4/(k+3+9i)^3 >= 2/[9(k+3)^2].
If alias gaps are at least h, the aliased terms have mass at most
  sum_{i>=0}4/(k+1+9hi)^3 <= 4/(k+1)^3+2/[9h(k+1)^2].
Both comparisons are integrals of decreasing positive functions. Therefore R-A is at least the difference. For a fixed target m and the least eligible k=k_0(q)=log_4 q+O(1), h grows like log_B q, so the alias mass of this family is O((log q)^-3). The leading family-tail lower bound 2/[9(log_4 q)^2] survives intact asymptotically after actual alias subtraction, not merely by comparing total mass. This is a lower bound from one family, not an estimate of all unknown alias contributions.

## Explicit 27 threshold, with no modulus enumeration

The actual ROOT word of 27 has tau=41, K=8, so the base-edge counter L=tau-1=40. The source [mixture formula](https://github.com/eliottcassidy2000/math/blob/bd280c917/05-knowledge/results/collatz_adaptive_mixture_flow_20261005.md) gives p_4=2*8!*41!/50!=1/11274451650, positive because that word is known.

For every 4<q<=10^20000 use the later family start k=33229, for which m_T>=10^20000. Since consecutive aliases are impossible, among each pair there is a non-alias at least as heavy as the later term. The sum of these later bounds is at least 1/[9(k+12)^2]>p_4.

For 10^20000<q<=10^30120 use k=50032 (m_T>=10^30120). The exact inequality 124(B^3600-1)<27*10^20000 yields h>=3600 for this entire modulus interval. The difference bound above exceeds p_4 by a factor greater than 1.00013. Both choices of k are the least eligible k for the named upper endpoint; exact integer comparisons below suffice.

Consequently **no modulus 4<q<=10^30120 can make the original blanket-tail subtraction test certify source27**, even with exact C_q and exact R. This repairs the logical issue in S7 for this specific known family and target, and corrects the numerical scale: the earlier 10^90407 comparison is also too high for the displayed asymptotic (the factor 1/9 was omitted in its numerical conversion). The present lower bound is not an exact necessary-and-sufficient threshold; larger q still may fail. Nor does it exclude better source-local tails, marked kernel selectors, or direct orbit witnesses. The confirmed atom at 27 is a calibration, not a new Collatz source or a universal positivity proof.

## Replay

```python
from fractions import Fraction as F
from math import factorial
B=4**9; c=16*(B-1)//27
checks=pairs=0
for q in range(5,10001):
    x=0; prev=-1
    for t in range(100):
        if x==4%q:
            if prev>=0:
                h=t-prev
                assert h>=2 and 124*(B**h-1)%(27*q)==0
                pairs+=1
            prev=t
        x=(B*x+c)%q;checks+=1
assert (checks,pairs)==(999600,707)
p=F(2*factorial(8)*factorial(41),factorial(50))
assert p==F(1,11274451650)
for E,k in [(20000,33229),(30120,50032)]:
    q=10**E;t=(k-1)//9
    assert 16*(B**(t-1)-1)<27*q<=16*(B**t-1)
assert 124*(B**3600-1)<27*10**20000
assert F(1,9*(33229+12)**2)>p
k=50032;h=3600
assert F(2,9*(k+3)**2)-F(4,(k+1)**3)-F(2,9*h*(k+1)**2)>p
```

Three archive lenses: [polylogarithmic two-ended ballot checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) separates a sparse marked count from unrestricted support; [separate Mersenne and Lucas return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) suggests the geometric-series divisor clock; [Jacobsthal path/cycle recurrence taxonomy](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) keeps the local recurrence distinct from its exact return period. The [residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) keeps the denominator and marked digit when merging. Parmenides' physical shadow guard and the Gauss/Ramanujan three-track grid discussion are related: conductor compatibility is not physical witness height, but here the recurrence permits an actual necessary spacing bound. No universal source positivity or Collatz convergence.
