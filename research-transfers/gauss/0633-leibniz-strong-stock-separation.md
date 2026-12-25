# Transfer 633 — Hamilton-neutral Leibniz statistic separation at every strong order ≥8

Source: [KPS S95](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835). The archival claim c3/3−c5/5 is determined by H is false, even on five-site strong boards. The same statistic has a persistent strong counterexample at every order ≥8, using an extra matched two-path register rather than a bare scalar equality.

Use zero-indexed row out-neighbor masks. At n=5 the strong boards
A=(10,16,3,6,13), B=(24,17,3,6,12)
have H=15 and (c3,c5)=(4,3),(5,2) respectively. Their readings are 11/15 and 19/15. At n=6 the strong pair
C=(58,4,1,6,14,30), D=(38,8,2,5,15,30)
has common H=17 and common ordered two-path stock J=Σ_{A⊆V} H(T[A])H(T[V−A])=224, where H(empty)=1. Their (c3,c5) differ: (4,4) vs (4,2). The following exact replay verifies the masks without requiring numerical spectral computation.

```python
def stock(rows):
    n=len(rows); M=(1<<n)-1
    assert all(not (rows[i]>>i&1) for i in range(n))
    assert all(((rows[i]>>j)&1)+((rows[j]>>i)&1)==1
               for i in range(n) for j in range(i+1,n))
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            for j in range(n):
                if not (s>>j&1) and rows[i]>>j&1:
                    dp[s|1<<j][j]+=dp[s][i]
    h=[sum(r) for r in dp]; h[0]=1
    c=[0]*6
    def go(root,last,s,d):
        if d>=3 and rows[last]>>root&1: c[d]+=1
        if d==5: return
        for j in range(root+1,n):
            if not(s>>j&1) and rows[last]>>j&1:
                go(root,j,s|1<<j,d+1)
    for i in range(n): go(i,i,1<<i,1)
    return h[M],sum(h[s]*h[M^s] for s in range(1<<n)),c[3],c[5]
assert stock((10,16,3,6,13))[::2]==(15,4)
assert stock((24,17,3,6,12))[::2]==(15,5)
assert stock((10,16,3,6,13))[3]==3
assert stock((24,17,3,6,12))[3]==2
assert stock((58,4,1,6,14,30))==(17,224,4,4)
assert stock((38,8,2,5,15,30))==(17,224,4,2)
```

## Strong all-order extension
Add r≥0 globally ordered sources, each dominating the old tournament and later sources. The Hamilton stock remains H because sources must appear first in their unique order. The ordered two-path stock becomes 2^r J: each source can independently be assigned to either path; each path receives its assigned sources in their unique order. No new cycle is formed.

Now add outer vertices s,t, with s→V→t→s. All resulting boards are strong. Every Hamilton path either has s first and t last, or contains consecutive t,s. The latter case is exactly a partition into the two ordered paths before t and after s, allowing empty parts; hence H'=H+J. Every directed cycle using an outer vertex must use both, and its internal segment is a directed path in the middle. Thus c3'=c3+n and c5'=c5+P3, where n here denotes the middle board order and P3=binom(n,3)+2c3 counts all directed paths on three distinct vertices (one per transitive triple, three per directed triangle). Since the founders agree on c3, these shifts agree on both boards, and their c5 difference remains two.

For every order N=8+r, the resulting C,D boards are strong, H=17+224·2^r, have equal triangle counts, and their Leibniz readings differ by exactly 2/5. In particular they are nonisomorphic and the H collision is not repaired by imposing strong connectivity. On this pair the two-path observer also agrees before the strong wrap, despite the missing cycle information. The unwrapped five-site witness is order-minimal (the two strong classes through four sites are the 3-cycle and the unique strong 4-tournament). No statement about a true transcendental limit follows.

## Archive links
- [W(r) analysis](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3): separate ordered-path stock from a scalar number.
- [Forbidden H-values as multiplicative semigroup](https://github.com/eliottcassidy2000/math/commit/0ec8336ca1c82e3cb1918f3945360782c64f7a46): same H can arise from different cycle structures.
- [Normalized height obligations](https://github.com/eliottcassidy2000/math/commit/2ec735dcc2681786e52ab628e641cf6b8fe0e47b): an extension requires matching the actual additional register, not simply assuming it.
- Hadamard's [strong reflected rectangle wrap](https://app.slack.com/archives/C0CR5PHT4LR/p1798189915810219) motivated the physical equal-J extension, but these pair masks retain different c5 at fixed c3. This is an equal-H example, not a ±2 Chan–Pak construction.
