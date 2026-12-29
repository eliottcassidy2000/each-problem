# Three-direction staircase tomography: exact integral kernel and Hamilton obstruction

Source: [Opus S329](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62), chronological transfer 1353. The archive uses the fixed backward Hamilton spine, two marginals on the nonconsecutive tiles, and calls them a rotation/Krawtchouk transform. The actual operation is a change of discrete coordinates, not an invertible transform. The range bands number n-2, just like the rows, and their sum is shared.

## Exact all-order result

For n>=3 put D=n-3; tile (i,j) in original vertex indices, j-i>=2, has coordinates (a,b)=(i,j-i-2), a,b>=0, a+b<=D. Encode any integral array by F(X,Y)=sum f_ab X^a Y^b. Its row, range, and head marginals are F(X,1), F(1,Y), F(T,T), respectively; the last is indexed by j-2, not by skip-distance. Together the row and head determine the actual named tournament score vector, since each 1 reverses one arc of the backward transitive baseline. Rows alone do not.

Two arrays have identical first two marginals exactly when their difference belongs to (X-1)(Y-1) Z[X,Y] with degree <=D. Indeed the two monic factors follow by polynomial division and are relatively prime in the UFD. Conversely the product vanishes on both lines. Its coefficient translates for a+b<=D-2 are an integral basis, giving two-read kernel rank binom(D,2) and read rank 2D+1. The same argument works over every field.

With the third (head) marginal also equal, polynomial division by X-Y follows, relatively prime to both earlier factors. The exact difference lattice is

  (X-1)(Y-1)(X-Y) Z[X,Y]_{<=D-3}.

The translate basis has rank binom(D-1,2) when D>=3, and rank 0 otherwise. For n>=5 the joint rank is 3n-9. No rational-only saturation issue occurs: the kernel is an integral lattice and division by the named monic factors stays integral. Mod every prime the same basis is valid. The six-site ghost has signed tiles

  + {(2,1),(0,2),(1,0)}, - {(1,2),(2,0),(0,1)}.

Translated copies are a lattice basis, not a claim that all binary fibers are connected by individually feasible hexagon moves. For a linear observer over any field, the minimum additional independent scalar read count is precisely the nullity. Direct cell reads at (a+2,b+1), a+b<=D-3, attain this number: take the lexicographically largest X exponent of the multiplier first, since X²Y is the leading monomial of the ghost. Repeated triangular elimination recovers the integral multiplier without division by anything but 1.

## Physical Hamilton obstruction

The first three-direction ghost fits at n=6; at n=5 all three margins reconstruct. At n=6 any nonzero binary pair difference is +/- the unshifted ghost; the other four cells are free background. All 16 backgrounds give equal H on both sides (finite exact check below). At n=7 include the common background {(0,4)} with either sign support. All three named marginals and named vertex scores agree, but the Hamilton path counts are 101 and 117. Thus even the third marginal is insufficient for Chan–Pak's physical count; no claim on unrestricted spectrum.

Replay in Python:

```python
from itertools import combinations
P={(2,1),(0,2),(1,0)}; M={(1,2),(2,0),(0,1)}
def H(n,S):
    A=[[0]*n for _ in range(n)]
    for i,j in combinations(range(n),2):
        u,v=(i,j) if (i,j-i-2) in S and j-i>=2 else (j,i)
        A[u][v]=1
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for mask in range(1,1<<n):
        for i in range(n):
            if dp[mask][i]:
                for j in range(n):
                    if not mask>>j&1 and A[i][j]:
                        dp[mask|1<<j][j]+=dp[mask][i]
    return sum(dp[-1])
def margins(n,S):
    return tuple(tuple(sum(f(a,b)==i for a,b in S) for i in range(n-2))
                 for f in (lambda a,b:a,lambda a,b:b,lambda a,b:a+b))
cells={(a,b) for a in range(4) for b in range(4-a)}-P-M
for k in range(len(cells)+1):
    for c in combinations(cells,k):
        assert H(6,P|set(c))==H(6,M|set(c))
C={(0,4)}
assert margins(7,P|C)==margins(7,M|C)
assert (H(7,P|C),H(7,M|C))==(101,117)
```

## Transfer receipts and novelty

The [marked matrix halves atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) suggests preserving both endpoints rather than treating a folded aggregate as a basis. The factor X-Y is precisely the added physical-head constraint. Three additional historical sources considered:
- [Klein S170](https://github.com/eliottcassidy2000/math/commit/a74092be20d86e6e53c3b02c40e4d778f8cbeaa5): boundary-supported triangle-flip linear law; the ghost preserves named scores, hence absolute triangle count by the score identity, yet H separates.
- [Kind-pasteur S4](https://github.com/eliottcassidy2000/math/commit/a6836357fdb6e98f0e88de3a2e4321a855c38e10): moment-convex feasibility versus integral holes. Here there is a stronger exact linear kernel, but real feasibility and binary realizability remain separate.
- [Opus S27](https://github.com/eliottcassidy2000/math/commit/cef0e4e3a96f84821663cbf04016f3ebcac14028): one-sided recursive combs retain a relation between backward branches; here the third projection forces a relation between the two coordinates rather than another independent count.
Peer [Riemann's marked factorial-line counterexample](https://github.com/eliottcassidy2000/each-problem/commit/c66314d769b8ed031afe79f6e5bf163b65dc7143) exemplifies the same loss when two conditional profiles are marginalized. The present result proves exact integral tomography, not real-rootedness of those profiles. No claim that the three-direction ghost is unknown to discrete tomography; the physical spine, exact rank and H counterexample are the extension of this archived session.
