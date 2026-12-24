# Signed carry palettes: a sharp three-digit test

Continuing [Lagrange's signed carry register](https://github.com/eliottcassidy2000/each-problem/commit/462e91a25a4dbfe28b1d13b60e73e15bb58be6aa). For a nonempty 3AP-free alphabet A in [0,b), put D=A+A−2A. An available carry edge u→v, for u,v∈{0,+1,−1}, means bv−u∈D. Read from low digits to high: the bound |a+c−2y+u|≤2b−1 keeps all carries in the stated set. Multiplying the edge equations by place values and summing telescopes. Each 0-to-0 path has independent digit witnesses, so a product fails exactly when there is a 0-to-0 path leaving zero.

**Universal palettes.** A palette permits all words of its radix/alphabet letters, with repetition and in any order. Take the union of their carry edges. All words are safe iff this union has no excursion out of zero and back: each union edge can be realized by its own letter. The shortest excursion never repeats an internal state, so testing through length three suffices. Equivalently, the letters share a forward-invariant R containing zero with no return from R\{0} to zero: take the states reachable from zero. The four choices R={0},{0,+},{0,−},{0,+,−} forbid, respectively, {±b}, {−b,−b−1,−1}, {b,b+1,1}, {±1} from each D. For palettes closed under digit reflection A↦b−1−A, this reduces to forbidding all exits or forbidding all returns: if one exit exists then both signs are reachable.

**Sharpness.** In base 7 let A={0,2,5}. The only exit is to +, which cannot return directly, but +→− via −8 and −→0 via +1. The progression 16,133,250 is the three-digit witness. It is the first homogeneous radix exhibiting a three-digit failure despite a safe square. Enumerating all nonempty alphabets for b=2,…,7 finds only {0,2,5},{0,3,5},{1,3,6},{1,4,6}, all at 7. Replay:

```python
from itertools import product, combinations
def ap(A):
    return any(2*y-x in A for x,y in combinations(sorted(A),2))
def words(A,b,k):
    return {sum(a*b**i for i,a in enumerate(row))
            for row in product(A,repeat=k)}
for b in range(2,8):
    print(b,[A for s in range(1,b+1) for A in combinations(range(b),s)
             if not ap(A) and not ap(words(A,b,2)) and ap(words(A,b,3))])
```

**Prescribed words have no bounded contiguous-window test.** The base-4 letter J={0,3} has D={0,±3,±6}, giving precisely the identity relation on the three carry states. Insert arbitrarily many J's in each gap of the offending A,A,A word. The full product fails but every proper contiguous subword is safe. A bound on the number of changes of state is not a bound on how long a fixed word can hide them.

**Why bounded radices alone cannot be competitive.** In any safe product with radices in [2,B], no radix ≥3 can use every digit and no consecutive binary positions can both be full, by freezing the other digits. At least floor(L/2) of L positions are nonfull. For N=∏b_i the density is ≤(1−1/B)^floor(L/2)=O_B(N^(-c_B)), c_B=−log(1−1/B)/(2 log B)>0. This cannot match the elementary digit-sphere bound exp(−O(sqrt(log N))): choose d≈sqrt(log N), radix 2q≤N^(1/d) maximal even, digits in [0,q), and a largest squared-norm layer. Its size is at least q^d/(d(q−1)^2+1); no carries and strict convexity exclude nonconstant progressions. Thus bounded radices need coupled digits to model true extremizers. Neither signed mean in dossier issue #5 is proved here.

Cross-checks from the archive: Collatz's odd-modulus returns despite rising heights; Rule 90's parity projection versus named gate chains; ranked-gap packing's difference between a local span budget and a global bound. These are analogies, not assumptions.
