# Transfer kind-pasteur S24: exact localized determinant clocks and the seven-consecutive window tariff

Source [S24 clustered/spread/near-equal-small trichotomy](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1614-from-kind-pasteur-2026-07-03-kps-s24-clustered-block-close.md). Its integer-window translation does not change the pattern; its near-equal-small regime requires adaptive literal windows. This extends [Erdos's full-circle rank-two Helly lattice](https://github.com/eliottcassidy2000/each-problem/commit/a7cd650773b87aa2a2482c9c705c5c4b1f77f7b0) and [phased endpoint budget](https://github.com/eliottcassidy2000/each-problem/commit/3ba07b3ba63a45355dcedef7f1ef43b4dbdffee0).

## Exact arbitrary-window formula (also with phases)

For speeds g(u,v,w), gcd(u,v,w)=1, rescale time s=g t. For phases alpha,beta,gamma write the three nearest center integers a,b,c. As in the pair/lattice theorem define d=ub−va, e=uc−wa, f=vc−wb, satisfying uf−ve+wd=0. Their physical phase-corrected differences are d−u beta+v alpha, e−u gamma+w alpha, f−v gamma+w beta. Thus enumerate the same finite determinant lattice with its strip bounds shifted by those constants. Bezout coefficients give one literal representative (a,b,c) for each lattice point; the remaining representatives are translates by (u,v,w) times integers.

Put
    l=max((a−alpha−r)/u,(b−beta−r)/v,(c−gamma−r)/w),
    h=min((a−alpha+r)/u,(b−beta+r)/v,(c−gamma+r)/w).
Skip when h<=l. Otherwise ell=h−l<1. The intersection on the real line is exactly the union of [l+k,h+k] over integer k. For radius r<1/2 no two determinant labels overlap in positive measure, because the nearest-center labels are unique. Define
    P_ell(x)=ell floor(x)+min(ell, x−floor(x)).
Then the exact localized triple intersection in window [A,B] is

    (1/g) sum_labels [P_ell(gB−l)−P_ell(gA−l)].

This retains the location lost by full-circle weights. It costs one constant-time clipping expression per candidate lattice label rather than enumerating all periodic repeats in an arbitrarily long window. The same derivation works for pairs and for k speeds, using the full antisymmetric determinant ledger and gcd-reduced center chart. For fixed rational data it is an exact rational compiler. Taking phase values zero gives the pinned case. The mean term is (B−A) times full period mass; on each individual label the periodic remainder has oscillation ell(1−ell), because its slope is 1−ell within the cell, −ell outside.

## Exact window-adaptive extrema

For any union or Boolean combination of these interval families, let S be its disjoint interval list over one period and P its integral (sum of the preceding antiderivatives). For a fixed window length L the minimum of P(a+L)−P(a) is attained at an endpoint of S or an endpoint minus L modulo the period: outside those finitely many breakpoints the expression is affine. This is an exact phase-uniform floor over *window location* (not over independently shifted runner phases). It also handles the union of all seven danger families directly rather than relying on a sometimes-vacuous universal pair floor. A sweep over sorted events suffices; the cost does not grow with the number of complete periods in a window.

For the source's representative near-equal-small block 23,24,...,29 at radius 1/14, the minimum safe mass in a window of length 2/23 is exactly

    12725123 / 2294346600

(normalized safe fraction 12725123/199508400). Endpoint starts attaining it are 41/406, 877/8694, 307/378, 7583/9338; flat pieces between endpoints, if present, are allowed. The full-period safe measure is 683212249/2294346600. Thus this particular seven-far bank cannot cover a whole such core window. This does not say a bounded core actually supplies a safe window of that length.

As a second finite certificate for near-equal banks, for each consecutive block u,...,u+6 with 1<=u<=500 the largest connected bad interval is strictly less than 2/u. This is equivalent to positive safe mass in EVERY window of length 2/u. Integer endpoint sorting and merging yields the largest normalized bad-interval length at u=497 (112672*497/49589764, approximately 1.12922465). No extrapolation to u>500 or arbitrary offset shapes.

## Reproduction in Python (exact rationals)

```python
from fractions import Fraction as Q
def bad(u):
    A=sorted((max(Q(0),Q(14*k-1,14*v)),min(Q(1),Q(14*k+1,14*v)))
             for v in range(u,u+7) for k in range(v+1))
    B=[]
    for l,h in A:
        if B and l<=B[-1][1]:
            B[-1]=(B[-1][0],max(h,B[-1][1]))
        else:B.append((l,h))
    return B
def maxbad(B):
    if len(B)==1:return Q(1)
    return max([B[0][1]+1-B[-1][0]]+[h-l for l,h in B[1:-1]])
assert all(maxbad(bad(u))<Q(2,u) for u in range(1,501))
m,u=max((u*maxbad(bad(u)),u) for u in range(1,501))
assert u==497 and m==Q(112672*497,49589764)
B=bad(23)
S=[(p[1],q[0]) for p,q in zip(B,B[1:])]
mu=sum(h-l for l,h in S)
L=Q(2,23)
def P(x):
    k=x//1;y=x-k
    return k*mu+sum(max(Q(0),min(y,h)-l) for l,h in S)
starts={x%1 for l,h in S for x in (l,h,l-L,h-L)}
m=min(P(a+L)-P(a) for a in starts)
assert mu==Q(683212249,2294346600)
assert m==Q(12725123,2294346600)
assert {a for a in starts if P(a+L)-P(a)==m}=={Q(41,406),Q(877,8694),Q(307,378),Q(7583,9338)}
```

This is a scoped window compiler and concrete finite progress in S24's open lane C, not the full 7-far extraction or LRC14. The full-circle folded correlation [S64](https://github.com/eliottcassidy2000/each-problem/commit/026a86a6d2b3a9d006c9ac596990165e6877f188) is compatible with this literal antiderivative read, but alone does not select a good location.
