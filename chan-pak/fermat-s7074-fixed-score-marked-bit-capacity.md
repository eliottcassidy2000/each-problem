# S7074 — universal fixed-score marked bits and degree-preserving polynomial tests

Source: chronological archive base 2372 (expanded 7074), pinned 7aa86d85a019c1b5744e217af7c38e608234b470, [tournament_matrix_identity_carrier_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_matrix_identity_carrier_20261207). Read README.md, BINARY-CARRIERS.md and replay.cjs in full. The source proves unrestricted adjacency word tests, explicit stage products and an optimal arbitrary-decoder bit carrier. Here the new constraint is that every input orientation must extend to **one fixed named score vector**, and the word test preserves regularity even before decoding.

## 1. Exact universal cut criterion

Let H be a simple undirected graph on N labelled vertices. Its edges are independent physical bits, telling us their tournament directions; other comparisons may be chosen as a function of the input. Given an integral target outdegree vector d with sum binom(N,2), define
b(S)=sum_{v in S} d_v - binom(|S|,2),
and c(S)=|S|(N-|S|).
Every orientation of H extends to a tournament with scores d iff for every S,
    |delta_H(S)| <= min(b(S), c(S)-b(S)).
Necessity: orient every marked edge crossing S outward, or inward, and compare the exact target outgoing cut count b(S).

For sufficiency fix any bit assignment. Let G be the graph of unmarked comparisons, r_v=d_v-outdeg_H(v). The singleton inequalities give nonnegative r_v. Assign each edge of G to one endpoint (its tail), using exactly r_v endpoint slots. Hall's theorem for the bipartite graph of edges versus endpoint slots gives precisely the inequalities sum_{v in S} r_v>=|E_G(S)|. Indeed any set of edges has endpoints S and cardinality at most |E_G(S)|; conversely take all internal edges of S. Total slots equal |E_G|. The inequality after substitution is b(S)>=out_H(S,V\S), true by the cut criterion. This proves actual completion, and a deterministic matching algorithm supplies a decoder-compatible completion.

## 2. Sharp capacity over ALL fixed score vectors

For N>=2 the maximum number of independently assignable named comparisons under any one fixed score vector is
    floor((N-1)^2/4).
At odd order N=2m+1 the maximizing marked graph must be K_(m+1) disjoint K_m and the target must be regular. At even order N=2m the maximizing marked graph must be two K_m, exactly the two score shores of a near-regular vector (one score m, one m-1). These descriptions are sufficient, necessary, and unique for a fixed bipartition.

Odd upper bound: singleton cuts give degree_H<=m, and a pair of degree-m vertices must be adjacent, since their cut otherwise has size 2m, exceeding half the complete cut 2m-1. Thus at most m+1 vertices have degree m, and sum degrees <= (m+1)m + m(m-1)=2m². Equality forces the large clique with no other neighbors and a complete remaining m-vertex shore. All large-clique scores are m by singleton capacity. At equality a cut containing one vertex from each shore has |delta_H|=2m-1=c/2, so its target b=c/2 forces the small-shore score also m. Conversely for a cut with x vertices in the large shore and y in the small,
    c-2|delta_H| = (x-y)^2-(x-y) >= 0.
This is always nonnegative for integer x-y, and the required regular target is b=c/2.

Even upper bound: each degree_H<=m-1 by the singleton criterion, hence at most m(m-1) edges. At equality all marked degrees are m-1, all scores are m or m-1, and exactly m are of each. For a pair in the same score shore, min(b,c-b)=2m-3, strictly less than their marked cut size 2m-2 if not adjacent. So each shore is a clique. Conversely for x high and y low vertices, c-2|delta_H|=(x-y)^2 while |2b-c|=|x-y|, and the desired inequality follows from integer squares.

Corollary: to hold n² independent binary matrix entries on n² named comparisons, **minimum order is 2n+1** when every completion must have a fixed score vector. At that order the two-clique mark chart is forced. Read the entries directly, then the source's signed matrix-unit decoder transports them exactly. This does not assert optimality when one allows nonlinear encoding into globally correlated directions instead of literal independent bit positions. At n=8 the original unrestricted carrier has order12 with two spare comparisons; fixed-score literal independence raises the optimum to17. The sharp quadratic is the same as the strongly connected odd-cycle minimum discussed in the Chan–Pak lane, but the equality carriers and observables are different.

## 3. Every noncommutative polynomial is tested by regular tournaments alone

Let P be a nonzero free noncommutative polynomial over any commutative unital ring and choose a maximal-degree word w=w1...wd with nonzero coefficient (d>=1). Start every input matrix with the same regular carousel on Z/(2d+1), steps 1,...,d. Put x_i=i (0<=i<=d), and fresh z_j=d+j for 1<=j<=d. Each triple (x_(j-1),x_j,z_j) is a directed cycle: the three increments modulo 2d+1 are 1,d,d. These triangles are edge-disjoint and share only consecutive spine endpoints.

