# S71: Newton degree is not reflection parity, and a minimal score sidecar

Source: [S71](https://github.com/eliottcassidy2000/math/commit/2c065bb8235ec9b660e58aaee5fbe4734e26d266), [actual replay](https://github.com/eliottcassidy2000/math/commit/5e56626dc0e2862b1c66d85a63435260fb407ff0). This transfer audits both claims, extending [S70](https://github.com/eliottcassidy2000/each-problem/commit/c8af3909f38d9acd706639436c37215f9461a2b8).

## Exact parity correction

The archived script explicitly defines S_r=E[binom(t,r)], 0<=t<=6, and gK8 numerator 10S0-10S1+10S2-9S3+6S4. Set u=t-3. Newton degree is not parity under u -> -u. In fact
```
-9 binom(t,3)+6 binom(t,4)
 = t(t-1)(t-2)(t-9)/4
 = (u^4-25u^2-60u-36)/4.
10-10t+10 binom(t,2) = 5u^2+15u+10.
sum = (u^4-5u^2+4)/4.
```
The odd part of the high-order term is **only -15u**, precisely canceled by the low-order term's +15u. There is no residual cubic oscillation to price. The reported ratio 3.15 compares two Newton summands, neither parity eigenspace. This identity holds for every count law, not merely AP, and explains why the peer's [all-depth asymmetric optimum](https://github.com/eliottcassidy2000/each-problem/commit/f3851035b83ee75abb8bfe7f4586b146e50a73d0) can require a different dual even while the symmetric dual retains its exact reflection identity. The original Eulerian K3 quotient has eigenvalue -1/3 (correct), but no evidenced bridge from it to this cap deficit. The first nonzero cap dip is already at |P|=4, whereas the first score collision is at n=5. No numerical equality of thresholds implies a structural factor map.

## What the score quotient really loses

For a tournament with ordinary adjacency A and outdegree d_i, let t_i count directed triangles through i. Exactly
```
t_i=(Ad)_i - binom(d_i,2).
```
Partition outneighbors and inneighbors of i. The sum of outdegrees over outneighbors counts internal arcs once, plus the arcs from outneighbors to inneighbors; precisely the latter close directed triangles through i. Thus the marked sidecar is only a length-two degree read, or the diagonal of A^3.

For reversal of an oriented triangle a→b→c→a, d is identical. Outside its vertices t is unchanged. At a, b, c the changes in t are respectively d_c-d_b, d_a-d_c, d_b-d_a; this follows immediately by replacing the one outneighbor in Ad. Consequently the *named* (d,t) register is preserved iff the three original scores are equal. This gives an all-order exact invisible-move test.

Exhaustive orbit enumeration of every labeled board through order six gives 8+64+1024+32768=33864 boards (orders 3,4,5,6). Scores alone classify orders 3,4. At 5, the score collisions are exactly 11233 (two types), 12223 (three types), and each type has distinct joint (d_i,t_i) multiset. Separately sorting triangle degrees misses the last two 12223 types; keeping d and t on the same vertex is essential. At order six there are 56 types, 52 joint profiles; four collisions, all split by directed quadrangle count c4. Adding c4 to the joint multiset is complete through order six. The Hamilton count does NOT split any of these four collisions.

Canonical masks in lexicographic edge order i<j; set bit iff i→j. Here are the complete order-five types (lab=orbit size, hs=Hamilton path count, c4=directed 4-cycle count):
```json
[
 {
  "can": 0,
  "score": "01234",
  "tri": "00000",
  "joint": "0:0,1:0,2:0,3:0,4:0",
  "hs": 1,
  "c4": 0,
  "tr": 0,
  "lab": 120
 },
 {
  "can": 11,
  "score": "01333",
  "tri": "00111",
  "joint": "0:0,1:0,3:1,3:1,3:1",
  "hs": 3,
  "c4": 0,
  "tr": 1,
  "lab": 40
 },
 {
  "can": 5,
  "score": "02224",
  "tri": "00111",
  "joint": "0:0,2:1,2:1,2:1,4:0",
  "hs": 3,
  "c4": 0,
  "tr": 1,
  "lab": 40
 },
 {
  "can": 9,
  "score": "02233",
  "tri": "01122",
  "joint": "0:0,2:1,2:2,3:1,3:2",
  "hs": 5,
  "c4": 1,
  "tr": 2,
  "lab": 120
 },
 {
  "can": 2,
  "score": "11134",
  "tri": "00111",
  "joint": "1:1,1:1,1:1,3:0,4:0",
  "hs": 3,
  "c4": 0,
  "tr": 1,
  "lab": 40
 },
 {
  "can": 4,
  "score": "11224",
  "tri": "01122",
  "joint": "1:1,1:2,2:1,2:2,4:0",
  "hs": 5,
  "c4": 1,
  "tr": 2,
  "lab": 120
 },
 {
  "can": 8,
  "score": "11233",
  "tri": "11133",
  "joint": "1:1,1:3,2:1,3:1,3:3",
  "hs": 9,
  "c4": 3,
  "tr": 3,
  "lab": 120
 },
 {
  "can": 10,
  "score": "11233",
  "tri": "11223",
  "joint": "1:1,1:2,2:3,3:1,3:2",
  "hs": 9,
  "c4": 2,
  "tr": 3,
  "lab": 120
 },
 {
  "can": 12,
  "score": "12223",
  "tri": "22224",
  "joint": "1:2,2:2,2:2,2:4,3:2",
  "hs": 11,
  "c4": 4,
  "tr": 4,
  "lab": 120
 },
 {
  "can": 40,
  "score": "12223",
  "tri": "22233",
  "joint": "1:3,2:2,2:2,2:2,3:3",
  "hs": 15,
  "c4": 3,
  "tr": 4,
  "lab": 40
 },
 {
  "can": 41,
  "score": "12223",
  "tri": "22233",
  "joint": "1:2,2:2,2:3,2:3,3:2",
  "hs": 13,
  "c4": 3,
  "tr": 4,
  "lab": 120
 },
 {
  "can": 76,
  "score": "22222",
  "tri": "33333",
  "joint": "2:3,2:3,2:3,2:3,2:3",
  "hs": 15,
  "c4": 5,
  "tr": 5,
  "lab": 24
 }
]
```
At six, the four colliding representative pairs, c4 and H:
```
148,152 : c4=8,9; H=37
153,154 : c4=7,6; H=29
281,313 : c4=9,8; H=37
408,1332: c4=12,9; H=45
```
The last pair has only two score values. Mask 408 reverses the directed triangle {0,2,4} into mask 1426 (canonical 1332). Both are strong since a cut would require a shore of size at most three whose members have scores at least the opposite shore size; alternatively check reachability. The named scores and named triangles persist, but the quadrangle count drops by three. The pair persists in every order >=6 by appending the same transitive source chain: old d,t unchanged, new scores strictly above old, and new vertices lie in no directed cycles. This padding is not a strong all-order construction. A common regular odd-order blowup also preserves named d,t by the displayed Ad identity; the c4 splitting scales by b^4, since a closed directed 4-cycle spanning fewer than four coarse vertices is either internal or uses a coarse directed triangle and one doubled fiber, with count determined by the total coarse triangle count and common fiber. Thus arbitrarily large strong examples on orders 6b (odd b) persist.

Completeness of a quotient does not make it a homomorphism. At n=3 the class fibers have sizes 6,2; at n=4 they have sizes 24,8,8,24. A surjective affine map of a binary cube would have equal fibers, so the archived global Klein-four inference is false, notwithstanding a valid four-class two-bit *slice*. Such a slice also embeds at every larger order by adjoining fixed source chain vertices. This distinguishes actual free-arc bases from global algebraic compression.

## Reproducible exact census

```python
from itertools import permutations, combinations
from collections import defaultdict
from math import comb
for n in range(3,7):
    E=list(combinations(range(n),2)); P=list(permutations(range(n)))
    unseen=set(range(1<<len(E))); classes=[]
    while unseen:
        z=min(unseen)
        A=[[0]*n for _ in range(n)]
        for k,(i,j) in enumerate(E):
            A[i][j]=(z>>k)&1; A[j][i]=1-A[i][j]
        orbit={sum(A[p[i]][p[j]]<<k for k,(i,j) in enumerate(E)) for p in P}
        unseen-=orbit
        d=[sum(r) for r in A]
        t=[sum(A[i][j]*d[j] for j in range(n))-comb(d[i],2) for i in range(n)]
        H=sum(all(A[i][j] for i,j in zip(p,p[1:])) for p in P)
        c4=sum(p[0]==min(p[:4]) and all(A[p[k]][p[(k+1)%4]] for k in range(4)) for p in P) if n>=4 else 0
        if n>=4:
            from math import factorial
            c4//=factorial(n-4)
        else: c4=0
        classes.append((z,tuple(sorted(d)),tuple(sorted(zip(d,t))),c4,H,len(orbit)))
    print(n,len(classes),sum(r[-1] for r in classes),len({r[1] for r in classes}),len({r[2] for r in classes}))
    if n>=4:
        assert len({(r[2],r[3]) for r in classes})==len(classes)
    if n==6:
        groups=defaultdict(list)
        for r in classes: groups[r[2]].append(r)
        print([v for v in groups.values() if len(v)>1])
```
All numeric results above were obtained with exact integer orbit enumeration and direct 4-cycle counts.

Archive lenses: [K3 Worpitzky kernel](https://github.com/eliottcassidy2000/math/commit/470a20f3babf9a234192ca2a0c71a36f35b57f52); [free-arc minimum scaffold](https://github.com/eliottcassidy2000/math/commit/a93130668605916f9432777103246a2285e86f51); [converse quotient correction](https://github.com/eliottcassidy2000/math/commit/609dc1002993804db6373e1fb641910c800d9890). The parity operation must be an actual involution on the observable, not a degree-name correspondence. No LRC conclusion.
