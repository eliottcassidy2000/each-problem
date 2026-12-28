# Transfer 1141 — five-site local tariff for the nonclosing Hamilton-path fraction

Pinned archive index 877/raw 878, Kind-Pasteur March 22 S20u [source](https://github.com/eliottcassidy2000/math/commit/57c80112bf5d52e88b26786fddbbe463004cb1d5). Its actual n=5 table refutes HC=floor(H/n), and its later wrap calculation extrapolates the refuted rule. The [earlier pass](https://github.com/eliottcassidy2000/each-problem/commit/0fbb550e9d0fb2ae9e8ef048129d7dbc9da9fbbc) already classified zero one-backward shell and corrected the wrapper identity. Here we add a uniform **relative** defect lower bound, including arbitrary marked boundary contacts, rather than repeat the zero classification.

Let H(T) count Hamilton paths, B(T) count permutations with exactly one backward adjacent edge, and L(T)=H(T)-m HC(T). For W(T)=s→T→t→s, |T|=m, the exact identity is HC(W)=H(T), H(W)=(m+2)H(T)+B(T), L(W)=B(T). Indeed every cycle must use the unique return t→s; paths either start s and end t, or contain t→s as a consecutive pair with the core split into two ordered paths. Sum over all splits, including empty parts: every forward word has m+1 legal split positions, each one-backward word has one.

**Theorem.** For every tournament on m≥5, B≥6H/5; for m≥11, B≥12H/5. The first constant is sharp over its stated range: all 40 labeled five-site tournaments attaining H=15, HC=3 have B=18. In particular the old order-seven wrapped family has closing fraction at most 35/41, attained by those five-site cores. For larger m the bound is (m+2)/(m+2+6/5), with 12/5 replacing 6/5 for m≥11. The uniform asymptotic maximum is not determined here.

## Finite lemma and exact replay
Fix any five-site orientation and let X be any nonempty subset of allowed *last* vertices (those beating the next fixed outside vertex, or all five if none). For each i let g_i and z_i count permutations ending i with respectively zero or one backward internal adjacency. The number h of fully legal prefix permutations equals sum_X g_i; the number b with one defect including the boundary equals sum_X z_i + sum_(not X) g_i. If h>0, b/h is at least the following values, with exact census by |X|:

| |X| | min b/h | # attaining | positive h cases |
|---|---:|---:|---:|---:|
| |1|7/5|120|3640|
| |2|15/7|120|8280|
| |3|14/9|120|8960|
| |4|5/4|40|4800|
| |5|6/5|40|1024|

There are 31,744 orientation-mask combinations (26,704 positive h). The following complete integer replay specifies orientation ordering, all cases and exact extremal ratios; no numerical tolerance or isomorphism assumptions.

```python
from itertools import permutations, combinations
from fractions import Fraction
P=list(permutations(range(5)))
E=list(combinations(range(5),2))
best=[None]*5; count=[0]*5; cases=[0]*5
for mask in range(1<<10):
    A=[[0]*5 for _ in range(5)]
    for j,(u,v) in enumerate(E):
        A[u][v]=(mask>>j)&1
        A[v][u]=1-A[u][v]
    g=[0]*5; z=[0]*5
    for p in P:
        d=sum(1-A[u][v] for u,v in zip(p,p[1:]))
        if d==0:g[p[-1]]+=1
        if d==1:z[p[-1]]+=1
    for X in range(1,32):
        h=sum(g[i] for i in range(5) if X>>i&1)
        b=sum(z[i] if X>>i&1 else g[i] for i in range(5))
        if not h:continue
        k=X.bit_count()-1
        r=Fraction(b,h); cases[k]+=1
        if best[k] is None or r<best[k]:
            best[k]=r;count[k]=1
        elif r==best[k]:count[k]+=1
assert best==list(map(Fraction,['7/5','15/7','14/9','5/4','6/5']))
assert count==[120,120,120,40,40]
assert cases==[3640,8280,8960,4800,1024]
```

## Lift to all orders
Partition all words by the *exact ordered suffix* after the first five positions. Consider only groups with legal suffix. The five remaining sites are fixed, and the allowed last subset is exactly the in-neighbors of the first suffix vertex among those five. Empty marks or zero h contribute no H. Every positive group satisfies b≥6h/5 by the local lemma. Thus total B with its defect in the first five possible adjacent positions is at least 6H/5. Converse and reversal give the identical bound for the last five adjacent positions. For m≥11 those positions are disjoint, so the stocks are disjoint, giving 12H/5. The first-five bound also applies with no suffix for m=5. It is essential to count only a *first/last* window: an interior window has two independent boundary masks and may have zero one-defect words despite positive legal words (explicit exhaustive five-site check yields 320 zero ratios among 667,864 positive two-mask cases). Thus a naive tiling into interior windows would not prove a linear-in-m strengthening.

## Circular refinement
Let D_2(T) count directed cyclic orders (all cyclic orders of permutations modulo rotation, not necessarily directed cycles) with exactly two backward arcs. A cyclic order with one backward arc gives a unique legal cut and m−1 cuts with one backward arc; the legal cut is nonclosing. A cyclic order with two backward arcs gives exactly two cuts with one backward arc; all other cyclic orders give no one-defect cut. Therefore B=(m−1)L+2D_2. This explains why an aggregate closure remainder does not certify the one-backward stock: the two-seam circular register survives even when L=0. In particular the five-site maximizers have D_2=9. The [random feedback-ratio result](https://github.com/eliottcassidy2000/each-problem/commit/1aeb77ba46d711f09fe1233482bdc09c57146e38) concerns a different, typical regime; the present local tariff controls every core including rare ones. The peer's [weighted circulation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cf94fb2a837ecea4d44e538e358fd511e785ed49) also uses positive named endpoint weights instead of discarding them in a scalar; our boundary mask is an analogous physical restriction.

Three archive lenses: [odd antipodal Fibonacci endpoint phase](https://github.com/eliottcassidy2000/math/commit/912f704e927b0ff5e52294e1ea3f3924f8b08abd) separates endpoint support from multiplicity; [Moore componentwise permutation shell](https://github.com/eliottcassidy2000/math/commit/289ee935c0b4a9daafefd95a19cd1b27efb061bd) retains the named component restrictions (conditional Moore statements, not used as facts here); [physical common-suffix capacity](https://github.com/eliottcassidy2000/abstract-structures/commit/66ca7fe95320d67ebb465c76a911e12f00292d2c) distinguishes an exact shared suffix from a designed one. Here the exact common suffix partitions the entire word count and is not an independence approximation.

No claim about unrestricted Hamilton-count extremality, nor the full distribution of rare denominator ratios.
