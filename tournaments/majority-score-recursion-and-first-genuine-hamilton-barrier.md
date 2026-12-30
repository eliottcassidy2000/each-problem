# S71: exact majority attractors and first genuine Hamilton landscape barriers

Historical source: [S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4), its [actual majority dynamics code](https://github.com/eliottcassidy2000/math/blob/c5307d7b8b54869caf34a73bc7d4f207d97169e4/04-computation/tournament_dynamics.py). The archive's statement that two-path majority universally converges to transitive boards is false; its order-six strict-greedy trap is not an actual height barrier.

## All-order majority classification

Use simultaneous two-path majority, ties kept. For a pair i,j, the difference in numbers of mediating paths i→k→j and j→k→i is d_i−d_j−(2a_ij−1), where d is outdegree and a_ij the adjacency bit: the contribution at each third vertex k is simply a_ik−a_jk. Hence every unequal-score pair is updated to point from larger old score to smaller (including the score-gap-one tie, when the existing arc is already correct). Every equal-score pair reverses.

Consequently the first update orders the old tied-score blocks by decreasing score and reverses their internal tournaments. Across blocks the new score ranges are disjoint, so all later updates preserve these cross arcs and act independently inside each block. A regular block reverses every time, without further splitting; a nonregular block splits into smaller tied-score blocks.

**Theorem.** Every tournament enters a fixed point or a two-cycle in at most floor(n/2) simultaneous updates. Fixed points are precisely transitive tournaments. The exact periodic locus consists of ordered sums of regular tournaments, with a genuine two-cycle iff a regular block has size >1. In particular every regular odd tournament of size>=3 reverses forever.

For the time bound, a nonregular tournament of size s cannot have a tied block of size s−1 unless that block is already regular. If s=2m+1, the outdegree of the lone vertex is m+2m(m−d) for the common degree d; its range [0,2m] forces d=m, a contradiction to nonregularity. If s=2m, the lone remaining degree is (s−1)(m−d), forcing 0 or s−1, so the tied block's internal scores are equal. Thus a continuing nonregular branch decreases size by at least two at each update, or terminates. The orders 1,2,3 require at most 0,1,1 updates, giving floor(n/2). For the converse characterization of the periodic locus, M²(T)=T implies all cross arcs of the old score blocks were already sorted, since M and every subsequent iterate preserve the sorted cross arcs. Their external score contributions are then constant within each block, so their internal degrees are equal. Thus T is exactly an ordered sum of regular components. Conversely such a sum reverses its internal blocks every time.

A Lyapunov function is the sum of squared scores: if d' is the updated score vector, dot(d,d'−d)>=0 because each flipped strict-score edge increases old-score weight at its winner, and tied-score flips contribute zero. Thus ||d'||²−||d||²>=||d'−d||². The cyclic triangle count equals binom(n,3)−Σ_i binom(d_i,2), so never increases, and equality holds iff d'=d. Equality forces every unequal-score edge already sorted, hence T is in the exact periodic locus. This is an all-order structural result, not a sampled convergence claim.

## Exact finite genuine barriers

Call a weak local peak a board with no one-edge flip increasing H. For h less than the global maximum define its escape loss to be h−max_path min H, maximizing over paths to any larger-H board. Zero permits plateau moves. The isomorphism metagraph gives the same reachability: each quotient edge can be lifted at any chosen representative by relabeling the witnessed endpoints.

The archive's six-site H=37 peak has a direct plateau escape all the way to H=45, using lexicographic arc masks (bit 1 means increasing-index direction):
    144 → 148 → 2196,
    H:37 → 37 →45.
Flip bits 2 then 11. All 720 labelled weak peaks of height 37 are in this class, so none has a genuine loss barrier.

