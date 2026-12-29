# The 12-class dyadic gap seam collapses at depth 18

For gaps {2,4,8,2^k}, k=12j with j≥1, the [mod-210 wheel](https://github.com/eliottcassidy2000/each-problem/commit/e7e9f1f1e1f46d6dbaa6f0f83f9f02807df58f4d) permits one 27-gap word. Write D for its long gap. The word is (D,8,4,2)^3, D,2,D, (2,4,8,D)^3. In the half-gap absolute-difference array write X=2^(k−1). At depth 16 its row alternates X−16 and zero, beginning and ending with X−16; depth 17 has ten X−16 entries, and depth 18 has nine zeros. For the 27-gap word the first binary row is already all zero; its apex cannot survive. The depth-16,17,18 rows differ from the k=4 calculation even though both first reach zero at depth 18.

In fact all seven distinct wheel words of lengths 25–27 first reach an all-zero row at depth 18. To verify uniformly in k, carry pairs (a,b) for aX+b; at each comparison orient the difference by the lexicographic sign of (a,b) and verify nonnegativity at X=17. Since the resulting slope is nonnegative this checks the entire ray X≥17. This is integer absolute differencing, not a deduction from parity alone.

The maximum after requiring *prime-tuple admissibility* depends only on j mod 10:
- 27 when j≡0,2,6;
- 26 when j≡1,5,7;
- 25 when j≡3,4,8,9.

For the full word, mod 17 blocks it exactly at odd j, and mod 11 blocks it exactly at j≡3,4 mod 5. After these tests, the truncated words and the one alternative short branch give the stated fallbacks. The code checks all possible extra primes (11,13,17,19,23) over their combined period 330 in j; primes ≥29 have more residue classes than marks. These are also unconditional upper bounds on actual consecutive runs: for k≥12 no run starting at prime ≤23 can get past the gap 23→29 of length 6. Admissibility is not adjacency. No CRT construction of all unmarked positions or actual matching runs is claimed here.

## Replay (Python 3)
```python
from math import gcd
from functools import cache
D=(2,4,8,106)
U=[i for i in range(210) if gcd(i,210)==1]
E={x:[(d,(x+d)%210) for d in D if gcd(x+d,210)==1] for x in U}
@cache
def longest(x):
    return max((1+longest(y) for d,y in E[x]),default=0)
assert max(map(longest,U))==27
W={l:set() for l in (25,26,27)}
def visit(x,w):
    if len(w) in W: W[len(w)].add(w)
    for d,y in E[x]:
        if 1+longest(y)+len(w)>=25:
            visit(y,w+(d,))
for x in U: visit(x,())
assert [len(W[l]) for l in (25,26,27)]==[4,2,1]
def step(a):
    b=[]
    for (u,v),(s,t) in zip(a,a[1:]):
        e,f=s-u,t-v
        if (e,f)<(0,0): e,f=-e,-f
        assert e>=0 and 17*e+f>=0
        b.append((e,f))
    return b
for _,items in W.items():
    for w in items:
        a=[(1,0) if d==106 else (0,d//2) for d in w]
        for level in range(18):
            assert any(pair!=(0,0) for pair in a)
            a=step(a)
        assert all(pair==(0,0) for pair in a)
def fits(w,j,p):
    x=0; s={0}; v=pow(2,12*j,p)
    for d in w:
        x=(x+(v if d==106 else d))%p
        s.add(x)
    return len(s)<p
for j in range(330):
    pbank=(11,13,17,19,23)
    best=max(l for l,ws in W.items() if any(all(fits(w,j,p) for p in pbank) for w in ws))
    assert best==[27,26,27,25,25,26,27,26,25,25][j%10]
```

This is an interior-tape theorem, not a leading-column result for Gilbreath. Compare the [archive's sign-sensitive carry](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2), the [confined windows](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4), and the [finite shape-completion tail](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): the two modular tests select which word can occur, while affine sign checks determine the actual integer evolution.
