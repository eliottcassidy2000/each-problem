# S70 transfer: one-sided B-polynomial is a coarsening register, with first collision at order 12

The [S70 archive setup and research agenda](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) asks about Awan–Bernardi's [B-polynomial](https://arxiv.org/abs/1610.01839), Hepworth–Roff's [reachability homology](https://arxiv.org/abs/2312.01378), and the tournament forward polynomial. Here are exact structural reductions and a new first collision. No claim that the full B-polynomial determines H in all orders.

## Ordered component coarsening

Every tournament has a unique linear condensation order C1→C2→...→Cs (strongly connected components). Set size composition a=(a1,...,as), n=sum a_i. Its entries are 1 or >=3. In B_T(q,y,0), a coloring contributes only when it is weakly increasing along every arc. It is then constant on each strongly connected component and weakly increasing along the entire condensation. Group the successive components receiving equal colors into k contiguous blocks of sizes b1,...,bk. There are binom(q,k) ways to choose their increasing distinct colors. Between different blocks all arcs ascend, so
    B_T(q,y,0)=sum_{contiguous coarsenings b of a} binom(q,len b) y^((n²−sum b_i²)/2).
Here y=1 gives binom(q+s−1,s). The coefficient of binom(q,s) gives sum_{i<j} a_i a_j; the coefficient of binom(q,s−1) records exactly the multiset of adjacent products a_i a_{i+1} via the lost exponent when one separator is removed. If s=2, size sum and product recover both sizes up to reversal. If s=3, call the two adjacent products p,q and total cross weight w. Then a2²=pq/(w−p−q), recovering the center and both end sizes up to reversal. The one-sided B polynomial sees nothing internal to an SCC.

**First size-order collision.** Up to reversal the first two distinct allowed compositions giving the same one-sided B polynomial occur at n=12:
    (1,3,1,4,3) and (1,4,3,1,3).
In fact for all positive a,b with a,b,a+b admissible SCC sizes, the pair
    (a,b,a,a+b,b), (a,a+b,b,a,b)
has the same multiset of *unordered block-sum lists* over all 16 coarsenings, hence the same one-sided B polynomial. For a≠b they are distinct up to reversal. To verify the symbolic claim, encode a=(1,0), b=(0,1). The common multiset of coarsened lists (vector notation p:q; multiplicities after semicolons) is:
    [0:1,0:1,1:0,1:0,1:1];1
    [0:1,0:1,1:0,2:1];1
    [0:1,1:0,1:0,1:2];1
    [0:1,1:0,1:1,1:1];2
    [0:1,1:0,2:2];2
    [0:1,1:1,2:1];2
    [0:1,3:2];1
    [1:0,1:1,1:2];2
    [1:0,2:3];1
    [1:1,2:2];1
    [1:2,2:1];1
    [3:3];1.
This follows by listing the four possible separator bits in each word. Substitution (p,q)↦pa+qb gives the full identity. For actual tournaments choose any strongly connected components of these sizes (e.g. all sizes >=3 admit a directed Hamilton cycle by orienting a cycle first). Not a full B-polynomial collision claim.

Exact first-order census of admissible size compositions modulo reversal, at n=3,...,12, gives total / distinct one-sided B: 2/2,3/3,5/5,8/8,13/13,22/22,37/37,63/63,108/108,186/185. Replay:
```python
from collections import Counter
def compositions(n):
    if not n: yield ();return
    for x in range(1,n+1):
        if x!=2:
            for a in compositions(n-x): yield (x,)+a
def profile(a):
    n=sum(a);s=len(a);P=Counter()
    for cut in range(1<<(s-1)):
        blocks=[];b=0
        for i,x in enumerate(a):
            b+=x
            if i==s-1 or cut>>i&1:blocks.append(b);b=0
        P[len(blocks),(n*n-sum(x*x for x in blocks))//2]+=1
    return tuple(sorted(P.items()))
for n in range(3,13):
    A=[a for a in compositions(n) if a<=a[::-1]]
    print(n,len(A),len(set(map(profile,A))))
assert profile((1,3,1,4,3))==profile((1,4,3,1,3))
```

## Reachability homology loses every tournament distinction

The reachability category is the preorder category with a unique morphism u→v when v is reachable from u; this is the category-nerve model of reachability homology. Every vertex in the final SCC is a terminal object (there is exactly one morphism from each vertex). Its nerve is contractible by the usual terminal-object cone. Thus each nonempty tournament has H_0=Z, higher reachability homology zero, with no characteristic caveat. Every nonempty deletion card has the same property. This settles the S70 reachability question, and explains why the final page of the magnitude-path spectral sequence cannot substitute for the archived nontrivial GLMY classes: in tournaments higher classes must disappear before its terminal limit. It does not give the differential lengths.

## Full B-polynomial vs ordinary forward polynomial

The Awan–Bernardi definition weights ALL arcs whose endpoint colors ascend or descend. With all colors distinct, the leading q-degree sees the total ascending arcs, not just consecutive comparisons. Thus the naive leading-coefficient identification with F_T(x)=sum_permutations x^(number of consecutive forward arcs) fails even on the transitive triangle: all-pair enumerator 1+2x+2x²+x³, consecutive enumerator 1+4x+x². This does not rule out some other functional of full B.

Finite test: enumerate all ordered set partitions (surjections to k ordered colors), accumulating coefficient histograms (k, asc, desc) in the binom(q,k) basis. Comparing exact profiles over all isomorphism classes:
```
n  classes  ordered partitions  distinct B
3     2          13                  2
4     4          75                  3
5    12         541                 10
6    56        4683                 34
7   456       47293                271
```
No entire-B collision with differing H appeared through 7; no full forward-polynomial collision among equal-B boards through 6. Hence this finite search provides NO counterexample to recovery of H from full B. The test enumerates masks lexicographically and marks each full relabeling orbit; each partition is represented by two masks P,Q for ordered pairs i<j with color_i<color_j, color_i>color_j, and k. For arc mask b (1 means i→j for i<j), asc=popcount(b&P)+popcount((~b)&Q), desc=popcount(P|Q)−asc. H is computed by the standard exact last-vertex subset recurrence; F is computed over all permutations. This is a finite census, not an extrapolation.

## Ordered sum and reflected square (peer bridge)

Shannon's [all-positive doubled selector](https://github.com/eliottcassidy2000/each-problem/commit/c445a7dde659dd350491700133c0501131caf2a2) actually has all plus vertices pointing to all minus vertices. Its plus shore is W and minus shore is W^op; with optional fixed center the entire lift is their ordered sum. Every ordinary Hamilton path therefore has its two independent shore paths, exactly H(W)², while the marked anti-involution fixes the diagonal H(W) choices. Plus/minus shores intrinsically differ by score (plus outdegree>=m, minus<=m−1 at 2m), so Aut=Aut(W)×Aut(W) and the marked commuting subgroup is diagonal. More generally every self-converse tournament's SCC list is reflected, and a central component (if present) is self-converse. Writing A for the product of Hamilton counts on one side and C for the central component (empty permitted), H(T)=A²H(C) and marked symmetric count h_tau(T)=A h_tau(C). If H(T) is squarefree, every paired SCC must therefore be a singleton: any nontrivial strong tournament contains a cyclic triple and has at least three Hamilton orders by extending each of its three triangle orders by the standard insertion argument. Thus squarefree H in any self-converse realization reduces to a single strong self-converse core (or singleton/empty for H=1) and balanced singleton padding. This is a useful connection to the S68 strong-core moat; it does not prove H=7 or21 impossible in the unrestricted class.
