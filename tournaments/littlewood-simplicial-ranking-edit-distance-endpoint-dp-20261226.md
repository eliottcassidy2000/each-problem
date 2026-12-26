# Repairing the simplicial ranking toolkit: one endpoint register, exact costs and hardness

Transfer 868/5413 index 604/raw 605: [Opus March 16 S90r](https://github.com/eliottcassidy2000/math/commit/164e6abc193731f5dddff98c1826691dfe0aa57e), including the full original [TournamentRanker](https://github.com/eliottcassidy2000/math/blob/164e6abc193731f5dddff98c1826691dfe0aa57e/04-computation/tournament_rank.py). We distinguish fast recognition of the archive's simplicial-ranking class from minimum-cost repair of data failing it. All input tournaments below are complete, simple and labeled, n>=4.

## 1. O(n²) recognition (inherited classification, new direct implementation)

Use the archived [THM-220](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-220-simplicial-redei.md) classification. A tournament has a unique simplicial ranking iff it is transitive or becomes transitive after reversing its single extreme arc (first loser to last winner in the ranking). For an arc u→v to belong to no transitive triple is equivalent to v→w→u for every other vertex w. This is equivalent to outdegree(u)=1, outdegree(v)=n−2, and u→v. The archived at-most-one noncore-arc argument applies for n>=4.

Therefore no cubic triangle scan or transitive closure is needed for this recognition. Compute scores in O(n²). If the scores are 0,...,n−1, the tournament is transitive, in descending score order. Else find the unique noncore arc by searching each score-one vertex's sole outneighbor for score n−2. If no such arc exists reject. If it is u→v, test the tournament on the remaining n−2 vertices for transitivity by its score sequence. If transitive, the ranking is v, that interior order, u; otherwise reject. The degree criterion is exact and the order is unique. This gives recognition in O(n²), not optimization. A missing pair or a bidirected pair must be rejected before using the theorem.

## 2. Exact endpoint repair formula

Let K(T) be the usual minimum feedback-arc reversal count (Kemeny distance to an acyclic tournament); K(S) denotes the same for the subtournament on S. Define R(T) as minimum reversals to a tournament having a unique simplicial ranking. Trivially

    K(T)−1 <= R(T) <= K(T),

because the extra near-transitive target differs from its transitive order on one arc.

For ordered endpoints i,j, write S=V\{i,j}, and b=1[j→i]. Let I_i=count{x∈S:x→i}, O_j=count{x∈S:j→x}. For all orders with those endpoints the minimum number of backward pairs is

    B(i,j)=K(S)+I_i+O_j+b.

The first/last contributions do not depend on the interior order. The minimum distance to the near-transitive target with those endpoints (whose only backward arc is j→i) is

    P(i,j)=K(S)+I_i+O_j+1−b.

Thus

    R(T)=min(K(T), min_{i≠j} P(i,j)).

The one-unit saving is attained **iff at least one Kemeny-optimal order has its extreme pair backward**. Proof: a near target at distance K−1 would be an order at distance at most K, and must have that extreme pair backward; conversely flipping the status of that one comparison saves one in such an order. This criterion is different from merely knowing that the input is strongly connected.

The repair count is equally exact. In the standard subset DP keep K(S) and the number C(S) of optimal orders; appending a last vertex gives the recurrence

    K(S)=min_v [K(S\{v}) + |N⁺(v)∩(S\{v})|],
    C(S)=sum of C(S\{v}) over minimizing v,
    K(empty)=0, C(empty)=1.

Then count C(V) if the transitive targets have distance R, plus C(V\{i,j}) for every endpoint pair with P(i,j)=R. No duplication occurs: each near target has a unique noncore edge and a unique associated ranking. DP complexity O(n 2^n) combinatorial updates with subset popcounts, memory O(2^n), then O(n²) endpoint reads, plus the bit-cost of storing the integer counts. This produces exact certificates for each candidate endpoint without solving separate factorial-sized order problems.

## 3. SCC tie classification and a strong hardness reduction

If T is not strongly connected, every optimal Kemeny order respects the linearly ordered SCCs: intercomponent inversions can be removed without changing any internal order. Its extreme pair is forward, so R=K.

More precisely, the closest *near-transitive* targets tie distance K iff T has one exceptional component of size n−1 and one singleton, and that component has a Kemeny-optimal order with its extreme pair backward. The number of tied near targets is then exactly the number of those backward-extreme Kemeny orders of the exceptional component.

Proof: a tied near order must have exactly K+1 ordinary backward comparisons, including a backward extreme arc. If the endpoints lie in different SCCs, their backward orientation forces at least n−1 cross-component inversions: the first endpoint precedes all vertices in earlier SCCs and the last endpoint follows all vertices in later SCCs; their union contains at least n−1 pairs. This is >1. If the endpoints lie in one SCC C, every outside vertex creates a cross inversion with at least one endpoint, so |V\C|<=1. Since the input is nonstrong, exactly one outside singleton exists. Its unique insertion giving just one cross inversion is immediately after the first endpoint if it was the preceding SCC, or immediately before the last endpoint if it was the succeeding SCC. The interior SCC order must be Kemeny-optimal with backward extremes. Conversely this insertion yields exactly the required tie. In the other nonstrong case the closest near target has distance K+1 (take any ordinary optimal order and reverse its forward extreme).

In contrast, optimizing R is NP-hard **even for strong input tournaments**, despite O(n²) recognition. By [Alon's theorem on tournament feedback arc set](https://epubs.siam.org/doi/10.1137/050623905), computing K is NP-hard. Given arbitrary tournament T on n>=2 vertices, append two named vertices a,b with all T→a→b→T. The enlarged tournament S is strong. Any order with a before b has at least n cross backward arcs, because every directed triangle (t,a,b) needs a backward comparison and the common arc a→b has none. If b before a, at least one cross arc is backward; the order b,(optimal order of T),a attains exactly one. Thus K(S)=K(T)+1 and the displayed Kemeny optimum has backward extremes (a→b). Hence R(S)=K(T), preserving exact optimization. In fact its closest simplicial targets are all near targets and correspond bijectively to Kemeny-optimal orders of T. The reduction proves no general polynomial-time exact repair algorithm unless P=NP; it does not make the recognition toolkit itself NP-hard.

## 4. Equal transitive inflation preserves the saving bit

Let T[t] replace every vertex of T with a transitive block of t vertices, with all cross arcs prescribed by T. Then

    K(T[t])=t²K(T),
    K(T[t])−R(T[t])=K(T)−R(T).

For any order of T[t], choose one vertex from each block uniformly. The induced base order has at least K(T) backward pairs, while the expected count is precisely the total cross backward pairs divided by t². Internal backward pairs are nonnegative. Contiguous optimal base blocks attain equality. In every optimal fine order all internal block orders must be transitive and *every* choice of one representative from each block must give a Kemeny-optimal base order. A fine order with backward extremes therefore has extremes in distinct blocks, and selecting those two endpoints as representatives gives a base optimum with backward extremes. Conversely inflate an optimal base order having a backward extreme arc. This proves the saving-bit law via the endpoint theorem.

There is a literal strong five-site counterexample to the tempting claim that strong connectivity alone supplies the saving. Mask 41 (lexicographic i<j bits set means i→j) has unique Kemeny-optimal order (4,3,2,0,1), distance K=2, and its extreme pair 4→1 is forward. Hence R=2, not 1, and nine near targets also tie at distance 2 (ten repairs total). Its equal transitive inflations are strong and have no saving at any t, distance 2t². The t=2 and t=3 exact full DP give distances 8 and18; their closest near targets have distance 9 and19 respectively.

## 5. Source-tool homology and incomplete-input audit

The toolkit uses only transitive triangle columns for its beta1. For a **complete** tournament this is indeed enough for GLMY H1: group the forbidden 2-paths a→b→c by their missing shortcut a→c. Here c→a is present. The kernel constraint on their coefficients is zero sum within that group, generated integrally by differences of two paths. For a→b→c and a→d→c, if b→d then the difference boundary is

    ∂(a,b,d) − ∂(b,d,c),

two transitive triangle boundaries; use the reversed difference if d→b. So im ∂2 is identical to the integral span of transitive faces, and hence over every field. This short argument explains why triangle columns work in degree one without discarding actual forbidden-face constraints. It is not a higher-homology equivalence.

For incomplete comparisons this reduction is false: a directed diamond a→b→c, a→d→c with neither shortcut nor b/d pair recorded has no transitive triangle columns, so the code reports rank-one H1 of the graph, while the allowed difference of the two paths fills the square and GLMY H1=0. The source's completeness test also fails to reject a bidirected pair. The dense floating matrix_rank call is not an exact O(n³) integral algorithm (there are O(n²) rows and O(n³) columns). For an exact positive/zero H1 read, use the archived [root-star component proof](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-crypto008-carousel-integral-higher-homology.md), which has unit relations and identifies or kills generators; our audit does not claim new H1 classification. Nor can beta1 by itself certify Arrow impossibility or a social-choice aggregation rule.

## 6. Finite exact replay and reference repair implementation

Using labeled counts through 6 and the earlier verified complete isomorphism banks of sizes 456 and 6880 at 7 and 8, the endpoint DP gives:

    n  convention          strong   strong no-saving
    4  labeled                24        0
    5  labeled               544      120
    6  labeled             22320     3600
    7  isomorphism classes   353      108
    8  isomorphism classes  6008     1723

For the last row 4285 strong classes save one, 1723 do not. Across all banks the nonstrong SCC tie theorem was checked on 11,943 boards, 5,894 tying at K. The strong hardness gadget was checked on every 4- and 5-vertex board (1,088 reductions). At n=5 all 120 orders of mask41 were also independently enumerated to certify its unique ordinary optimum and nine near-optimal targets, not just the DP count. The n7,n8 canonical representatives were reused from the previously verified archive banks rather than independently regenerating those isomorphism censuses in this pass.

Reference Python exact DP (adj[i][j]=1 for i→j). The executed JS version had the same recurrences and explicit SCC checks.

```python
def repair(adj):
    n=len(adj)
    if n<4 or any(len(r)!=n for r in adj) or any(adj[i][i] or
        adj[i][j] not in (0,1) or adj[i][j]+adj[j][i]!=1
        for i in range(n) for j in range(n) if i!=j):
        raise ValueError("complete tournament of order >=4 required")
    full=(1<<n)-1
    O=[sum(adj[i][j]<<j for j in range(n)) for i in range(n)]
    I=[sum(adj[j][i]<<j for j in range(n)) for i in range(n)]
    K=[0]*(full+1); C=[0]*(full+1); C[0]=1
    for S in range(1,full+1):
        pairs=[(K[S^(1<<v)]+(O[v]&(S^(1<<v))).bit_count(),
                C[S^(1<<v)]) for v in range(n) if (S>>v)&1]
        K[S]=min(d for d,_ in pairs)
        C[S]=sum(c for d,c in pairs if d==K[S])
    best=K[full]; count=C[full]
    for i in range(n):
        for j in range(n):
            if i==j: continue
            S=full^(1<<i)^(1<<j)
            d=K[S]+(I[i]&S).bit_count()+(O[j]&S).bit_count()+1-adj[j][i]
            if d<best: best,count=d,C[S]
            elif d==best: count+=C[S]
    return K[full],best,count
# Witness
A=[[0,1,0,0,1],[0,0,0,1,0],[1,1,0,0,0],[1,0,1,0,0],[0,1,1,1,0]]
assert repair(A)==(2,2,10)
```

## Cross-index

* [Simplicial Rédei theorem THM-220](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-220-simplicial-redei.md): recognition classification inherited; repair uses the *named* extreme arc, not the mere count.
* [Two-reversal portal spectral alias](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/tournament-two-reversal-portals-hodge-overlap-alias.md): spectrum is not an edit-optimality certificate, so the endpoint ledger is retained in the DP.
* [Carousel integral fundamental group](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-crypto008-carousel-integral-higher-homology.md): exact H1 proof credited; it diagnoses a different structure from the repair distance.
* [Gauss's regularity repair preserving a named Hamilton path](https://github.com/eliottcassidy2000/each-problem/commit/3bd3e99823ce5f65fd16b2fdf8562fb565fec31b) finds an integral flow cost for a different target. The strong hardness gadget shows why a corresponding general flow formula for this simplicial optimization is not automatic.

Searched the math, each-problem and supporting repositories for the source toolkit, near-transitive repair and Kemeny connections; cited the known structural classification and hardness result. The endpoint recurrence, SCC tie classification and inflation law are the contribution here, not a claim of priority for ordinary feedback-arc algorithms. No changes made to the historical source or third-party work; no universal social-choice, Chan–Pak, or higher-homology claim.
