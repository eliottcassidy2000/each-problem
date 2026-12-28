# Four-extra ordinary collisions cannot occur before the first strict height return

This closes the rising-corridor question following the [sharp four-extra witness](https://github.com/eliottcassidy2000/each-problem/commit/7a525fdc86d2943b35e50c83567c0c3435e00880). Fix r ordinary positive accelerated odd steps with exactly r+4 halvings on each of two trajectories, starting at distinct positive odd x,x'. If the endpoints agree, **each** trajectory must have visited an integer ≤ its own starting height at or before that endpoint. In particular the new sharp equal-clock collision cannot be used as a fresh pre-drop join within this four-extra class.

## 1. Formal multiplier corridor: exact finite-state proof at arbitrary length

For a schedule let p_i=2^{E_i} where E_i is the cumulative excess count after i steps (before step i+1), p_0=1 and p_r=16. Then p_i∈P={1,2,4,8,16} and is nondecreasing. Its affine constant C=Σ_{i=0}^{r-1}3^{r-1-i}2^i p_i. Let q_i describe the other schedule.

Endpoint coincidence implies C≡C' mod3^r. Read from right to left, starting with carry zero and updating c ←(p_i−q_i+2c)/3, requiring integral c at every step. The levels only decrease. The final c=(C−C')/3^r, so distinct starting integers require c≠0. This is a literal exact integer test.

If the first schedule is strictly multiplier-rising, 3^i>2^i p_i for all 1≤i≤r. It must have r≥7, and the only nontrivial restrictions are at i=1,...,6, bounding p_i by (1,2,2,4,4,8). No restriction beyond p_i≤16 is needed at i≥7. Thus generate the full finite set of allowable suffix states at arbitrary length, then apply these six bounds only to the first schedule, and p_0=q_0=1. The closure has 29 states; the following complete dependency-free certificate proves no terminal carry other than zero. It deliberately overapproximates suffix length and does not constrain the second schedule's ascent.

```python
P=(1,2,4,8,16)
S={(p,q,(p-q)//3) for p in P for q in P if (p-q)%3==0}
def step(S,U=16,V=16):
    return {(a,b,(a-b+2*c)//3) for p,q,c in S
           for a in P for b in P
           if a<=min(p,U) and b<=min(q,V) and (a-b+2*c)%3==0}
sizes=[len(S)]
while True:
    A=S|step(S)
    sizes.append(len(A))
    if A==S:break
    S=A
assert sizes==[13,27,29,29]
caps=(1,1,2,2,4,4,8)
counts=[]
for i in range(6,-1,-1):
    S=step(S,caps[i],1 if i==0 else 16)
    counts.append(len(S))
assert counts==[26,20,17,11,7,2,1]
assert S=={(1,1,0)}
```

In the r=7 case there are no unrestricted indices beyond i=6; the initial zero-carry suffix can also be included without changing this overapproximation, since every possible (p,q,0) diagonal state belongs to S and every initial processed state is in S. In fact processing i=6 from S covers all possible initial i=6 states: p,q bounded and c=0 at a previous level at least as large (take (16,16,0)). Thus all lengths r≥7 are covered. Interchanging schedules proves that neither schedule can be strictly multiplier-rising in a distinct-root collision.

## 2. Physical height: the small seeds do not evade the formal fence

For any schedule with total excess four, the first failure of strict multiplier ascent must be at j≤6, since (3/2)^7>16. If such a failure occurs, the endpoint at prefix j satisfies

x_j=(3^j x+C_j)/2^{j+E_j}≤x  iff  x≥C_j/(2^{j+E_j}−3^j).

The maximal ratio for each possible first-failure index j=1,...,6, preserving earlier strict multiplier ascent, is respectively 1, 5/7, 23/5, 85/47, 319/13, 1085/295. In particular every such seed x≥25 has a literal return to height ≤x at that failure. Exact finite replay:

```python
from fractions import Fraction as F
from itertools import product
best=[]
for j in range(1,7):
    Q=[]
    for ex in product(range(5),repeat=j):
        if sum(ex)>4:continue
        E=0;C=0;good=True
        for i,d in enumerate(ex):
            C=3*C+2**(i+E);E+=d
            if i+1<j and 2**(i+1+E)>=3**(i+1):
                good=False;break
        if good and 2**(j+E)>3**j:
            Q.append(F(C,2**(j+E)-3**j))
    best.append(max(Q))
assert best==[F(1),F(5,7),F(23,5),F(85,47),F(319,13),F(1085,295)]
assert max(best)<25
```

Finally, for each positive odd x≤23, its actual accelerated sequence hits ≤x or exceeds the excess budget 4 before any prefix with exactly four extras can stay strictly above x. Direct replay:

```python
for x in range(1,24,2):
    y=x;e=0
    while True:
        z=3*y+1;a=0
        while z%2==0:z//=2;a+=1
        y=z;e+=a-1
        if y<=x or e>4:break
        assert e!=4
```

Thus a trajectory strictly above its start at all positive odd checkpoints through the common endpoint would have x≥25 and be strictly multiplier-rising. Section 1 rules out a distinct-root meeting even if only that ONE branch has this property.

This is stronger than ruling out a common prepended unit corridor: different prefixes and all lengths are included. It only addresses the exact four-extra equal clock. It neither forbids pre-drop joins with different numbers of steps nor proves that an arbitrary positive trajectory returns to its start height.
