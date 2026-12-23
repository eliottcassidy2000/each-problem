# S279: first failure of degree-four ground moments for every initial odd backbone

Cauchy chronological session 157. Frozen [S279 ground-moment proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/cross/PROOF.md). That source proves sharp threshold 70 for backbone through 11 and finite controls for smaller ones. We extend to every initial odd backbone: a periodic arithmetic threshold and explicit finite certificate.

Let a≥3 be odd, the smallest odd length outside the integrated prefix {3,5,...,a−2}. For any residual multiset of odd lengths ≥a, put d_ij=min(i,j)−gcd(i,j), remove zero defects, subtract the minimum remaining defect from each, and call R the number of strictly positive shifted defects. Let N(a)=minimum total length of a core with R≥5.

**Theorem:** S279's degree-four scalar moment positivity interval is rationally exact precisely at n<N(a), and has positive width at every n≥N(a). For every odd a≥29,

N(a)=4a+g(a mod 105),

where g is the following exact 105-entry row (index starts at 0):
```
12,20,28,12,20,16,12,20,18,12,16,26,12,18,20,12,20,24,12,20,16,12,20,18,12,16,22,12,18,28,12,20,28,12,20,16,12,20,18,12,16,26,12,18,28,12,20,22,12,20,16,12,20,18,12,16,20,12,18,24,12,20,28,12,20,16,12,20,18,12,16,26,12,18,28,12,20,20,12,20,16,12,20,18,12,16,26,12,18,22,12,20,28,12,20,16,12,20,18,12,16,24,12,18,28
```
Its least period is 105=3·5·7. The minimum excess is 12 and maximum 28. The exhaustive small-backbone table (with witnesses) is:
```
3 : 29 : 3,5,5,7,9
5 : 39 : 5,7,7,9,11
7 : 48 : 9,11,13,15
9 : 48 : 9,11,13,15
11 : 69 : 11,13,13,15,17
13 : 70 : 13,15,17,25
15 : 72 : 15,17,19,21
17 : 92 : 17,19,21,35
19 : 96 : 21,23,25,27
21 : 96 : 21,23,25,27
23 : 110 : 23,25,27,35
25 : 116 : 25,27,29,35
27 : 120 : 27,29,31,33
```
The same periodic formula happens to hold for every a≥13 (small table verifies the remaining seven odd values).

## Proof

A core with ≤3 cycles has ≤3 edges. Four cycles with a repeated length have ≤5 positive edges, and minimum extraction removes at least one. Four distinct lengths have at most six edges; to retain five requires all six positive and a unique minimum. For odd a≥29, take u the first odd multiple of 3 no smaller than a. Thus u∈{a,a+2,a+4}. The four lengths u,u+2,u+4,u+6 have a unique minimum u−3 from the pair u,u+6; all other positive defects exceed it. Their total is at most 4a+28. Any ≥5 cycles cost at least 5a>4a+28. Therefore the first failing core has exactly four distinct lengths a+e_i with increasing nonnegative even e_i, Σe_i≤28. There are exactly 53 such lists. They lie in [a,a+28], hence less than twice the smallest length, so no distinct pair divides another. Their six defects are a+e_i−gcd(a+e_i,e_j−e_i). To compare them we can subtract a; the minimum is unique iff the smallest of the resulting six integers is unique.

Every gcd in that test depends only on a modulo the odd part of all positive even differences ≤28. The universal period is lcm(1,3,5,7,9,11,13)=45045. This permits a finite exact proof for the periodic classification, not extrapolation. Enumerate all 45045 residues; for each use an odd representative >90090, evaluate the 53 candidates in increasing sum order, and record first successful sum. Exact reduction of the resulting row gives least period 105. Multiplicities across the full period 45045 are:
12: 15015; 16: 6006; 18: 6006; 20: 10296; 22: 1287; 24: 1287; 26: 1716; 28: 3432.

At small a use the explicit upper bound 4a+28 (a witness was found in that range for every a=3,5,...,27) and enumerate every nondecreasing odd list of total at most that bound. The actual zero-defect test is used, including true divisibility and repeated lengths. The table gives the minimum.

To connect this combinatorial threshold to scalar moment positivity, when R≤4 binomial inversion recovers the zero atom exactly. When R≥5, the corresponding law has positive mass on all 0,…,R. Add and subtract a sufficiently small multiple of the vector ((−1)^j binom(5,j))_{j=0…5}, zero outside this range. Every factorial moment through degree four is identical but the zero atoms differ. Sector weights are positive; the other sectors can remain fixed. For every larger n, pad the failing core by n−N(a) singleton cycles; its residual defect list is unchanged. This proves the strict-width threshold for the rational LP, not necessarily its integer-rounded interval. It does not imply two actual arithmetic Burnside counts.

## Reproducible exhaustive certificate (Python 3)

```python
from itertools import combinations
from math import gcd
C=sorted([(sum(E),E) for E in combinations(range(0,29,2),4)
          if sum(E)<=28])
assert len(C)==53
P=45045
G=[]
for r in range(P):
    a=r+(0 if r%2 else P)+2*P
    for s,E in C:
        D=[e-gcd(a+e,f-e) for e,f in combinations(E,2)]
        if D.count(min(D))==1:
            G.append(s); break
    else: raise AssertionError(r)
assert len(G)==P
assert all(v==G[i%105] for i,v in enumerate(G))
assert all(any(v!=G[i%p] for i,v in enumerate(G))
           for p in (1,3,5,7,15,21,35))
def threshold(a):
    best=4*a+29; witness=None
    def visit(A,s,b):
        nonlocal best,witness
        if s>=best:return
        D=[u-gcd(u,v) for u,v in combinations(A,2) if u!=v]
        D=[x for x in D if x>0]
        if D and sum(x>min(D) for x in D)>=5:
            best,witness=s,A; return
        for c in range(b,best-s,2):
            visit(A+[c],s+c,c)
    visit([],0,a)
    assert witness is not None
    return best,witness
for a in range(3,29,2): print(a,threshold(a))
```

The JavaScript exact replay verified all 45045 residue rows, all 14 small-backbone thresholds and their witnesses. The explicit table is useful for choosing the next exact backbone to avoid a moment ambiguity; it does not make the full stratified moment producer efficient.

## Structural crosswalk

S278 marked-cycle support shows why all pair edges matter; S262's odd-cycle conflict graph distinguishes the physical support of an interaction from its aggregate; S263 Fermat-response species illustrates finite arithmetic indexing by primitive factor support. Shannon's [increasing-valuation isometry](https://github.com/eliottcassidy2000/each-problem/commit/71c3b489e9a7758bdabba761ae245cd99c9bd428) likewise makes a modular naming system exact without controlling true integer coverage. The present periodic 3,5,7 rule is an exact rational certificate threshold, not Chan–Pak or a Fermat-prime proof.
