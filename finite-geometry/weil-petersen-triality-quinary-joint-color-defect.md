# Joint symmetry-defect frontier of the 15-point Petersen edge register

Let the nonzero field register F_4² have commuting order-three scalar and order-five transport acting regularly together. Index its sites by Z/15, with τ:i↦i+5, σ:i↦i+3. For a coloring c define D3=|{i:c(i)≠c(τi)}| and D5 analogously. The arithmetic label partitions 7+4+4 (Ogg prime-support classes) and 5+6+4 (rational torsion two-ranks) have different exact joint Pareto frontiers, not merely different single-clock minima.

For (7,4,4) the complete frontier and number of named colorings attaining each point are
(3,10):180; (4,8):60; (6,7):120; (8,6):120; (10,5):120; (12,4):210.
For (5,6,4):
(2,9):30; (4,8):30; (6,7):60; (8,6):30; (10,4):15; (14,2):30.

In particular the minimum joint loss D3+D5 is 12 vs 11. Optimizing either clock separately does not achieve the joint optimal symmetry. The simultaneous cost is exactly the cut energy on C3 Cartesian-product C5 (each undirected edge appears once in the two directed shift counts).

## Independent elementary lower bound for the sum
For a single color subset of size k, let b(k) be its minimum cut size on this torus. Exact size-specific minima are b(4)=8,b(5)=8,b(6)=6,b(7)=8. One can verify these by enumerating the subsets as in the second check below. Therefore twice D3+D5 ≥ Σ_color b(k), yielding 12 and 11. Explicit frontier points realize equality; full Pareto frontier is a finite exact census, not an asymptotic claim.

## Complete replay
```python
from itertools import combinations
from collections import Counter
V=set(range(15))
def cuts(C):
    return tuple(sum(C[i]!=C[(i+d)%15] for i in V) for d in (5,3))
expected={
 (7,4,4):{(3,10):180,(4,8):60,(6,7):120,(8,6):120,(10,5):120,(12,4):210},
 (5,6,4):{(2,9):30,(4,8):30,(6,7):60,(8,6):30,(10,4):15,(14,2):30}}
for sizes in expected:
    H=Counter()
    for A in combinations(range(15),sizes[0]):
        A=set(A)
        for B in combinations(sorted(V-A),sizes[1]):
            B=set(B)
            C=[0 if i in A else 1 if i in B else 2 for i in range(15)]
            H[cuts(C)]+=1
    P={x:H[x] for x in H if not any(y!=x and y[0]<=x[0] and y[1]<=x[1] for y in H)}
    assert P==expected[sizes]
    assert min(map(sum,H))==(12 if sizes[0]==7 else 11)
for k,v in [(4,8),(5,8),(6,6),(7,8)]:
    assert min(sum(cuts([i in A for i in range(15)])) for A in map(set,combinations(range(15),k)))==v
```

The census is over arbitrary named colorings with given multiplicities. It does not claim that actual prime or torsion labels carry a canonical embedding or that these defects imply Moore nonexistence. The distinct clock costs measure the need for a marked nonlinear correspondence.