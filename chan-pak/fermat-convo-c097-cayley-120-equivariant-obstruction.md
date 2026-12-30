# C097 — the 120 Cayley tile identities have an odd-symmetry boundary

**Status:** exact finite group-action theorem, not a solution of Chan–Pak, Collatz, or unrestricted factorial triangularity.

Source receipt: owner-supplied conversation, F0D0483V8P9, UTF-16 offsets [970205,982168), full chunk read; source checksum d581282c, length 1,147,554. This chunk includes Cayley's 125=5+60+60 and 120=binom(16,2)=5!, the rooted-tree EGF, conditional ABC height bounds, pentagonal switching and spanning-forest repair. No transcript is reproduced. The source's numerical identity alone does not supply an equivariant transfer.

## Theorem

Write X for the unordered pairs of distinct labelled K4 spanning trees, Y for the nonstar labelled K5 spanning trees, and Z for linear orders of five labels. Each has cardinality 120. Restrict to G=S4 acting on the first four labels (label 5 remains marked). Then:

1. For any subgroup H of S4, the three H-sets are pairwise isomorphic **iff |H| is odd**. In particular a threefold rotor gives forty free three-cycles on each, whereas neither kind of involution transports the full sets.
2. The largest isomorphic G-invariant subsets of X and Y have size 96. The largest common G-invariant subsets of X,Y,Z have size 72. Exactly 24 (respectively 48) named objects on each side must be discarded in these partial isomorphisms.
3. For the full S5 actions on Y,Z the same iff odd-order criterion holds. In particular both a threefold and a fivefold marking separately admit equivariant bijections, but an even-order symmetry cannot be added without losing a mark. The path/fork 60+60 split is not two regular A5 sets: the paths split into two 30-element orbits, and the forks form one regular 60-element orbit.

## Proof and complete orbit certificate

Use edge notation ij. An unordered pair separates its two trees by a vertical bar. Stabilizer types: 1; T=<transposition>; D=<double transposition>; V=<two disjoint transpositions>; W=normal Klein four (all three nonidentity elements are double transpositions); C=cyclic four. Orbit representatives with sizes:

| X representative | orbit size | stabilizer |
|---|---:|---|
|12 13 14 / 12 14 23|24|1|
|12 13 14 / 12 23 24|6|V|
|12 13 14 / 13 23 24|24|1|
|12 14 23 / 13 14 23|12|T|
|12 14 23 / 13 14 24|24|1|
|12 13 24 / 12 14 23|6|V|
|12 14 23 / 12 23 34|12|T|
|12 14 23 / 14 23 34|6|W|
|12 14 23 / 13 24 34|6|C|

| Y representative | orbit size | stabilizer |
|---|---:|---|
|12 14 15 23|24|1|
|13 14 15 25|12|T|
|12 15 23 24|12|T|
|12 15 23 34|24|1|
|12 15 24 35|24|1|
|14 15 23 25|12|D|
|14 15 25 35|12|T|

The following exhaustive replay independently checks disjointness, validity, total coverage and subgroup types using only the 24 permutations and Prüfer decoding. All groups of the listed types are conjugate within S4. Each transitive G-set is determined by the conjugacy class of its stabilizer. Therefore
X = 3 G/1 + 2 G/T + 2 G/V + G/W + G/C;
Y = 3 G/1 + 3 G/T + G/D;
Z = 5 G/1.
Here plus denotes disjoint union. The greatest common subobject of X,Y has 3*24+2*12=96 points; with Z only 3*24=72. Explicitly choose matching orbit copies and map cosets; no other orbit can be included under an equivariant bijection.

Fixed counts for (identity, transposition, double-transposition, 3-cycle, 4-cycle) are X=(120,8,12,0,2), Y=(120,6,4,0,0), Z=(120,0,0,0,0). Every even-order subgroup has an involution and these two possible involution types distinguish all three fixed counts. Odd-order subgroups of S4 have order 1 or 3; their actions are free since no 3-cycle fixes any point. Equal finite free H-sets have equal numbers of orbits and are isomorphic. For full S5, the only possible nontrivial stabilizers of Y are the order-two path reversal (two transpositions) and the leaf swap on a fork (one transposition). Both types have fixed trees and every odd subgroup acts freely; Z is free for every subgroup. Restriction to A5 yields the claimed 30+30+60 orbit split by orbit-stabilizer.

