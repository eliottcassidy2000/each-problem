# S71g transfer: conflict components, universal-vertex rule and five-cycle threshold

Actual pinned [session S71g](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54), index 328/raw329, asserts K3 and P4 obstructions and leaves H=21 open. This provides structural proofs and a small exact finite reducer for the two omitted values, not a proof that all remaining odds occur. OCF denotes H_T=P_T(2), the independent-set polynomial of the graph Omega on simple directed odd cycles, adjacent if they share a vertex.

## 1. Omega components exactly correspond to nontrivial SCCs

First take the hypergraph of directed triangles. If a vertex outside a triangle has mixed orientations to it, some consecutive ordered pair around the directed triangle forms another directed triangle with that vertex. Therefore every outside vertex relative to a triangle-hypergraph component either dominates or is dominated by the entire component, since triangles are connected by shared vertices. Include triangle-isolated vertices as singleton parts. Between two distinct parts all arrows point uniformly. The quotient tournament has no directed triangle (such a triangle would lift and merge three parts), hence is transitive. Each triangle part is strongly connected as a union of strongly connected triangles meeting at vertices. These parts therefore are precisely SCCs. Any directed odd cycle lies in a single SCC, meets some triangle there, and connects to the triangle conflict component. Thus the connected components of Omega are exactly the odd-cycle carriers of nontrivial SCCs.

Moreover each such component has a universal vertex: a strong tournament on n>=3 has a directed cycle of largest odd length n or n−1, by standard tournament pancyclicity. It meets every odd cycle because its complement has size <=1. More generally all cycles of length >=n−2 are universal. Vertex-pancyclicity gives at least two universal cycles for even n (length n−1 cycles must cover the vertices), and at least three for odd n>=5 (a Hamilton cycle plus >=2 cycles of length n−2). This excludes every connected conflict component without a universal vertex, in particular P4. This is strictly more general than the source's finite dominance cascade.

From the [S71e classification](https://github.com/eliottcassidy2000/each-problem/commit/117cedc576013bf6287e0f886da999fb886efb5f), no strong tournament has exactly three odd cycles: triangle count >=n−2 and pancyclicity for n>=5, smaller n has <=2. So K3 is impossible even as one connected component. More generally a connected 4-cycle-vertex conflict graph must be K4: such a strong core is exactly a strong 5 with three triangles and one directed 5-cycle (see [S71f](https://github.com/eliottcassidy2000/each-problem/commit/e57b32bab4b1bf5f484d4e89fe4a0def3f522fd0)); any two 3-sets on 5 sites intersect.

## 2. Sharp threshold for a directed five-cycle

By pancyclicity, a tournament has no simple directed 5-cycle exactly when every SCC has order <=4. Singleton, triangle, strong4 contribute 0,1,2 directed triangles respectively. Consequently the maximum number of triangles without any 5-cycle at order n is

    2 floor(n/4) + 1[n mod4=3].

Optimization: each 4-core contributes two per four vertices whereas a 3-core contributes one per three. Any two 3-cores may be replaced by one 4-core and two singleton sites with the same triangle count. Thus optimize with at most one 3-core, yielding the displayed formula, attained by ordered joins of the prescribed cores. In particular the archived n=7 threshold 4 is exact, but already n=8 has four triangles and no five-cycle (two strong4 blocks). This is an all-order version with the correct growth, not an all-order fixed-four threshold.

## 3. H=7 and H=21: a finite-to-global exact certificate

If H=7 then only three single cycles may contribute, with no two disjoint; equivalently Omega=K3, already impossible. H multiplicative across SCCs. H=21 would require one strong core of count21 (other possibility 3*7 excluded). Every strong tournament of order >=7 has an induced strong tournament on 7 sites, by repeated strong single-vertex deletion. OCF positive monotonicity under induced restriction gives H(T)>=H(T[S]); we only need rule out <=21 in strong7. Each strong7 contains a strong6 with a deleted vertex v. Vertex-pancyclicity gives at least three new odd cycles through v (lengths 3,5,7), each contributing 2 to H. Hence H_7>=H_6+6. Exhaustive n<=6 count has H_min=3,5,9,15 respectively on strong3,4,5,6 and no H21. A putative H_7<=21 thus has H_6=15. There are exactly 1440 labeled such cores, and 62 nontrivial one-site port patterns per core (all are strong extensions); the minimum H_7 over these 89,280 extensions is 25. This independently certifies both omissions at ALL orders, using only 32,768 labeled six-site matrices and the port bank, not a full 7-site census or an assumed missing family.

Actual replay (Python, direct path DP):
```python
from itertools import combinations
def strong(a):
    n=len(a); R=S=1
    for _ in range(n):
        for i in range(n):
            if R>>i&1:R|=a[i]
            if a[i]&S:S|=1<<i
    return R==S==(1<<n)-1
def H(a):
    n=len(a); dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            if dp[s][i]:
                for j in range(n):
                    if not(s>>j&1) and a[i]>>j&1:dp[s|1<<j][j]+=dp[s][i]
    return sum(dp[-1])
def boards(n):
    es=list(combinations(range(n),2))
    for m in range(1<<len(es)):
        a=[0]*n
        for k,(i,j) in enumerate(es):
            if m>>k&1:a[i]|=1<<j
            else:a[j]|=1<<i
        yield a
mins=[]; cores=[]
for n in range(3,7):
    h=[]
    for a in boards(n):
        if strong(a):
            v=H(a); assert v!=21; h.append(v)
            if n==6 and v==15:cores.append(a)
    mins.append(min(h))
assert mins==[3,5,9,15] and len(cores)==1440
mi=10**9; count=0
for a in cores:
    for b in range(1,63):
        c=[x|((not(b>>i&1))<<6) for i,x in enumerate(a)]+[b]
        assert strong(c)
        mi=min(mi,H(c)); count+=1
assert (mi,count)==(25,89280)
```

The source's list of graphs H=21 also merges the two nonisomorphic ways to delete two edges from K6, so there are six, not five, abstract graph types. The finite-to-global certificate avoids this bookkeeping error.

Three archive lenses: [single-core signatures](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4). No claim that all other odds occur or that the first admissible order is optimal.
