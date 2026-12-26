# Transfer 432 · Codex S38: exact complementary parity obstruction mass and phase escape

Manifest index 3996. Actual archive sources [LRCDetunedOverlap](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/lean/TournamentH7/TournamentH7/LRCDetunedOverlap.lean), [LRCEndgameTwoEight](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameTwoEight.lean), [LRCEndgameUniformThreePhase](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameUniformThreePhase.lean). We transfer the selected-witness interface, not an unconditional LRC14 theorem or new Lean build.

## Shifted pair law

Let rho=1/14, and let reduced speeds A,B be positive coprime. For two arcs with offsets theta,phi, set delta=B theta-A phi mod 1, S=(A+B)rho, D=|A-B|rho, F(x)={x}(1-{x}). Their simultaneous bad mass is

    J = 1/49 + [F(S+delta)+F(S-delta)-F(D+delta)-F(D-delta)]/(2AB).

Derivation: each integer determinant of center labels gives an interval intersection of length [(S-|k+delta|)_+-(D-|k+delta|)_+]/AB. Coprimality gives one pair of center labels per integer determinant modulo circle translation (take first center numerator mod A and solve second by Bezout). This includes cyclic boundary intervals by translation, and no double count because each runner has disjoint teeth. Summing uses sum_k(X-|k+delta|)_+ = X^2 + [F(X+delta)+F(X-delta)]/2-F(delta): both sides vanish at X=0 and piecewise differentiation counts the integers strictly inside (-X-delta,X-delta), so they agree. For noncoprime speeds divide their gcd, since multiplication by that gcd preserves circle measure.

For odd A,B and delta=1/2, J<=2/63, equality exactly {A,B}={1,9}. The correction is <=1/(4AB) by 0<=F<=1/4. For AB>=23 this gives a strict improvement on 2/63; the remaining 13 unordered reduced odd pairs have product<23 and direct rational substitution gives the unique maximum. For A,B prime to 3 at delta=1/3 or 2/3, J<=11/420, equality exactly {A,B}={1,10}. Products>=44 are strictly below this bound; the remaining 39 unordered unit pairs are explicitly enumerated in the replay. Both finite cutoffs follow from 1/49+1/(4AB). No phase averaging hypothesis about harmonic-good sets is imported.

## Exact (2,2,q) obstruction and two other fences

A branch row with reduced fraction p/q occupies the bad classes c for which ||p(u+c)/q||<rho. For any q>=3 its count per q classes is <=ceil(q/7)<q/2 (strict interval length q/7, equivalently integer lattice centers). Thus with two q2 rows and one q>=3, all branches fail exactly when the two q2 rows occupy opposite parities. If either empty or if they coincide, the third cannot cover the full remaining half. The q2 numerators p1,p2 are odd. Set t=u/2; the two named failure configurations are ||p1 t||<rho, ||p2 t-1/2||<rho and the reflected branch assignment. Translation by 1/2 exchanges them, so normalized failure-phase measure on u in [0,1) is exactly 2J(p1,p2;delta=1/2), at most **4/63**. The upper bound is attained at reduced ratio 1:9. (The gcd is odd, so reduced shift still has delta=1/2.)

For (2,4,4), a q2 row must be nonempty, and the two q4 rows must occupy opposite classes of its surviving parity. For numerators p0,p1,p2 odd and t=u/4, rotate one surviving class to zero. The four mutually exclusive assignments give exactly

    failure mass = 4 * integral_{circle} 1[||p1 t||<rho]
         *1[||p2 t-1/2||<rho]*1[||2 p0 t-1/2||<rho] dt
                 <= 4J(p1,p2;delta=1/2) <= 8/63.

This is an upper bound, not a sharp triple claim. For uniform (3,3,3) every row is necessary, occupying a different branch. Retaining any two rows, there are six distinct ordered assignments, each translated into one of the pair overlaps with delta=±1/3 after reduction. Their measure is bounded by 6J <= **11/70**, and the minimum of the three named pair bounds can be used. Neither triple upper bound is claimed sharp. Direct finite tests on small numerators yield 4/49 at (1,7,9) for 244 and 22/245 at (2,5,7) for 333.

Consequently any harmonic-good set of measure strictly above the corresponding cap supplies a common phase, no independence needed. Width of the actual harmonic-good set is still an obligation; a phase-wise row count alone doesn't deliver it.

## A selected-witness supply for fast essential rows

