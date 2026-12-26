# Two exterior blockers: the gap divisible by four permits unbounded cycle rank

Let T be a finite 3-AP-free set of positive offsets from the first proposed exterior point x, and let the second be x+d. An old-old blocker edge joins u to 2u or 2u+d when both are in T. (This is the same model as the [gap 2 mod 4 pseudoforest theorem](https://github.com/eliottcassidy2000/each-problem/commit/f2370f4b15eb24582a8ceab16715b72cc2c02537).) The only potential old point in a progression with both new points is offset d.

**Claim.** For every fixed positive d divisible by 4 and every k≥1, there is a 3-AP-free T avoiding d with a connected blocker graph of cycle rank exactly 2k. T may lie arbitrarily far from x. Its minimum number of old deletions to release both new sites is exactly 8k+ceil(k/2). This is a construction, not an extremizer statement. Combined with the preceding odd-gap forest and 2 mod 4 pseudoforest results, it classifies the gaps for which the pseudoforest conclusion holds universally.

### One template, then an infinite chain

It suffices to use d=4 and multiply every offset by d/4. For integer seed m≥50, row i consists of 2^i m+R_i, with these literal offsets:

    i   R_i
    0   0
    1   0,3,4
    2   4,6,10,12
    3   12,13,16,24
    4   24,26,30,32
    5   52,64

Within one template the edge rule is (i,a) to (i+1,2a) or (i+1,2a+4), where the second coordinate is the row offset. It yields a theta with branch points (2,6) and (3,12), and path lengths 1,9,9. The two ports are (0,0) and (5,52).

Use k templates with seeds m_0=m and m_(j+1)=32m_j+52, identifying the upper port of one with the lower port of the next. Write c=m+52/31 and h=5j+i. Every point is c·2^h+e with e=a−(52/31)2^i and |e|<11. Both representations of a glued port have the same error. The error bound holds uniformly for arbitrarily many templates. Thus the levels are disjoint and ordered, and the whole chain is AP-free: if three distinct points of levels h1,h2,h3 made an AP, the coefficient 2·2^h2−2^h1−2^h3 must be zero (each error contributes in total less than 44<c). Powers of two have no nonconstant AP, so all three levels must agree. Each listed row is AP-free, including the seam row, where the next seed merely repeats the smaller of the two existing points.

Likewise in the edge equation v=2u+4e' with e' in {0,1}, the total error is less than 37<c, so an edge can only advance exactly one level. Across the seam the higher point of the previous top row has offset 64; its prospective successors have offsets 128,132 relative to 64m_j, while the next row supplies only 104,107,108. Hence there are no additional seam edges. The graph is exactly the chain of k theta graphs glued at single vertices, with 17k+1 vertices and 19k edges. Its least offset is m and it avoids 4. The construction can also be viewed as an infinite AP-free offset set, every finite initial segment of complete blocks having the stated rank.

### Exact repair budget

Let a,b in {0,1} mark deletion of a block's lower and upper ports. The minimum cover cost for a block excluding its upper port is the transition matrix B=[[10,8],[9,9]] in order 0,1. Here is a complete template-only certificate (Python):

```python
from itertools import product
rows = [(0,), (0,3,4), (4,6,10,12), (12,13,16,24),
        (24,26,30,32), (52,64)]
V = [(i,a) for i,r in enumerate(rows) for a in r]
E = [(u,v) for u,(i,a) in enumerate(V) for v,(j,b) in enumerate(V)
     if j == i+1 and b in (2*a,2*a+4)]
assert len(V) == 18 and len(E) == 19
B = [[99]*2 for _ in range(2)]
for z in product(range(2), repeat=len(V)):
    if all(z[u] or z[v] for u,v in E):
        a,b = z[V.index((0,0))],z[V.index((5,52))]
        B[a][b] = min(B[a][b],sum(z)-b)
assert B == [[10,8],[9,9]]
```

For the chain sum B over transitions and charge the final port once. Since 2(B_ab−8)≥1+a−b, telescoping gives cost at least 8k+ceil(k/2). Alternating from port state zero attains it. Independent integer replays checked every initial chain through k=20 at m=50,81,5009, using literal progressions and edges.

### Connections and scope

- The [cooperative swap median theorem](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973) keeps physical roles at recombination. Here the upper port is one physical vertex and must be charged only once.
- The [second quartic circuit shell](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291) likewise warns that the next local regime may admit a new obstruction, not just more copies of the previous local type. Here the new graph is already a theta.
- The [rooted quartic quotient](https://github.com/eliottcassidy2000/math/commit/a875ab73a2907426008a6c6a57d2259890c987f0) distinguishes collapse after forgetting marks from genuine equivalence. Keeping both the level and the literal offset detects exactly which links survive between consecutive levels.
- The [two-shift cheap-cover protocol](https://github.com/eliottcassidy2000/each-problem/commit/84ec0cb54332474c66f8bf159bbca117c5084c01) asks for a favorable pair on actual near-extremizers. The present sparse family only rules out universally bounding the cycle rank of its blocker components at 4-divisible gaps. It does not rule out bounded treewidth: these examples have treewidth two. Is that width universal, or do 4-divisible gaps admit larger minors?

Neither signed mean nor the fixed-length asymptotic is proved.
