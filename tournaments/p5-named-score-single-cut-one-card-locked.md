# A single cut gives the exact repair cost, even if one card is locked

Take two fully prescribed $m$-vertex tournaments $A,B$, cross arcs free. Prescribe outdegree $m-1$ on exactly $m$ named vertices and $m$ on the others. This is the exceptional even case of the [fixed-shore gluing classification](https://github.com/eliottcassidy2000/each-problem/commit/8c72ad3125662e84c46a48e1218de06da7fcfee0). In contrast to the general [nested-cut repair formula](https://github.com/eliottcassidy2000/each-problem/commit/eae89423780158a512594dedf27eeed0f2f461b4), the exact cost here uses only one cut.

For each vertex put $R_v=d_v-\operatorname{out}_{\rm internal}(v)$, its desired number of cross wins. Sort the two lists increasingly, and write $R_A(x),R_B(y)$ for sums of the first $x,y$ entries. Put

$$D=\max_{0\le x,y\le m}(xy-R_A(x)-R_B(y))
=\max_{0\le x\le m}\left[\sum_{v\in B}(x-R_v)_+-R_A(x)\right].$$

**Theorem.** The fewest internal arcs that must be reversed to admit a completion is $D$. This stays true if either card of one's choice is completely locked. Thus a cheaper bank can absorb the whole repair: with nonnegative constant costs $c_A,c_B$ per flip on the two banks, the optimum is $D\min(c_A,c_B)$. If $l$ of the low scores lie in $A$, the worst possible $D$ is $\min(l,m-l)$.

## Proof

Write $S=X\cup Y$ for selected vertices of $A,B$, respectively, of sizes $x,y$. Let $p(S,S^c)$ count prescribed arcs leaving $S$, and let $p_A$ count just those in $A$. Define

$$\Delta(S)=p(S,S^c)+\binom{|S|}{2}-\sum_{v\in S}d_v
=xy-\sum_{v\in S}R_v.$$

Indeed each internal pair of selected sites within a bank contributes one prescribed tail. Each flip can pay at most one unit of any deficit, so $\max_S\Delta(S)=D$ is a lower bound. The second formula follows by taking precisely the positive gains $x-R_v$ on $B$.

Lock $B$. Feasibility with unrestricted changes in $A$ follows from the [single-card completion lemma](https://github.com/eliottcassidy2000/each-problem/commit/f3f71870a0e918a1c526c7089789e7ec97a53d8a): for $s\le m$ selected vertices of which $y$ belong to the fixed bank, the worst required outgoing cut is at least $s(2m-s-1)/2\ge y(m-y)$; use the complementary cut with all directions and high/low labels reversed for $s>m$. These are the tail-assignment flow inequalities.

For completeness, assign potential $h_v$ to each vertex. Each unordered edge contributes the minimum of $h_v+c_e(v)$ over allowed tails, where the cost is one for reversing an $A$ arc and zero otherwise. Subtract $\sum_v d_v h_v$. This is a lower bound on cost, exact at some integral potential: in an optimum, put on each reversible edge directed $u\to v$ the cost difference $c_e(v)-c_e(u)$. No negative directed cycle exists, since reversing it would improve the optimum with the same scores. Add a source with zero-length edges to every vertex. Negated shortest distances make every chosen tail a minimizer; fixed edges have only one choice.

Shift this potential to minimum zero and put $S_i=\{h\ge i\}$, $1\le i\le H=\max h$. Its exact value is

$$\sum_{i=1}^H\Delta(S_i)-\sum_{i=2}^H p_A(S_i,S_{i-1}^c).$$

In fact each pair contributes its minimum potential, and a prescribed downward edge contributes also the level difference when locked, but only one if editable. The subtracted sum removes exactly the repeated charges.

If the first level contains all of $A$, it has nonpositive deficit: $\sum R_v=m^2$, $0\le R_v\le m$, so $\Delta(S_1)=\sum_{v\notin S_1}R_v-m(m-y)\le0$. Drop this layer and its adjacent penalty without decreasing the value. Repeat until the first remaining level misses at least one $A$ vertex or no levels remain.

For any later level $U\subseteq S$ with predecessor $S$ missing a vertex of $A$, write $a=|U\cap A|$, $b=|U\cap B|$, and let $I(U)$ be the count of **incoming** prescribed arcs into $U$ from outside. Direct substitution gives

$$\Delta(U)=\#\{\text{low sites in }U\}-
\frac{a+b+(a-b)^2}{2}-I(U)
\le\min(a,b)-I(U),$$

using integrality of $a-b$. For a single vertex of $A$ outside $S$, its $a$ arcs to $U\cap A$ are each counted either by $I(U)$ or by $p_A(U,S^c)$. Hence every later net term is nonpositive. Only one deficit remains, at most $D$. The same proof locks $A$ instead.

Finally the displayed identity and the low-site bound $\min(a,l)+\min(b,m-l)$ give $\Delta\le l$ and $\Delta\le m-l$, since $(a-b)^2\ge |a-b|$. In each bank orient transitively with lows first and select the first $r=\min(l,m-l)$ sites in both. Then $I=0$, $a=b=r$, and all $2r$ sites are low, giving exactly $r$.

## Consequence for support tests

This is [P5](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105) in the sense of **finite support**, not probability factorization. Use a computable surjection from words onto all completions with these scores. Under the [quartic universal output experiment](https://github.com/eliottcassidy2000/each-problem/commit/ec38d0d375ded368fc1f4f88e5e52c3a8a75c77c) at a universal index, ask whether the decoded board matches the locked card and differs on at most $k$ internal arcs of the other. Exclude failure. The limiting mass is zero for $k<D$ and a universal halting probability for $k\ge D$, by the enumerable-output argument there. Thus the threshold is read off from two sorted lists although the nonzero masses do not have a computable convergence modulus.

## Independent finite replay

The following exhausts all cross matrices and both prescribed cards, with each low count in canonical positions, through $m=4$. Breadth-first Hamming distance with either or neither bank locked agrees in all 20,750 card pairs including the different low counts. At $m=4,l=2$, 3,584 of 4,096 pairs already glue and the worst distance is two.

```python
from itertools import combinations,product
from collections import deque
for m in range(1,5):
    E=list(combinations(range(m),2))
    h=len(E)
    cards=[]
    for k in range(1<<h):
        s=[0]*m
        for t,e in enumerate(E):s[e[k>>t&1]]+=1
        cards.append(s)
    cross=set()
    for z in product(range(2),repeat=m*m):
        cross.add((tuple(sum(z[m*i:m*(i+1)]) for i in range(m)),tuple(m-sum(z[j::m]) for j in range(m))))
    for l in range(m+1):
        hits=[]
        D=[]
        def R(a,c):return tuple(m-(i<c)-u for i,u in enumerate(a))
        for a,b in product(cards,repeat=2):
            x,y=R(a,l),R(b,m-l)
            if (x,y) in cross:hits.append(len(D))
            D.append(max(sum(max(0,t-w) for w in y)-sum(sorted(x)[:t]) for t in range(m+1)))
        for bits in (range(h),range(h,2*h),range(2*h)):
            dist=[-1]*len(D)
            for v in hits:dist[v]=0
            Q=deque(hits)
            while Q:
                v=Q.popleft()
                for j in bits:
                    w=v^(1<<j)
                    if dist[w]==-1:dist[w]=1+dist[v];Q.append(w)
            assert D==dist
        assert max(D)==min(l,m-l)
        print(m,l,len(D),len(hits),max(D))
```
