# Transfer 1525 — the archived SC∩SF count recursion fails at order eight

Source [Oracle May11 S1](https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe), which conjectures #SC∩SF(n)=#SC(n−2), supported at n=4,5,6,7 and explicitly predicts 12 at n8.

A self-converse tournament (SC) is isomorphic to its converse. Here SF is the archive's precise existential marked-spine notion: some directed Hamilton path is kept fixed while every non-spine arc is reversed, and the resulting tournament is isomorphic to the original. This is not reversal of all arcs and not just checking blue spines. Exact enumeration gives **SC∩SF(8)=5, not 12**. Order8 is the first failure of the asserted n4+ recursion.

## Score filter

Order a marked Hamilton path from start u to end v. Full converse reflects every outdegree d to n−1−d. Restoring the path raises the start's reflected degree by 1, lowers the end's by 1, and leaves the other scores unchanged. For an SC tournament, the reflected multiset already equals the original. Therefore if its tile flip is isomorphic to it, replacing a=n−1−d(u), b=n−1−d(v) by a+1,b−1 must preserve their two-element multiset; this holds iff b=a+1, or d(u)=d(v)+1. This necessary filter applies to *any* marked spine of an SC board. In particular regular SC boards cannot be SF.

## Complete finite census and replay

Every SC tournament admits a reverse-invariant directed Hamilton spine by the odd free-automorphism action and reversal involution (the fixed-path theorem used by the archive; e.g. [marked invariant-spine theorem](https://github.com/eliottcassidy2000/each-problem/commit/32c177b2849f78cd794def98d09303b6b7579b19)). Thus generate one representative of every SC class by enumerating all blue bits in the standard fixed-Hamilton-spine chart, then canonicalize. For each representative enumerate EVERY directed Hamilton path, not just symmetric paths, testing its complement tiling for isomorphism. The canonicalization can restrict to orders sorting outdegrees, then permute within equal-score blocks; an isomorphism must preserve degrees. Encode the ordered upper triangle as a big-endian binary integer and minimize over these orders.

The exact unfiltered replay:
|n|blue rank|SC classes|SC∩SF|
|---:|---:|---:|---:|
|3|1|2|0|
|4|2|2|1|
|5|4|8|2|
|6|6|12|2|
|7|9|88|8|
|8|12|176|5|

At n8, 4,096 blue masks, 176 classes and 58,881 path tests (stop on first positive witness for each class). The five score-sorted canonical codes are 40243285,40014374,15238672,40018194,40026498. Each has four outdegrees3 and four4. The following self-contained replay uses 0-based names, upper-triangle lex edge order, forward spine, reflection orbit numbering on first encounter.
```python
from itertools import permutations,product
def scsf(n):
    E=list((i,j) for i in range(n) for j in range(i+1,n))
    orbit={}
    for i,j in E:
        if j>i+1 and (i,j) not in orbit:
            k=len(set(orbit.values()))
            orbit[i,j]=orbit[n-1-j,n-1-i]=k
    def canon(A):
        groups={}
        for i,row in enumerate(A): groups.setdefault(sum(row),[]).append(i)
        best=None
        for blocks in product(*(permutations(groups[k]) for k in sorted(groups))):
            p=sum(blocks,())
            code=0
            for i,j in E: code=2*code+A[p[i]][p[j]]
            if best is None or code<best: best=code
        return best
    classes={}
    for m in range(1<<len(set(orbit.values()))):
        A=[[0]*n for _ in range(n)]
        for i,j in E:
            a=1 if j==i+1 else (m>>orbit[i,j])&1
            A[i][j]=a; A[j][i]=1-a
        classes.setdefault(canon(A),A)
    def paths(A, p=(), S=0):
        if len(p)==n: yield p; return
        for j in range(n):
            if not S>>j&1 and (not p or A[p[-1]][j]):
                yield from paths(A,p+(j,),S|1<<j)
    sf=[]
    for code,A in classes.items():
        for p in paths(A):
            B=[[0]*n for _ in range(n)]
            for i,j in E:
                a=1 if j==i+1 else 1-A[p[i]][p[j]]
                B[i][j]=a; B[j][i]=1-a
            if canon(B)==code:
                sf.append(code); break
    return len(classes),sorted(sf)
sc,sf=scsf(8)
assert sc==176 and sf==[15238672,40014374,40018194,40026498,40243285]
```
No claimed all-order count formula, and this finite result does not settle the near-regular conjecture.

Three archive lenses: [S1 SF recursion conjecture](https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [tiling versus height](https://github.com/eliottcassidy2000/math/commit/29e4a44d450ec98ab0bec439ee89790edc36e1e0). Peer [rank-nine marked-spine distinction](https://github.com/eliottcassidy2000/each-problem/commit/d14555c26f7f618be0e98e897e2a5a85dacfc699) is essential: one must test all marked spines of each class, not just the blue representative. The finite counterexample concerns SF count only, not Chan–Pak.
