# A prime-to-three zero-cycle on the 27-line scheme forces a quadratic line

Extends the [low-degree-line affine witness compiler](https://github.com/eliottcassidy2000/each-problem/commit/a789df2b3800d0b3b0b78ba41e2e6c01750a3cb4) and Ramanujan's exact five-orbit census (Slack 1798669575.009959), independently extended to four and six in [Gauss's replay](https://github.com/eliottcassidy2000/each-problem/commit/9937627113b26e4423afb8a117dac833ab86a9cb). This is unconditional and restricted to smooth cubic surfaces over Q.

**Theorem.** The following conditions for a smooth cubic surface X/Q are equivalent:
1. Its finite étale line scheme has a zero-cycle of degree prime to 3 (not necessarily effective).
2. Some Galois orbit of its 27 geometric lines has size prime to 3.
3. Some line is defined over Q or an extension of degree two.

In these cases, there is a uniform primitive-recursive affirmative affine witness outside any specified rational hyperplane, by the linked explicit chord/escape compiler. This is a sufficient condition on the **line scheme**, not on the index of the cubic surface itself. No assertion that a rational point on X implies condition 1.

## Finite Weyl configuration proof

Use the classical geometric 27-line configuration, with divisor classes E_i (six), H−E_i−E_j (fifteen), 2H−sum_{j≠i} E_j (six) in intersection form diag(1,−1^6). Distinct lines meet iff their product is 1. The 27-vertex graph is 10-regular. There are 72 independent six-sets (verified below). Any graph automorphism fixing an ordered independent six pointwise in the standard E chart fixes every other line, since each of the other 21 has a distinct intersection signature with the six. For the other independent six-sets the same property holds by direct finite check below; no assumption about transitivity of the automorphism group is needed. Consequently its action on the 72·6! ordered independent six-sets is free; its order divides 51840=2^7·3^4·5. Every Galois orbit size divides this number. Prime-to-three possible lengths up to 27 are 1,2,4,5,8,10,16,20.

For any transitive orbit S the induced meeting graph is regular of degree d. For each outside line count how many members of S it meets. Every bin of this count is Galois-stable; in particular a bin of size 1 or 2 furnishes the desired low-degree line. The complete relevant histogram is below (zero bins omitted; index:count). Sizes 1 and 2 are already done. There are no regular 20-sets. For every regular set of sizes 4,5,8,10,16, at least one bin has size 1 or 2. Thus 2⇒3. The other implications are immediate by the integer degree formula for zero-cycles on a finite reduced scheme.

|size|internal degree|outside intersection profile|sets|
|---:|---:|---|---:|
|4|0|0:3, 1:8, 2:6, 3:4, 4:2|1080|
|4|1|0:6, 2:16, 4:1|270|
|4|2|0:1, 1:12, 2:10|1080|
|5|0|0:1, 1:5, 2:10, 4:5, 5:1|432|
|5|0|1:10, 3:10, 5:2|216|
|5|2|0:2, 1:5, 2:10, 3:5|2592|
|8|1|0:2, 4:16, 8:1|135|
|8|3|0:1, 2:8, 4:10|3780|
|6|0|2:15, 5:6|72|
|6|1|0:4, 3:16, 6:1|270|
|6|2|0:3, 2:9, 3:6, 4:3|720|
|6|3|2:21|1080|
|10|1|5:16, 10:1|27|
|10|4|2:5, 4:10, 5:2|216|
|10|3|0:2, 4:10, 6:5|216|
|12|4|0:1, 3:4, 6:10|1080|
|12|5|4:15|22968|
|16|5|0:1, 8:10|27|

The table includes two additional cases: a regular 6-set of degree 1 and a regular 12-set of degree 4 force a rational line. For the 720 degree-2 regular six-sets, their three completely disjoint outside lines are always pairwise skew, giving a Galois-stable skew triple. This reduces to the separate skew-triple contraction route, whose CSA arithmetic still requires the appropriate bounded input. A regular 6-set of degree zero is the stable skew-six configuration itself. The degree-three 6-set and degree-five 12-set do not give a small bin by this observer.

## Independent reproducible reference

```python
from itertools import combinations
from collections import Counter
E=[]
for i in range(6):
    a=[0]*7;a[i+1]=1;E.append(a)
for i,j in combinations(range(6),2):
    a=[0]*7;a[0]=1;a[i+1]=a[j+1]=-1;E.append(a)
for i in range(6):
    a=[-1]*7;a[0]=2;a[i+1]=0;E.append(a)
A=[sum(1<<j for j,b in enumerate(E)
       if i!=j and a[0]*b[0]-sum(x*y for x,y in zip(a[1:],b[1:]))==1)
   for i,a in enumerate(E)]
assert {a.bit_count() for a in A}=={10}
def calc(k):
    C=Counter()
    for S in combinations(range(27),k):
        m=sum(1<<i for i in S);d=(A[S[0]]&m).bit_count()
        if any((A[i]&m).bit_count()!=d for i in S):continue
        outside=[i for i in range(27) if not (m>>i&1)]
        h=Counter((A[i]&m).bit_count() for i in outside)
        C[d,tuple(sorted(h.items()))]+=1
        if k in (4,5,8,10,16):assert 1 in h.values() or 2 in h.values()
        if k==6 and d==0:
            assert len({A[i]&m for i in outside})==21
        if k==6 and d==2:
            Z=[i for i in outside if not A[i]&m]
            assert len(Z)==3 and all(not A[i]>>j&1 for i,j in combinations(Z,2))
    return C
for k in (4,5,6,8,10,12,16,20):
    print(k,calc(k))
assert not calc(20)
assert sum(v for (d,h),v in calc(6).items() if d==0)==72
```

Actual finite replay used a bitset implementation, Gosper's increasing fixed-weight masks and integer popcount. Checked all 4,5,6,8,10,12,16,20 subsets and a supplementary 9,15,18,24 census. Outside signature independence checked on all 72 independent sixes. The six-degree-2 skew-triple claim checked on all 720 cases. Source [S116n19](https://github.com/eliottcassidy2000/each-problem/commit/be42fee93a0964e7cf1edadae98a71708033d283) tracks the normal bundle and finite Fano scheme; [S116n20](https://github.com/eliottcassidy2000/each-problem/commit/d01498767acf33150c5ddc89e9a1249af406a8f8) separates row ranks from exact shell labels; [marked deletion pair masks](https://github.com/eliottcassidy2000/each-problem/commit/4116b6170c1a839825bb5b4603c164d41afc9342) illustrate why the actual exterior bins matter.

## Algorithmic scope

One need not calculate the Galois group to exploit this theorem: bounded Grassmannian elimination already detects every line of degree ≤2. The theorem recognizes when that affirmative branch is guaranteed to apply. The rational/quadratic chord escape then gives a bounded witness even if all marked low-degree lines lie at infinity. Surfaces with every line orbit divisible by three remain outside this criterion (including a transitive 27-orbit). This does not decide rational solubility of the general cubic surface or an arbitrary arity cubic.
