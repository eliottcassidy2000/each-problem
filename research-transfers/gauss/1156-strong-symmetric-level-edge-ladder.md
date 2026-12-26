# Transfer 1156 — a strong odd-order ladder of Hamilton-neutral flips with nontrivial automorphisms
Source: https://github.com/eliottcassidy2000/math/commit/40f46cca5c39fb04df8035d317cbdbbc41fe1ebc (S20by).
The archive finds only asymmetric classes on Hamilton-level edges through order six. At seven it already fails in the strong class: masks 176 and 184 in lexicographic pair order, bit1 means i→j, differ by arc 0,4, have H=69, both Aut order3, and distinct score multisets (2,2,2,2,4,4,5) and (2,2,2,3,3,4,5). Full orbit census n=7: 456 classes, 136 level edges. Another strong witness 352→353 has H=51 and automorphism orders3→1. Independent enumeration of all 5040 paths and permutations verifies the examples.

## Infinite family, preserving a single physical flip
Use distinguished vertex 0, triangle of vertices 1,2,3, and vertices 5,6. Replace vertex 4 in the first witness by a transitive t-block oriented in index order. Its first k vertices form X and its last b=t−k form Y. Flip 0's comparisons to the first k vertices from the first witness, so 0→X and Y→0. Every block vertex beats the cyclic triangle and loses to 5 and 6; X→Y. Triangle beats 0; 0 beats 5 and 6; 6 beats 5; 5,6 beat the triangle. For k,b>0 the exact Hamilton count is
    H(k,b)=48·2^{k+b}−12·2^k−12·2^b+9.
Proof of all sizes: each run of X or Y is increasing. Any repeated run of either must pass through 0 in the gap, since exiting X reaches Y or the triangle, and exiting Y reaches the triangle or 0; from these lower ports the only escape into that same module passes 0. Thus each has at most two runs. A one-run partition of a transitive block is unique; a two-run partition has 2^k−2 or 2^b−2 possibilities (choose the first nonempty proper subset, order each subset internally). So H is multiaffine in 2^k,2^b. Four direct DP values H(1,1)=153, H(1,2)=H(2,1)=321, H(2,2)=681 uniquely give the displayed formula. Replay below. No extrapolation in t is needed.

At t=2r+1, r≥1, use k=r versus k=r+1. These boards differ in exactly one arc between 0 and the first old Y vertex; the formula is symmetric, so H agrees. Both are strongly connected: 0→X→Y→0, 0→5,6→triangle→0 and all block sites reached via X,Y,5,6. The triangle's rotation is always an automorphism. They are nonisomorphic by the multiset of scores. Triangle scores 2 each; scores of 5,6 are t+3,t+4; block scores consist of interval 4..t+2 plus a repeated b+3, while 0 has score k+2. The two extra values are {r+2,r+4} versus {r+3,r+3}. Thus the family gives genuinely distinct strong classes with nontrivial automorphism groups at every odd order ≥9, joined by one neutral arc flip. Order seven is the original witness. Ordinary source or sink padding extends nontrivial level edges to all orders ≥7, but not strongness.

```python
from functools import lru_cache
from itertools import combinations, permutations
def board(k,b):
    t=k+b; labels=[0,1,2,3]+[4]*t+[5,6]
    n=len(labels); A=[[0]*n for _ in range(n)]
    base={(i,j):176>>q&1 for q,(i,j) in enumerate(combinations(range(7),2))}
    for i,j in combinations(range(n),2):
        u,v=labels[i],labels[j]
        z=1 if u==v else base[u,v]
        if u==0 and v==4: z=int(j<4+k)
        A[i][j],A[j][i]=z,1-z
    return A
def H(A):
    n=len(A)
    @lru_cache(None)
    def f(S,v):
        if S==1<<v: return 1
        return sum(f(S^(1<<v),u) for u in range(n) if u!=v and S>>u&1 and A[u][v])
    return sum(f((1<<n)-1,v) for v in range(n))
assert [H(board(k,b)) for k,b in [(1,1),(1,2),(2,1),(2,2)]]==[153,321,321,681]
for k in range(1,5):
    for b in range(1,5):
        assert H(board(k,b))==48*2**(k+b)-12*2**k-12*2**b+9
```
The JS endpoint DP also checked every k for t≤8, including empty shores. Parmenides's https://github.com/eliottcassidy2000/each-problem/commit/f5c5616bc129b19135a267b2e59289782c4f8770 shows level edges can be essential to a monotone route, but this family says nothing about a global climb or Hamilton maximizers.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943 — kind-pasteur-2026-03-16-S116m15: the 42-to-43 transition — last lossless to first lossy, Euclid's +1
- https://github.com/eliottcassidy2000/math/commit/6ad474d5efcedabea8a428afe91772fb3ee144b5 — death-star-2026-07-16-S33: THM-937 session log + INDEX confirm + close-out
- https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82 — opus-2026-03-06-S23: even r-powers coefficient structure; determinantal approach ruled out
