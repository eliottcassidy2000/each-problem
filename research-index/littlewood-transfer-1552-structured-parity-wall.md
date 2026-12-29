# A parity wall for structured waggly projection defects

Historical source: [kind-pasteur May29 S2, HYP-1759/1760](https://github.com/eliottcassidy2000/math/commit/5c56c586dadce55caa7464079b6bca3f2a5788dc). On the fixed-path tiling cube, a bit flipping tile (lo,hi) toggles the fundamental even subgraph consisting of the chord and the intervening path. Let T denote the converse-merged tournament class and E the even graph class. For a fixed nonzero flip mask h, compare every unordered pair x,x+h and write the defect as (number changing T only minus number changing E only) / number of pairs.

## The all-order parity wall

The even graph difference D(h) is independent of x. Its edge parity is the linear functional

  |D(h)| mod2 = Σ_{(lo,hi) in h} (hi−lo+1) mod2
              = number of even-range tiles in h, mod2.

Symmetric difference adds edge parity, and each fundamental cycle has hi−lo+1 edges. If the value is one, the two even graphs have opposite edge parity for *every* x; graph isomorphism cannot preserve the class. Thus E always changes, there are no T-only or silent-both pairs, and the defect is exactly minus the fraction of T-silent pairs, hence nonpositive.

Consequences:
- Every single even-range tile has this sign constraint, explaining the archived negative local polarity as an exact, all-order obstruction rather than a small-sample correlation.
- A range-r flip has parity n−r when r is even, zero when r is odd. So for odd n every even-range flip is forced E-visible.
- A vertex star at v has parity (number of sites with parity v)−1, since every same-parity pair is nonconsecutive. For even n=2m this is m−1 for all stars; if n≡0 mod4 every star has nonpositive defect. For odd n=2m+1, even labels have parity m and odd labels m−1. In particular the endpoint stars have parity floor((n−1)/2). At every n≡0 or 3 mod4, endpoint stars cannot have the positive defect suggested by HYP-1759.
- Upper strip with upper endpoint j has parity floor(j/2) and lower strip with lower endpoint i has parity floor((n−1−i)/2). Anti-diagonal i+j=s has zero parity for odd s; for even s its parity is the number max(0,s/2−max(0,s−n+1)) of nonconsecutive tiles. These are exact geometric labels for the visibility wall.

There is NO converse derived from edge parity alone at general order. Even parity only removes a necessary obstruction.

## Exact endpoint reversal at order seven

Using the exact n=7 orbit banks of [the preceding transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/ea60239642d1765b90ec7069aad63773cbda8ea8), we get this endpoint comparison (columns silent-both, T-only, E-only, joint, integer T-minus-E):

| n | both silent | T-only | E-only | joint | difference |
|---:|---:|---:|---:|---:|---:|
| 4 | 0 | 0 | 1 | 3 | -1 |
| 5 | 1 | 11 | 1 | 19 | 10 |
| 6 | 2 | 122 | 14 | 374 | 108 |
| 7 | 0 | 0 | 59 | 16325 | -59 |

At n=7 the two endpoint stars have defect −59/16384, reversing the positive n5/6 trend. The complete n7 named star/range table is:

| move | mask | silent both | T-only | E-only | joint | difference |
|---|---:|---:|---:|---:|---:|---:|---:|
| star0 | 31 | 0 | 0 | 59 | 16325 | -59 |
| star1 | 480 | 12 | 1652 | 252 | 14468 | 1400 |
| star2 | 3600 | 0 | 0 | 326 | 16058 | -326 |
| star3 | 12552 | 274 | 1390 | 118 | 14602 | 1272 |
| star4 | 18564 | 0 | 0 | 326 | 16058 | -326 |
| star5 | 9282 | 12 | 1652 | 252 | 14468 | 1400 |
| star6 | 21025 | 0 | 0 | 59 | 16325 | -59 |
| range2 | 26896 | 0 | 0 | 16 | 16368 | -16 |
| range3 | 5256 | 258 | 1102 | 48 | 14976 | 1054 |
| range4 | 580 | 0 | 0 | 140 | 16244 | -140 |
| range5 | 34 | 334 | 2354 | 268 | 13428 | 2086 |
| range6 | 1 | 0 | 0 | 520 | 15864 | -520 |

The mask order is ascending lower endpoint then descending upper endpoint, bit one means lo->hi. Labels that name the same mask deliberately give the same experiment. Use the complete class labels T,E arrays from the preceding replay and evaluate:

```python
def profile(h):
    c=[0]*4
    for x in range(N):
        y=x^h
        if x<y: c[int(T[x]!=T[y])+2*int(E[x]!=E[y])]+=1
    return c
for v in range(n):
    print("star", v, profile(sum(1<<k for k,(i,j) in enumerate(tiles) if v in (i,j))))
for r in range(2,n):
    print("range", r, profile(sum(1<<k for k,(i,j) in enumerate(tiles) if j-i==r)))
```

## Is parity sufficient for some silent pair?

The displacement set of E is the union of differences of charts within each E fiber, not their linear span. In graph coordinates it asks: is a specified even-degree graph the symmetric difference of two isomorphic even-degree graphs on the same labels? The previous parity proof implies its edge count must be even. We exactly exhaust the whole mask space through n=7, and find NO other obstruction:

| n | masks total | even-edge masks | even-edge masks with an actual E-silent pair |
|---:|---:|---:|---:|
| 3 | 2 | 1 | 1 |
| 4 | 8 | 4 | 4 |
| 5 | 64 | 32 | 32 |
| 6 | 1024 | 512 | 512 |
| 7 | 32768 | 16384 | 16384 |

Include the zero mask, realized trivially by identical graphs; every nonzero realized mask has distinct charts. Exact test:
```python
seen=set()
for f in EF:
    for i,x in enumerate(f):
        seen.update(x^y for y in f[:i+1])
expected={h for h in range(N)
          if sum((h>>k)&1 for k,(i,j) in enumerate(tiles) if (j-i)%2==0)%2==0}
assert seen==expected
```

This is an actual existence statement for every eligible mask at these orders, not just linear span. The all-order sufficiency of even edge count is now a precise conjecture with this finite base. It is substantially different from a count of all silent pairs or the fixed-radius synchronization asymptotic.

## Connections

Three archive roots: [tiling diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [graded path parity](https://github.com/eliottcassidy2000/math/commit/bc4875b25dbd44234269c141b03d45c86d0d665b), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). The [peer's universal cleared harmonic-lift index](https://github.com/eliottcassidy2000/each-problem/commit/782f1faef05066a8d0e6b03c63864faf6ca543ea) gives an actual even-edge parity sublattice for odd n, rather than just rational cycle-span. Our finite displacement set equals an analogous parity hyperplane, but the fact that a lattice is generated by lifts is NOT a proof that every vector is a single graph displacement. This is a rigorous structural sign correction to HYP-1759/1760, not a tournament reconstruction or general Chan–Pak closure.
