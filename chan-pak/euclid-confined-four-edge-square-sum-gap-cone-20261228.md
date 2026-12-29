# Confined four-edge square-sum bridges: sharp adjacent threshold and a uniform gap cone

Let G_b have distinct positive vertices 1,…,b, adjacent when their sum is a square. Write d_b(a,b)=∞ if disconnected. The *sharp* adjacent threshold is:

    d_(a+1)(a,a+1) ≤ 4 for every a≥56.
    d_56(55,56)=5.

This is not peculiar to the 7–21–63 ladder. In fact, for **every a≥1024 and 1≤h≤sqrt(a)**, d_(a+h)(a,a+h)≤4. All bridge interiors constructed below lie strictly below a. Neither result asserts a spanning Hamilton path.

## Adjacent constructive proof

Choose the least integer t with 4t(t−1)>a. Put

    x=4t²−a, y=4t²−4t−a, z=a−3t²+2t+1.

The walk a,x,z,y,a+1 has consecutive square roots (2t,t+1,t−1,2t−1). For a≥288 we have t≥10, and 4(t−1)(t−2)≤a<4t(t−1). Consequently x,y are positive, x−y=4t, x≤12t−8<a, and z≥(t−1)(t−9)>0, z<a. If z=x or y, erase the repeated vertex; the remaining three-edge path is valid. Otherwise all labels are distinct. Thus the four-edge bound for every a≥288 is elementary.

For a<288 exact BFS gives the complete exceptions to ≤4 (infinity denotes disconnected):

    ∞: 1,2,3,5,6,7,8,9,10
    5: 13,25,26,27,28,37,49,50,52,53,55
    7: 19,29,30
    8: 14
    11: 18
    12: 15,17
    13: 16

The largest exception is 55; d=13 at a=16 is even the maximum among all a≥11. All a≥11 are connected to their successive vertex in the specified induced graph.

## A uniform cone of gaps

Let A=sqrt(a)≥32, b=a+h, 1≤h≤A.

For odd h, take the least positive integer l with l²>b and 2l+1+h divisible by 4; let s=(2l+1+h)/4. Set

    x=(l+1)²−a, y=l²−b, z=(s−1)²−y.

Then x−y=4s, and the four consecutive roots are l+1,s+1,s−1,l. Since sqrt(b)≤A+1/2, l≤A+5/2. Thus x≤7A+49/4<a, y≤5A+25/4<a; both positive. Also s−1>A/2−1/2, hence z>(A/2−1/2)²−5A−25/4>0 at A≥32. Since s+1≤3A/4+5/2<A, z<a. As before x≠y and any repeated z can be deleted.

For even h, let l=floor(A)+2 and s=l−h/2. Define

    x=(l−1)²−a, y=l²−b, z=s²−y.

Now y−x=2s−1>0, and roots l−1,s−1,s,l certify the walk. Both x,y are positive (l>A+1) and ≤4A+4<a. The center z=b−hl+h²/4 obeys

    z≥a−h(A+1)+h²/4≥a/4−A>0,

because the quadratic decreases for 0≤h≤A. Also z=a+h(1−l+h/4)<a. The same repeated-center deletion gives a simple path of length at most four. This proves the whole cone, not merely its odd-gap part.

## The precise 7·3^j test

For a=(7·3^j−1)/2, b=a+1, the first two rungs j=0,1 are disconnected inside [1,b]. They are 3,4 and 10,11. At j=2, path 31,5,4,32 has length 3. For all j≥3, a≥94 so the sharp universal cutoff gives a bridge of length ≤4. In particular:
- j=3: 94,6,10,26,95 (roots 10,4,6,11).
- j=5: 850,50,146,110,851 (roots 30,14,16,31).

The [prior exact shortest-three-edge classification](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md) rules out three edges on those two rungs, so their shortest distance is exactly four. On the same ladder the Chan–Pak scalar is attained iff j≥2, via the archived 63 witness and multiplication by 3; 7,21 are excluded. Hence confined distance ≤4 now matches the *entire* ladder. But the general theorem demonstrates why this is not a selective global Hamilton-count criterion: it eventually accepts every adjacent pair, and even a growing cone of nonadjacent pairs. A new mark would still be required for a broader tournament correspondence.

## Replay

```python
from math import isqrt
from collections import deque
def dist(a):
    b=a+1
    Q=deque([a]); D={a:0}
    while Q:
        x=Q.popleft()
        if x==b: return D[x]
        for r in range(isqrt(x)+1,isqrt(x+b)+1):
            y=r*r-x
            if y!=x and y not in D:
                D[y]=D[x]+1; Q.append(y)
    return None
miss={a:dist(a) for a in range(1,288) if dist(a) is None or dist(a)>4}
expected={**dict.fromkeys([1,2,3,5,6,7,8,9,10],None),
          **dict.fromkeys([13,25,26,27,28,37,49,50,52,53,55],5),
          **dict.fromkeys([19,29,30],7),14:8,18:11,15:12,17:12,16:13}
assert miss==expected
def bridge(a,h):
    b=a+h
    if h%2:
        l=isqrt(b)+1
        while (2*l+1+h)%4:l+=1
        s=(2*l+1+h)//4
        x=(l+1)**2-a;y=l*l-b;z=(s-1)**2-y
    else:
        l=isqrt(a)+2;s=l-h//2
        x=(l-1)**2-a;y=l*l-b;z=s*s-y
    assert 0<x<a and 0<y<a and 0<z<a and x!=y
    p=[a,x,z,y,b];p=[v for i,v in enumerate(p) if i==0 or v!=p[i-1]]
    assert len(set(p))==len(p)
    assert all(isqrt(u+v)**2==u+v for u,v in zip(p,p[1:]))
    return p
checks=sum(bool(bridge(a,h)) for a in range(1024,4097) for h in range(1,isqrt(a)+1))
assert checks==151440
```

## Connections

[Atlas square-sum endpoint gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/square-sum-endpoints/README.md) keeps marked root labels. [The quadratic ladder fence](https://github.com/eliottcassidy2000/math/blob/main/research/seven-twenty-one-sixty-three-ladder-square-sum-quadratic-fence.md) concerns routes restricted to sparse ladder vertices; our interior points deliberately use the full interval. [The old prescribed-edge absorber](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/SQUARE_SUM_TRANSLATIONS.md) explains why short edge gluing does not imply a simultaneous spanning path. [Cauchy's two-port tournament compiler](https://github.com/eliottcassidy2000/each-problem/commit/3800ef88962c97343dfd2d38564ce8de2478631b) likewise requires named internal contact data even when scalar Hamilton counts agree. These are exact scoped comparisons, not a proof of general Chan–Pak or Collatz.