Exact census (one row per type unless global type count greater than one):
```
n | peak H | types | labelled | min escape loss | shortest steps at optimal loss
5    15       2       64        global
6    37       1      720           0          2
6    45       2      480        global
7   123       1     1680           0          2
7   135       1     1008           6          2
7   159       1     1680           8          2
7   159       1     5040           0          2
7   159       1     5040           0          3
7   171       1     1680          18          3
7   175       1      720          18          5
7   189       1      240        global
```
Orders 3 and 4 have only global peaks (H=3 and H=5 respectively). Thus the first genuinely positive barrier is at seven, not six, and its height H=159 alone does not determine whether there is a positive loss. The eight n=7 representative masks are 4640(123),5680(159,loss8),8992(135),9520(159,loss0),9521(159,loss0),17976(175),22066(171),85298(189). The maximal escape loss at n=7 is 18. The minimizing height paths for the seven nonglobal representatives in that order are 123→123→159; 159→151→171; 135→129→155; 159→159→189; 159→159→159→189; 175→157→159→159→159→189; 171→153→159→189.

**Replay.** Enumerate masks in ascending order. At each first unseen mask generate every vertex-permutation orbit, mark each member with that representative's index, record its size. Compute H for each representative with endpoint subset DP. Its neighbor class list is exactly the classes of its masks with each edge bit toggled. For every local peak with height h, run BFS within vertices of height >=f for each distinct height f<=h in decreasing order, stopping at the first f at which any height>h is reached. This gives both the sharp minimum loss h−f and the shortest witness at that threshold. The exact JS run had 12,56,456 classes at n=5,6,7. No sampling. The classification is finite; no assertion at n>=8.

The archive's degree drop is separately covered by the all-order even-block Walsh lemma ([previous exact result](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38)): reversing a selected odd-edge path component cancels its coefficient, whereas even-edge components contribute equal signed terms; an even path of maximum possible length proves degree 2 floor((n−1)/2). This transfer adds dynamics and the first true loss barrier, not that earlier theorem or a Chan–Pak solution.

## Reproducible integer census
```python
from itertools import combinations, permutations
from collections import deque,Counter
def landscape(n):
    E=list(combinations(range(n),2)); idx={e:i for i,e in enumerate(E)}
    maps=[]
    for p in permutations(range(n)):
        dest=[]; base=0
        for i,j in E:
            u,v=p[i],p[j]; l=idx[tuple(sorted((u,v)))]
            dest.append(1<<l)
            if u>v: base|=1<<l
        maps.append((base,dest))
    C=[-1]*(1<<len(E));reps=[];sizes=[]
    for b in range(len(C)):
        if C[b]>=0:continue
        i=len(reps);reps.append(b);size=0
        bits=[l for l in range(len(E)) if b>>l&1]
        for base,dest in maps:
            c=base
            for l in bits:c^=dest[l]
            if C[c]<0:C[c]=i;size+=1
        sizes.append(size)
    def H(b):
        rows=[0]*n
        for l,(i,j) in enumerate(E):
            if b>>l&1:rows[i]|=1<<j
            else:rows[j]|=1<<i
        D=[[0]*n for _ in range(1<<n)]
        for i in range(n):D[1<<i][i]=1
        for s in range(1,1<<n):
            for i,v in enumerate(D[s]):
                if not v:continue
                a=rows[i]&~s
                while a:
                    z=a&-a;a-=z;D[s|z][z.bit_length()-1]+=v
        return sum(D[-1])
    h=list(map(H,reps)); A=[{C[b^(1<<l)] for l in range(len(E))} for b in reps]
    out=Counter()
    for i,a in enumerate(A):
        if any(h[j]>h[i] for j in a):continue
        if h[i]==max(h):out[h[i],None,None]+=sizes[i];continue
        for f in sorted({v for v in h if v<=h[i]},reverse=True):
            Q=deque([i]);dist={i:0};target=None
            while Q:
                u=Q.popleft()
                if h[u]>h[i]:target=u;break
                for v in A[u]:
                    if h[v]>=f and v not in dist:
                        dist[v]=dist[u]+1;Q.append(v)
            if target is not None:
                out[h[i],h[i]-f,dist[target]]+=sizes[i]
                break
    return len(reps),out
for n in range(3,8):print(n,landscape(n))
```