### Exhaustive certificate (Python 3, no dependencies)

```python
from itertools import permutations, product, combinations
from collections import Counter
def trees(n):
    out=set()
    for word in product(range(1,n+1), repeat=n-2):
        d=Counter(word)
        remaining=set(range(1,n+1))
        edges=[]
        for u in word:
            v=min(v for v in remaining if d[v]==0)
            edges.append(tuple(sorted((u,v))))
            remaining.remove(v)
            d[u]-=1
        edges.append(tuple(sorted(remaining)))
        out.add(tuple(sorted(edges)))
    return out
def action(t,p):
    return tuple(sorted(tuple(sorted((p[i-1],p[j-1]))) for i,j in t))
def pair_action(t,p):
    return tuple(sorted(action(a,p) for a in t))
G=list(permutations(range(1,5)))
def typ(p):
    seen=set();lens=[]
    for i in range(1,5):
        if i in seen: continue
        j=i;l=0
        while j not in seen:
            seen.add(j);l+=1;j=p[j-1]
        lens.append(l)
    return ''.join(map(str,sorted(lens)))
def parse(s):
    return tuple(sorted(tuple(map(int,j)) for j in s.split()))
X=set(tuple(sorted(ab)) for ab in combinations(trees(4),2))
Y={t for t in trees(5) if max(Counter(i for e in t for i in e).values())<4}
assert len(X)==len(Y)==120
rowsX=[
('12 13 14/12 14 23','1111'),
('12 13 14/12 23 24','1111,112,112,22'),
('12 13 14/13 23 24','1111'),
('12 14 23/13 14 23','1111,112'),
('12 14 23/13 14 24','1111'),
('12 13 24/12 14 23','1111,112,112,22'),
('12 14 23/12 23 34','1111,112'),
('12 14 23/14 23 34','1111,22,22,22'),
('12 14 23/13 24 34','1111,22,4,4')]
rowsY=[
('12 14 15 23','1111'),('13 14 15 25','1111,112'),
('12 15 23 24','1111,112'),('12 15 23 34','1111'),
('12 15 24 35','1111'),('14 15 23 25','1111,22'),
('14 15 25 35','1111,112')]
def verify(rows,universe,decode,act):
    used=set()
    for s,types in rows:
        x=decode(s)
        orbit={act(x,p) for p in G}
        sig=','.join(sorted(typ(p) for p in G if act(x,p)==x))
        assert sig==types and orbit<=universe and not (orbit & used)
        assert len(orbit)*len(types.split(','))==24
        used |= orbit
    assert used==universe
verify(rowsX,X,lambda s:tuple(sorted(parse(t) for t in s.split('/'))),pair_action)
verify(rowsY,Y,parse,lambda t,p:action(t,p+(5,)))
for p in [(1,2,3,4),(2,1,3,4),(2,1,4,3),(2,3,1,4),(2,3,4,1)]:
    print(typ(p),sum(pair_action(x,p)==x for x in X),
          sum(action(y,p+(5,))==y for y in Y))
```

The exact same orbit computation with labelled Prüfer addresses was independently evaluated in JavaScript; all 16+125 trees, 9+7 disjoint orbits and both five-entry fixed-point vectors match.

## Interpretation

The dimension step 16→125 admits a genuine 120-address equivalence if only an odd-degree rotor is retained. It does not define a natural S4-equivariant transport. This is the same obstruction mechanism as a missing boundary mark in the fivefold versus full-symmetry refinement, not evidence of a global Collatz or Chan–Pak implication. The original factorial uniqueness and quantitative ABC conditional argument are separate claims. In particular no unconditional factorial-triangular classification follows from this counting identity. The next problem is to find an actual metagraph or tree gluing map on the 96-element common S4-subobject and determine whether its orientation contacts preserve Hamiltonian packing, without computing the total Hamilton count of any given tiling.