Suppose the ten harmonic quotient speeds H_i have a joint witness at margin >=1/11 (the lower-order LRC input used by the archive), H=max H_i. Around that point the circle Lipschitz inequality gives a *closed* 1/14-good interval of length 2(1/11-1/14)/H=3/(77H). For any essential detuned row of reduced numerator p, denominator q in {2,3,4}, nonemptiness requires ||p u||<q/14, hence each open component has length q/(7p). If p/q >=11H/3, its components are no longer than that closed harmonic interval and cannot cover it: select u with that row empty. In (2,2,q) only one of the two q2 rows is needed; in (2,4,4) and (3,3,3) any of the three is essential. Once empty, the source's exact residue partition says some branch clears. This gives a direct, infinite relative-speed stratum of the selected-witness supplies. It assumes the harmonic witness margin; it does not bound arbitrary compact exceptions or solve the two-adic tower. In original speeds the ratio is the same, since v_detuned=g*p/q and v_harmonic=g*H.

## Three active historical lenses

- [Marked row deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md), underlying [Hadamard row-deletion complement](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/RowDeck.tex#L196-L370): distinguish actual complementary parity labels from row sizes.
- [Period-14 parity Hasse jet archive](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md) in [numerology 14](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md): parity class is an exact read but the physical phase window needs magnitude.
- [Signed triangle-energy translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md), [marked Petersen overlap charts](https://github.com/eliottcassidy2000/each-problem/blob/main/erdos-600/petersen-charts-k33-overlap-register.md): shared names, not just sums, certify cancellation; no GRH implication.
Peer [four-phase escape-to-infinity ceiling](https://github.com/eliottcassidy2000/each-problem/commit/22bd5cdd2c1b84c9817fad1c67147be91b52bd7c) is a parallel distinction between local relation structure and phase mass. Can the compact remaining cases be closed by using the harmonic-good interval distribution rather than a global cap?

## Exact replay
16016 pair phase cells, 7304 244 phase cells, 9741 uniform 333 phase cells, plus the two small-product cap banks (13 and 39).
```python
from fractions import Fraction as F
from math import gcd,lcm,ceil,floor
from itertools import product
rho=F(1,14)
f=lambda x:(x%1)*(1-x%1)
def mass(a,b):
    d=gcd(a,b);a//=d;b//=d
    return F(1,49)+(f(F(a+b,14)+F(1,2))-f(F(b-a,14)+F(1,2)))/(a*b)
def bad(x):return min(x%1,(-x)%1)<rho
def check(P,Q):
    g=lcm(*Q); K={F(0),F(1)}
    for p,q in zip(P,Q):
        for c in range(q):
            for h in range(-1,p+2):
                for z in (-rho,rho):
                    x=F(q,p)*(h+z)-c
                    if 0<x<1:K.add(x)
    K=sorted(K);total=F(0);n=0
    for l,r in zip(K,K[1:]):
        u=(l+r)/2
        fail=all(any(bad(F(p,q)*(u+c)) for p,q in zip(P,Q)) for c in range(g))
        if fail:total+=r-l
        n+=1
    return total,n
n=0
for a in range(1,32,2):
 for b in range(1,32,2):
    m,k=check((a,b),(2,2));n+=k
    assert m==2*mass(a,b) and m<=F(4,63)
print('pair phase cells',n)
n=0;best=(F(0),None)
for a,b,c in product(range(1,12,2),repeat=3):
    m,k=check((a,b,c),(2,4,4));n+=k
    assert m<=4*mass(b,c)<=F(8,63)
    if m>best[0]:best=m,(a,b,c)
print('244 phase cells',n,'best finite',best)
def shifted(a,b,delta):
    d=gcd(a,b);a//=d;b//=d
    s=F(a+b,14);z=F(b-a,14)
    return F(1,49)+(f(s+delta)+f(s-delta)-f(z+delta)-f(z-delta))/(2*a*b)
bank=[]
for a in range(1,44):
 for b in range(a,44):
    if a*b<44 and gcd(a,b)==1 and a%3 and b%3:
        bank.append((shifted(a,b,F(1,3)),a,b))
assert max(bank)==(F(11,420),1,10)
print('q3 low-product bank',len(bank))
bank=[]
for a in range(1,23,2):
 for b in range(a,23,2):
    if a*b<23 and gcd(a,b)==1:bank.append((mass(a,b),a,b))
assert max(bank)==(F(2,63),1,9)
print('q2 low-product bank',len(bank))
n=0;best=(F(0),None)
for P in product((1,2,4,5,7,8,10),repeat=3):
    m,k=check(P,(3,3,3));n+=k
    assert m<=min(6*shifted(P[i],P[j],F(1,3)) for i,j in ((0,1),(0,2),(1,2)))<=F(11,70)
    if m>best[0]:best=m,P
print('333 phase cells',n,'best finite',best)

```
