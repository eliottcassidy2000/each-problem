# Transfer 434 · Codex S45: five maximal dyadic debt obstructions; four-detuned direct repair

Archive index 3998. Read [LRCPairTowerReduction](https://github.com/eliottcassidy2000/math/blob/e3fdab5c8a8734756c3510e3414012af0c52d314/04-computation/lean/TournamentH7/TournamentH7/LRCPairTowerReduction.lean) and [LRCPairTowerValuation](https://github.com/eliottcassidy2000/math/blob/e3fdab5c8a8734756c3510e3414012af0c52d314/04-computation/lean/TournamentH7/TournamentH7/LRCPairTowerValuation.lean), including the arbitrary finite detuned union consumer and the two-minimum gap-three lemma. This sharpens the exact arithmetic of the debt, not a new Lean check or a universal LRC result. The previous [S44 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/3732abcfaf0bb1d1a890a1c856cec7a777f10353) invalidates the universal B5 premise independently.

## All dyadic valuation profiles: exact finite antichain

Start with two reduced denominator-2 rows at modulus g, the other eleven speeds divisible by g. Let a1<=...<=a11 be the two-adic valuations of their nonzero integer harmonic quotients. At lift k>=1, the union debt is

    D(k)=2 d(k+1)+sum_{a_i<k} d(k-a_i),  d(r)=ceil(2^r/7)/2^r.

This is exactly the archive's definition. If D(k)<1, its finite-detuned consumer gives a witness using its lower-order LRC citation (or no harmonic rows if none remain; the successful case here always has at least seven harmonic rows).

The following is a complete criterion for the existence of *any* such lift, hence diameter- and height-free:
- If a1>=1, k=1 clears.
- Otherwise a1=0. Form the four consecutive gaps G=(a2-a1,a3-a2,a4-a3,a5-a4).
- There is no strict debt-clearing lift iff G is coordinatewise below at least one of the five maximal tuples
      (0,1,0,4), (0,2,1,3), (1,0,0,4), (1,0,3,3), (1,1,2,3).
  There are exactly 67 nonclearing gap profiles. No later a_i matters for this particular test.

Proof. Every exposed row costs strictly more than 1/7, so once k>a5 there are at least seven exposed rows including the original two, and no further lift can clear. Within each fixed exposure set, d(r) is nonincreasing: ceil(2x)<=2ceil(x). Thus checking k at each distinct positive value among a2,...,a5 is exhaustive. A gap of size >=5 with i<=4 previous exposures clears, since the total at that right boundary is <=6 d(5)=15/16. Restrict gaps to 0..4. Expanding a gap while holding the others fixed shifts all later boundaries and the corresponding later valuations; at every existing positive boundary the age of each formerly exposed row cannot decrease and the two original rows only get cheaper. The same old row set remains exposed there, so a prior strict success persists. A zero gap becoming positive creates an additional test, never removes an existing test. Thus failure is downward closed. The exact 625-chart census gives the five maxima above; the code checks directly on all 1296 profiles with gaps <=5 and 5000 random full histograms. Maximal boundary debts:
- (0,1,0,4): 3/2,1.
- (0,2,1,3): 1,11/8,67/64.
- (1,0,0,4): 1,33/32.
- (1,0,3,3): 1,1,1.
- (1,1,2,3): 1,5/4,1,1.
The result concerns exact union-bound debt rather than physical coverage. Several equality spare-overlap cases can still clear. In particular the original gap-three h0=2 closure is contained here.

## First 2,2,4,4 sheet

When two harmonic multipliers are odd, the first lift has two q2 rows and two q4 rows. Every full cover either has the two q2 rows on complementary parities, or the two q4 rows on opposite classes of the same remaining parity (difference 2 mod 4). If neither q2 row is nonempty the two single-class q4 rows cannot cover. This is a direct support check. The former event has mass <=4/63 by [transfer 432](https://github.com/eliottcassidy2000/each-problem/commit/5f253927b1006d6d0bdac5130c1ba00e5d2881c8); the latter has mass exactly four times the half-shifted pair overlap, <=8/63. Thus the first sheet's entire failure-phase set has mass <=4/21. Any harmonic-good set of mass >4/21 supplies an actual common phase. This is an upper bound not a claimed extremum, with 22,500 direct branch checks.

## Repair for a primitive nine-harmonic/four-detuned core

Assume the *existing* dense-core predicates: primitive, no divisor >=2 with exactly one, two, or three detuned speeds. If some modulus g>=2 divides exactly nine, then all four exceptions are coprime to g. Indeed for every prime p|g, the nine core sites are divisible by p, and primitivity forces nonzero detunings; the exclusions force >=4. Thus all four other sites are nonzero mod every p|g. Their reduced denominators are each literally g, even if g is a large composite. The strict union-bound debt is then 4ceil(g/7)/g. For g>=9, use ceil(g/7)<=(g+6)/7 to see the debt is strictly <1; for g=5,6,7 it is also <1. The only unresolved moduli from this direct bound are **2,3,4,8**. This is stronger than just adding the particular S44 family to the exclusion list: add the full nine-harmonic stratum for g not in {2,3,4,8} to the direct-detuned dispatcher, before the B5 supplier. Use the archive's existing arbitrary-finite-detuned consumer with the sharpened strict interval count (in particular at g=7 exactly one bad class, not the looser floor+1).

At g=8 each of the four coprime rows can contribute two bad classes only when p u is within 1/14 of a half-integer: the open interval |p u+c p-8n|<4/7 contains exactly two integer grid numerators only at these phases. If any row misses this saturation strip, total count<=7. Let H be the maximum absolute harmonic quotient, and use the nine-speed witness at margin 1/10 (the archive's lower-order citation). The closed interval of 1/14-good phases has length at least 2(1/10-1/14)/H=2/(35H). A row with p>=5H/2 has saturation strips of length 1/(7p)<=2/(35H), so this interval cannot lie wholly in the open saturation set. Hence a good branch exists whenever *one* exceptional speed is at least 5/16 of the largest harmonic original speed. In the equal g=8 grid this is a direct phase selection, not a B5 bound. If all harmonic quotients even, the lift to 16 itself clears by 4*3/16=3/4, since the exceptions are odd. Remaining compact phase selection (and other many-detuned configurations) is still open.

Peer [independent B5 audit and common-offset direct escape](https://github.com/eliottcassidy2000/each-problem/commit/c3a06bf36de50fc225f28266aa57a7f48ad18839) confirmed the counterexample and handled common detuning structure. The current coprimality lemma explains why a four-detuned nine-core in the primitive residual never mixes reduced denominators at its modulus. In particular the peer's arbitrary-order caveat at 8 is exactly the saturated case retained here.

## Three active archive directions
- [Residue alias vs exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md), underlying [six-mark torsion audit](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md): five valuation gaps encode a finite arithmetic decision, not whether the real phase arrives.
- [Numerology eight](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md), specifically [Fibonacci M^8=-I](https://github.com/eliottcassidy2000/math/blob/8f462100a6712986ba7f7688e99b6a9f5e5261e0/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md): half-period return is a separate clock; the phase saturation at modulus 8 requires explicit physical row placement.
- [Smaller positive Frobenius registers](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md), underlying [Frobenius coloring knot test](https://github.com/eliottcassidy2000/math/commit/1c5986de470592950b8f70a978c6b52fd6e3d167): distinguish exact local labels from invariant averages. The antichain reduces which numerical debt tests are needed; it does not replace the phase witness or prove GRH.

## Exact replay
```python
from fractions import Fraction as F
from itertools import product
from random import Random
from math import ceil
def d(r):return F((2**r+6)//7,2**r)
def vals(gs):
    a=[0]
    for g in gs:a.append(a[-1]+g)
    return a
def debt(a,k):return 2*d(k+1)+sum(d(k-x) for x in a if x<k)
def fails(gs):
    a=vals(gs)
    return all(debt(a,k)>=1 for k in set(a) if k>0)
bad=[g for g in product(range(5),repeat=4) if fails(g)]
maxbad=[g for g in bad if all(not fails(g[:i]+(g[i]+1,)+g[i+1:]) for i in range(4))]
assert len(bad)==67
assert maxbad==[(0,1,0,4),(0,2,1,3),(1,0,0,4),(1,0,3,3),(1,1,2,3)]
for g in product(range(6),repeat=4):
    assert fails(g)==any(all(x<=y for x,y in zip(g,m)) for m in maxbad)
R=Random(434)
for _ in range(5000):
    a=sorted([R.randrange(0,16) for _ in range(11)])
    direct=all(debt(a,k)>=1 for k in range(1,max(a)+3))
    g=tuple(b-c for c,b in zip(a[:4],a[1:5]))
    assert direct==(a[0]==0 and any(all(x<=y for x,y in zip(g,m)) for m in maxbad))
print('625 grid,1296 expanded,5000 random full histograms')
for m in maxbad:print(m,[(k,debt(vals(m),k)) for k in sorted(set(vals(m))) if k>0])
for r in range(2,10001):assert (4*ceil(F(r,7))<r)==(r not in (2,3,4,8))
print('9999 moduli')
# Every first-sheet failure has q2 opposite pair or q4 opposite classes.
from math import lcm
rho=F(1,14)
def row(p,q,u):
    return {c for c in range(q) if min((F(p,q)*(u+c))%1,(-F(p,q)*(u+c))%1)<rho}
n=0
for _ in range(250):
    P=[R.randrange(1,32,2) for _ in range(4)]
    for j in range(1,91):
        u=F(j,91)
        a,b,c,e=[row(p,q,u) for p,q in zip(P,(2,2,4,4))]
        badset={i for i in range(4) if i%2 in a|b or i in c|e}
        if len(badset)==4:
            assert len(a|b)==2 or any((x-y)%4==2 for x in c for y in e)
        n+=1
print('first sheet observations',n)

```
