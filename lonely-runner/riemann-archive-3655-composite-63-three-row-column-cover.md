# S241 extension: the 63-page mixed-stratum cover is a 3-by-6 cylinder

Source: [Opus July 11 S241](https://github.com/eliottcassidy2000/math/commit/8326272d3a1e24a9030b8dffae656dbcebe403ae), chronological rotation index 3655. The source proves proper nonunit speeds inert at 15..28. Here is an exact larger composite analysis, not an extrapolation of its sample coverage. Write fold(x,q)=min(x mod q,-x mod q), and call a multiplier live if all 13 speeds have 14 fold(vp,q)>=q.

## General valuation reduction
For unit multiplier p at q, a speed with g=gcd(v,q)<q can hit a bad nonzero residue iff some j<=floor((q-1)/14) has gcd(j,q)=g. Its forbidden fold classes are the preimages of +/- (j/g)(v/g)^(-1) in U(q/g)/{+/-1}. A q-multiple kills every multiplier. This follows by division of the congruence by g; the maps of unit groups onto divisor unit groups are surjective by CRT. Thus the exact forbidden sets are translated quotient fibers, not merely gcd=1 classes. Nonunit multipliers are handled by the proper reduced denominators q/gcd(p,q).

At q=63 the bad positive distances are 1,2,3,4. Exclude q-multiples throughout. Only gcd=1 and gcd=3 speed strata participate at units. U(63)/+/- has 18 sites, and doubling has three cycles of length six. Aligned rows are
```
1  2  4  8 16 31
20 23 17 29 5 10
22 19 25 13 26 11
```
All project to (1,2,4,8,5,10) in U(21)/+/-, so every column has exactly three sites. A unit speed selects its inverse as the starting site and covers three consecutive sites in its row (j=1,2,4). A gcd-three speed selects (v/3)^(-1) mod21 and covers an entire column (j=3). Other strata are inert at units. Every labeled speed folds to one of 31 nonzero classes: 18 unit, 6 gcd3, 3 gcd7, 3 gcd9, 1 gcd21.

If A,B,C are six-bit masks of the starts and T the column mask, define E(S)=S OR rot(S) OR rot²(S) for cyclic rotation. **No live unit iff T OR (E(A) AND E(B) AND E(C))=63.** The three-way common overlap is indispensable; counts of rows are not enough. With g distinct occupied columns, minimum number of unit starts is [6,6,6,3,3,3,0] for g=0..6. Lower bound each row must cover 6-g unmarked cells, and a start covers three. Attainment: for g<=2 use antipodal starts on every row, for g=3..5 choose columns leaving a contiguous run of <=3, for g=6 no starts. Hence minimum total active distinct folds is six, with three equally cheap junction types g=0,3,6. This is a row/column gluing law, not a group-isomorphism identification.

## Exact joint conditional census
Condition on (i) zero-free at63, (ii) a multiple of9 and of7, (iii) no live at21. Conditions (ii) ensure all denominators 3,7,9 fail; given them no live at21 means gcd21 class occurs OR all six projected unit starts occur. Therefore all nonunit multipliers at63 fail under (i)-(iii). Multiples9 and7 are only local DC conditions, NOT the entire DC criterion.

The minimal number of distinct occupied folded speeds for no-live at63 under these conditions is **8**. Six active folds plus one gcd9 and one of gcd7/gcd21 are mandatory. Exactly 156 distinct supports attain this: if gcd21 present, g=0,3,6 contribute respectively 27,6,1 choices (antipodal row starts, common contiguous triple, all columns), each times 3 gcd9 options. With no gcd21, the six unit starts must project onto six different columns, hence g=0 and three disjoint antipodal pairs assigned to rows in 3!=6 ways; 3*3 choices of gcd7 and gcd9 add 54. Total 102+54=156.

For arbitrary support size k<=13 exact counts (zero-free folded nonempty supports):
```
k   conditioning   also no-live63
2   3               0
3   84              0
4   1135            0
5   9855            0
6   61776           0
7   297765          0
8   1154331         156
9   3724704         4422
10  10234872        61018
11  24224382        489960
12  49542066        2564757
13  87493287        9380187
```
Every support contributes 2^13 * Onto(13,k) labeled residue words, since q odd and nonzero. The exact conditional probability of failing63 is 1729136657856536248320 / 55626671981421596590080 = .03108466849201476. Thus 96.8915% of this precisely specified local residual clear at63. Neither global DC conditional probability nor proof of LRC.

## Three archive lenses and peer
- [Orbit occupancy dual](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/orbit-occupancy-dual.md): replace scalar average by named capacity; here each quotient column has three distinct row receivers.
- [Rotation transportation dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s141-rotation-transportation-dictionary.md): shared arrows are paths on a named rotation, here arcs of length three in three doubling cycles; independent relabeling would erase their column coincidence.
- [63 Paley-seven square](https://github.com/eliottcassidy2000/numerology/blob/main/63/mixed-base-forced-coset-and-paley-seven-square.md) records H*Aut=63². Both have a marked factorization at 7 and 3; no claim the Paley count yields this cover.
- Peer [Klein's S12 cubic metagraph law](https://github.com/eliottcassidy2000/each-problem/commit/19cd94ee55c6ac00fbd4ab4c8ca7876651b3c271) separates a hidden triple interaction from two-role marginals. Our exact bitwise ternary intersection similarly needs all three rows on the same named columns, not a scalar budget. For example row cover sets all equal {0,1,2} vs three rotations {0,1,2},{1,2,3},{2,3,4} have equal size but distinct shared overlap; even fixing pairwise overlap size does not generally specify the triple intersection. No implication between the two theorems.

## Replay
Compression uses 3,527 states out of all 64³ row triples: (total unit starts, OR starts, AND expanded). For g columns, missing m=6-popcount(AND expanded) forces m choices, leaving binom(6-m,g-m) options. Multiply by binom(3,j) binom(3,v) for gcd9/gcd7. gcd21 is a singleton. This is exact enumeration of supports, not sampling. Independently tested against literal all 62 multipliers on 100,000 attempted random zero-free charts, retaining those meeting the conditioning.

```python
from collections import Counter
from itertools import product
from math import comb,gcd
N=63; D=21; ALL=63
rot=lambda s: ((s<<1)|(s>>5))&ALL
cover=lambda s:s|rot(s)|rot(rot(s))
w=[s.bit_count() for s in range(64)]
c=[cover(s) for s in range(64)]
trip=Counter()
for a,b,d in product(range(64),repeat=3):
    trip[(w[a]+w[b]+w[d],a|b|d,c[a]&c[b]&c[d])]+=1
print('compressed states',len(trip))
# supports of gcd3 columns, minima and exact joint counts
hist=Counter(); base=Counter(); profiles=Counter()
for (k,u,z),mult in trip.items():
    for g in range(7):
        for j in range(1,4): # gcd9
            for v in range(4): # gcd7
                for t in range(2): # gcd21
                    if not (v or t) or not(t or u==ALL):continue
                    total=k+g+j+v+t
                    if total>13:continue
                    m=mult*comb(3,j)*comb(3,v)
                    base[total]+=m*comb(6,g)
                    miss=6-w[z]
                    if g>=miss:
                        hist[total]+=m*comb(6-miss,g-miss)
    miss=6-w[z]
    for g in range(miss,7):
        profiles[k,g]+=mult*comb(6-miss,g-miss)
def onto(n,k):return sum((-1)**(k-i)*comb(k,i)*i**n for i in range(k+1))
den=2**13*sum(v*onto(13,k) for k,v in base.items())
num=2**13*sum(v*onto(13,k) for k,v in hist.items())
print('base',sorted(base.items()));print('fail',sorted(hist.items()))
print('minimum unit counts',[(g,min(k for k,gg in profiles if gg==g)) for g in range(7)])
print('num den',num,den,num/den)
# extra direct checks via deterministic random controls
import random
R=random.Random(241)
fold=lambda v,n:min(v%n,(-v)%n)
U=[v for v in range(1,32) if gcd(v,63)==1]
cycles=[];seen=set()
for a in U:
    if a in seen:continue
    # align at projection 1 mod21
    x=next(fold(a*pow(2,j,63),63) for j in range(6) if fold(a*pow(2,j,63),21)==1)
    row=[fold(x*pow(2,j,63),63) for j in range(6)]
    cycles.append(row);seen.update(row)
print('cycles',cycles)
columns=[fold(pow(2,j,21),21) for j in range(6)]
print('columns',columns)
for _ in range(100000):
    vs=[R.randrange(1,63) for _ in range(13)]
    if not any(v%9==0 for v in vs) or not any(v%7==0 for v in vs):continue
    q21=any(v%21==0 for v in vs) or len({fold(v,21) for v in vs if gcd(v,21)==1})==6
    if not q21:continue
    masks=[0]*3;t=0
    for v in vs:
        if gcd(v,63)==1:
            p=fold(pow(v,-1,63),63)
            for i,row in enumerate(cycles):
                if p in row:masks[i]|=1<<row.index(p)
        if gcd(v,63)==3:
            p=fold(pow(v//3,-1,21),21);t|=1<<columns.index(p)
    model=(t|(c[masks[0]]&c[masks[1]]&c[masks[2]]))==ALL
    literal=all(any(14*fold(v*p,63)<63 for v in vs) for p in range(1,63))
    assert model==literal
print('controls passed')
```
