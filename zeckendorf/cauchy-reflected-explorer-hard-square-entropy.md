# Folded Zeckendorf tournament tiles have two-dimensional hard-square entropy

Transfer 1494, source [Oracle May 10 S4](https://github.com/eliottcassidy2000/math/commit/dc55194fee6b218fd175c3396e753f60f62e8b1e), literal explorer order and reflection. Here reflection is NOT reversal of the row-major word, and the distinction produces a two-dimensional rather than a one-dimensional constrained code.

Write L=n−3. The nonspine cells are (a,b) with a,b≥0 and a+b≤L, where b=y−1 and a=n−x in the source's explorer coordinates. They are ordered by increasing b, then increasing a. The source reflection is (a,b)↔(b,a). Require reflected bits equal and no two consecutive explorer bits active (Zeckendorf constraint).

**Exact graph.** Let D_L={(a,b):0≤b≤a, a+b≤L}; its size N_L=floor((L+2)^2/4). A reflected bit assignment is one binary variable per site of D_L. Within-row Zeckendorf forbidden pairs are horizontal unit edges, which after reflection become the horizontal and vertical unit edges of the square lattice induced on D_L. Conversely every such unit edge arises by choosing its horizontal representative (swap coordinates for a vertical edge). The only additional adjacency tests are row seams:
   (L−b,b) ↔ (0,b+1), for b=0,...,L−1,
with endpoints sorted into D_L. The first is on a+b=L and the second on b=0. Thus all extra edges, and any self-loop, are on the boundary. A self-loop means that orbit is forced inactive. This is the literal quotient graph; no approximation is involved. At n=4 the unique seam loops on one orbit and the count is 2 rather than the count of a plain two-site path.

For q symbols with no adjacent nonzero and equal symbols on reflection orbits, use activity w=q−1. The count is exactly the hard-core partition function ∑ w^|I| over independent sets I of this graph, forcing loop sites absent. Each *orbit* carries one symbol, not an independent pair of colors.

## Thermodynamic result, proved with elementary blocks

Define Z_k(w) to be the weighted independent-set count of a k×k ordinary open square grid, h(w)=lim_{k→∞} k^(−2)log Z_k(w) (natural logs). Existence and sufficient bounds are elementary: cover a large square by k×k blocks and discard interblock edges for an upper bound; for a lower bound separate k×k blocks by one row and column forced zero. Uncovered strips have at most (1+w) choices per site. Hence for every positive w,
   log Z_k(w)/(k+1)^2 ≤ liminf ≤ limsup ≤ log Z_k(w)/k².
Since log Z_k≤k² log(1+w), the difference is O_w(1/k); sending k→∞ proves the limit and log Z_k=h(w)k²+O_w(k).

Deleting the two boundary sets a+b=L and b=0 from D_L removes O(L) sites so deletes every extra seam. Forcing those sites zero gives a lower bound, and erasing seam constraints gives an upper bound. The two ordinary-grid partition functions differ by at most a factor (1+w)^O(L) (restrict a configuration to the interior, then permit arbitrary deleted sites). Tile D_L with k×k boxes, discarding a boundary strip of O(Lk+k²) sites. Ignore interblock edges above, and insert one-row/column zero guards below. In both directions the loss is bounded by O_w(L²/k+Lk+k²), using the square estimate just established. Taking k=floor(√L) gives
   log Z_fold(n,q) = h(q−1) N_L + O_q(n^(3/2))
                  = h(q−1) n²/4 + O_q(n^(3/2)).
Therefore a genuine two-dimensional entropy constant, not a power of a Fibonacci growth factor, governs the reflected explorer tilings.

For binary activity, h(1)≥(log 2)/2 by allowing any subset of one checkerboard color. For an upper bound partition the square into two-row ladders and discard between-ladder edges. Each ladder column can be 00,10,01, with transfer [[1,1,1],[1,0,1],[1,1,0]] of spectral radius 1+√2, yielding h(1)≤(log(1+√2))/2 < log φ. In particular the reflected count is exponentially smaller even than φ^N_L (the hypothetical one-dimensional Fibonacci word on its orbit variables). The ordinary unreflected explorer count is F_{m+2}, m=(n−1)(n−2)/2 ∼ n²/2. Thus
  log(Z_fold / F_{m+2}) = (h(1)/4−(log φ)/2)n²+O(n^(3/2)),
a strictly negative quadratic rate. No numerical approximation to the hard-square constant is needed for this proof.

## Exact finite values and reproducible replay

n=3,...,13 give counts 2,2,7,16,57,191,1102,5440,46889,350271,4526009. Direct enumeration of orbit assignments through n=9 agreed with exact graph deletion recurrence, and the latter was used for the remaining rows. Here is an integer-only implementation:

```python
from functools import lru_cache
def folded(n,q=2):
    L=n-3
    T=[(a,b) for b in range(L+1) for a in range(L-b+1)]
    D=[(a,b) for a,b in T if a>=b]
    ix={v:i for i,v in enumerate(D)}
    o=[ix[max(a,b),min(a,b)] for a,b in T]
    adj=[0]*len(D);bad=0
    for a,b in zip(o,o[1:]):
        if a==b: bad|=1<<a
        else:
            adj[a]|=1<<b
            adj[b]|=1<<a
    @lru_cache(None)
    def Z(M):
        if not M:return 1
        bit=M&-M;i=bit.bit_length()-1;N=M^bit
        return Z(N)+(q-1)*Z(N&~adj[i])
    return Z(((1<<len(D))-1)&~bad)
assert [folded(n) for n in range(3,14)]==[2,2,7,16,57,191,1102,5440,46889,350271,4526009]
```

This neither counts all Hamilton-path representations of a self-converse class nor asserts that their reflection representatives are uniformly distributed. The selection is the actual fixed explorer chart.

Three archive lenses: [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) treats the named grid cells; [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) gives the exact activity variable; [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) separates the seam from the interior. Shannon's [optimal q-ary Zeckendorf detector](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae28c7f78ec1f06d7d7f32da5d4d48d0874b8c83) applies to a path, not this folded grid: the new two-dimensional carrier changes the matching problem. This is a structural entropy bridge rather than a claim about all tournament symmetries.