For independent bits t_j, retain triangle j in the input matrix assigned to letter w_j if t_j=1, reverse all three arcs if t_j=0. All matrices remain regular, and reversing any subset keeps the same named outdegrees. Apply all d finite differences to the (x_0,x_d) entry of P. Any surviving monomial walk must use an edge from every one of the d triangle switches; since the word degree is at most d, it uses exactly one arc from each. The union of the triangles is a chain joined at the spine vertices, so its unique length-d walk from x0 to xd is the direct forward spine. It reads exactly w and its product is t1...td. The mixed difference equals the coefficient of w. Thus at least one setting witnesses P!=0, over every characteristic, including characteristic two (and arbitrary scalar rings). A nonzero constant is detected at order1.

Consequently imposing regularity and strong connectivity creates no additional universal polynomial identities across variable sizes. This is a 2d+1 vertex upper bound, not an assertion that every shorter possible certificate must fail. It differs from the source's d+1-vertex unrestricted telescope. No division by 2 or normalization is used.

## 4. Independent exact replays

The cut criterion was enumerated on every labelled marked graph for N=2 through7, using the regular score vector at odd order and a fixed pair of named score shores at even order. Table N : (admissible, maximum bits, maximizers):
2:(1,0,1), 3:(4,1,3), 4:(8,2,1), 5:(166,4,10), 6:(1006,6,1), 7:(99516,9,35). The number of examined graphs is sum 2^binom(N,2)=2,131,018. For odd orders, maximizers are binom(N,m) choices of the small shore; even shores fixed, unique. The cut test with a degree/pair prefilter at odd order makes this replay small.

Separate integer replay formed both actual input matrices for every binary word w of length d=1..5 and all 2^d settings, checked every row remained regular, and evaluated every word v of length d. All 1364 mixed-difference entries are Kronecker deltas; 1364 settings across chosen w. A reproducible compact Python version is:

```python
from itertools import combinations, product
def cut_census(N):
    m=N//2; E=list(combinations(range(N),2))
    d=[m]*N if N%2 else [m]*m+[m-1]*m
    cuts=[]
    for S in range(1,1<<(N-1)):
        a=[i for i in range(N) if S>>i&1]
        b=sum(d[i] for i in a)-len(a)*(len(a)-1)//2
        c=len(a)*(N-len(a))
        mask=sum(1<<k for k,(i,j) in enumerate(E) if ((S>>i)^(S>>j))&1)
        cuts.append((mask,min(b,c-b)))
    valid=0;best=-1;ways=0
    star=[sum(1<<k for k,e in enumerate(E) if i in e) for i in range(N)]
    for H in range(1<<len(E)):
        if any((H&star[i]).bit_count()>min(d[i],N-1-d[i]) for i in range(N)):continue
        if not all((H&M).bit_count()<=cap for M,cap in cuts): continue
        valid+=1; b=H.bit_count()
        if b>best:best=b;ways=1
        elif b==best:ways+=1
    return valid,best,ways
assert [cut_census(N) for N in range(2,8)]==[
 (1,0,1),(4,1,3),(8,2,1),(166,4,10),(1006,6,1),(99516,9,35)]
for d in range(1,6):
    N=2*d+1; words=list(product(range(2),repeat=d))
    for w in words:
        totals={v:0 for v in words}
        for t in words:
            A=[[[int(1<=(j-i)%N<=d) for j in range(N)]
                   for i in range(N)] for _ in range(2)]
            for j,(letter,bit) in enumerate(zip(w,t),start=1):
                if not bit:
                    for a,b in [(j-1,j),(j,j+d),(j+d,j-1)]:
                        A[letter][a][b]^=1;A[letter][b][a]^=1
            assert all(sum(row)==d for M in A for row in M)
            sign=(-1)**(d-sum(t))
            for v in words:
                r=[1]+[0]*(N-1)
                for l in v:
                    r=[sum(r[i]*A[l][i][j] for i in range(N)) for j in range(N)]
                totals[v]+=sign*r[d]
        assert all(totals[v]==int(v==w) for v in words)
```

### Limits and peer bridge
The physical score constraint is exactly a family of cut inequalities, not a Bernoulli independent model. It complements Ramanujan's weighted apex-cut extension grammar: his weighted cut gives Hamilton counts from a fixed parent; here unweighted named cut capacity decides whether every physical input can be realized in a fixed score class. Chan–Pak height realization is still a separate problem. The negative Collatz corridor reports likewise distinguish a full phase address from the actual available k; these graph cut inequalities do not enforce integer orbit realization. The tested regular polynomial identities do not determine Hamilton count or solve Collatz.
