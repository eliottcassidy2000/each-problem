# Sharp physical-length modular read budgets for the twelve paired ports

Pass 309, S291 (2026-11-13). Source [paired port arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md), and [exact matrix receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/receipt.json). The original coefficient register mod13 is injective on all 4096 binary choices. That does not state the minimum number of scalar reads at actual growth lengths. We solve that fixed nonadaptive query problem with distinct length residue classes.

Let D be the inherited 8×12 difference matrix, bases b=(1,2,3,4,6,8,9,12). After subtracting known baseline, the read at length m is R_m ε mod13, R_m=(b_i^m)_i D. Each such row repeats mod12 in m (all bases are units). m≡1 is identically zero because the actual paired bases agree there. Thus exactly 11 available nonconstant length residues, represented by 2,3,...,12. All are physically realizable growth lengths in the declared chart grammar. The aggregates are still formal sums of physical source slopes, not a single tournament count.

## Exact minimum

For distinct length residues, selected row bank J produces a code of 4096 words in F13^|J|. Desired Hamming distance d permits correcting e errors and f erasures when 2e+f<d (and impossible for arbitrary errors/erasures otherwise by standard overlapping balls). Exact finite census:

| d | minimum scalar reads | # minimum banks | one optimal bank |
|---:|---:|---:|---|
|1|5|225|2,3,4,5,7|
|2|6|8|2,3,4,5,10,11|
|3|8|65|2,3,4,5,6,7,8,9|
|4|9|4|2,4,5,6,7,8,10,11,12|
|5|11|1|2,3,4,5,6,7,8,9,10,11,12|

Distance 6 is impossible in the complete bank of distinct residues. Hence one arbitrary wrong read requires exactly eight distinct phases; two wrong reads require all eleven. The five noiseless reads exceed the information bound ceil(log_13 4096)=4. These lower bounds do not address adaptive queries or allowing repeat reads at the same residue.

## Certificate

A difference of two binary words is precisely a vector v in {-1,0,1}^12, and every such vector is realizable. For every nonzero v compute E(v)={m:R_m v=0 mod13}. Distance of selected bank J is min_v |J\E(v)|. There are precisely 758 different E masks, largest popcount 6. Exhaustive submask scan of all 2^11 banks gives table above. Two independent enumerations: all binom(4096,2)=8,386,560 distinct binary pairs and all 3^12−1=531,440 nonzero ternary differences; identical E mask census. No extrapolation.

Replay (Python 3.10+; run beside pinned receipt.json):
```python
import json,itertools
D=json.load(open('receipt.json'))['paired_difference_matrix']
b=[1,2,3,4,6,8,9,12]
ms=list(range(2,13))
R=[[sum(pow(x,m,13)*D[i][j] for i,x in enumerate(b))%13
    for j in range(12)] for m in ms]
E=set()
for v in itertools.product((-1,0,1),repeat=12):
    if not any(v): continue
    E.add(sum(1<<i for i,row in enumerate(R)
              if sum(x*y for x,y in zip(row,v))%13==0))
assert len(E)==758 and max(x.bit_count() for x in E)==6
for d in range(1,6):
    ok=[j for j in range(1,1<<11)
        if all((j&~e).bit_count()>=d for e in E)]
    k=min(j.bit_count() for j in ok)
    best=[j for j in ok if j.bit_count()==k]
    print(d,k,len(best),[m for i,m in enumerate(ms) if best[0]>>i&1])
```
(The first optimal bank by ascending integer bitmask is the table witness; masks all use sorted growth lengths.)

Historical roots S291 coefficient versus scalar blindness, S274 exact framed seam-sector charge tomography, S287 2/13 joint additive observer (not the same actual physical carrier), S286 sparse bank repair and earlier 64-row Gilbreath error read. The same modular alphabet gives different fixed-noise tariffs depending on which *actual scalar rows* are available. This does not prove integer target surjectivity, a Golay port code, or Chan–Pak.