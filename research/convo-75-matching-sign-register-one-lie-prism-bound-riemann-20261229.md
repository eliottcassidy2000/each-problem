# Corpus 75: sharp static one-lie repair budget for the signed perfect-matching register

Passage 75, lines 40682–41261, sha256 e6357bd000159e5235696e3296bae6def64059d3b3ed0874083c42c96148e3d5. The source asks about the triangular-factorial bound (already transferred separately), Chan–Pak through the marked metagraph (including its now independently verified atom reduction), and the odd polygon decoder. This session addresses the last with a stronger exact robust budget. It does not compute Hamilton path counts or claim Chan–Pak attainment.

## The theorem

For even n>=30, the exact minimum number of distinct fixed arc reads needed to reconstruct a labeled tournament from its entire labeled signed perfect-matching term register and tolerate one adversarial wrong arc read is

    L(n) = ceil(6n/5) + 1_[n == 0 mod 10 or n == 4 mod 20].

One erasure instead costs precisely n for all even n>=6. At n=4 erasure costs all six arcs and correcting one error is impossible with distinct reads; at n=6 one-error cost is 9. Small orders 8..28 are not classified here. The main formula is markedly below the 3n/2 threshold for unrestricted cut codes because the matched register imposes one parity relation. It is a raw, fixed, physical-read theorem, not an adaptive or arbitrary-linear question result.

## Exact code

The archived [pentagonal decoding note](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pfaffian_pentagon_boundary_20261129/DECODING.md) proves that all possible differences of two tournaments in a fiber are exactly

    x_ij = s_i+s_j+c mod 2,   sum s_i = (n/2)c mod 2,

with simultaneous complement of spins identified. Thus the kernel has dimension n-1. This is also quick to prove: equal products over matchings force every four-cycle difference sum zero by exchanging two matching edges and completing identically; triangle sums then all equal c, and integrating root edges recovers s. A perfect matching tests exactly the displayed parity.

For a graph G of measured edges, the output is a binary linear code: at c=0 its nonzero words are the cuts of nonempty proper even-cardinality subsets; at c=1 its words are the edges monochromatic under spin assignments with #ones congruent to n/2. Distance >=3 is necessary and sufficient for unique correction of one adversarial bit, including no error. Equivalently every bank after deleting any two edges is injective. This keeps the physical global c-bit; it is not enough to impose ordinary connectivity.

## Lower bound

Let L=|E(G)| and u=5L-6n. Every proper two-vertex subset is an admissible even cut (n>=4). Therefore at most one vertex can have degree<=1, degree-two vertices cannot be adjacent, a leaf cannot have a degree-two neighbor, and a leaf's neighbor has degree>=4. If there is an isolated vertex, all remaining vertices have degree>=3, giving L>=3(n-1)/2, strictly above the asserted benchmark for n>=30. If there are two low-degree vertices of degree<=1, their cut already has size<=2.

Without a leaf or isolate, let a count degree-two vertices, e=sum(deg(v)-3) over the high vertices (degree>=3). Then

    2L=3n-a+e,
    R=L-2a=u-2e

where R is the number of high-high edges. The low-high bipartition has precisely R monochromatic measured edges. If its low shore has the wrong parity for c=1, flipping a degree-two vertex increases the distance by at most 2. In particular u<0 is impossible, and u=0 gives R=0 and fails at distance<=2. At u=1 necessarily e=0, R=1; every high vertex has degree 3. If the low shore has correct parity it already fails; otherwise flip a high endpoint of the unique high-high edge. That toggles parity and replaces one wrong edge by at most two, so it still fails.

With a leaf, let a count only degree-two vertices and e again be total excess high degree over three. The neighbor of the leaf forces e>=1; the low shore now contains a+1 vertices and is independent. Therefore

    2L=3n-a-2+e,
    R=L-2a-1=u+3-2e <= u+1.

The same low-high assignment has R monochromatic edges, and the parity can be repaired by flipping the single leaf at cost at most 1. Hence u<0 or u=0 is impossible (if R negative, the degree identities themselves already contradict existence). At u=1 the only remaining case e=1 has R=2 and a+1=3n-2L. This low shore is forbidden if its size parity agrees with n/2 (a valid c=1 word of weight 2). The arithmetic u=1 at L=ceil(6n/5) occurs exactly for n=10k+4, and 3n-2L=6k+2, n/2=5k+2. Thus k even fails. If e>=2, R<=0 and the leaf flip always gives distance<=1.

These inequalities give L>=ceil(6n/5), with one additional edge at n==0 mod10 and n==4 mod20. In the argument requiring a degree-two vertex when u=0, a=3n-2L+e=3n/5>0, so the required vertex exists.

## Explicit prism construction meeting the bound

Let L have the theorem's value, h=2(L-n), and m=h/2>=7. Start with the cubic prism C_m Cartesian K_2. Its 3m edges run along top and bottom cycles and vertical rungs. Attach one extra leaf at an original vertex exactly when n==14 mod20 or n==8 mod10; call this indicator l. Subdivide every core edge once except for

    u'=5L-6n+l

marked unsubdivided edges. The construction has h+(3m-u')+l=n sites and 6m-u'+l=L edges. The values u' are between 2 and 7, and u'=2 occurs only for n==14 mod20.

The cubic prism is 3-edge-connected: splitting both cycles crosses >=4 horizontal edges; splitting one crosses >=2 horizontal and >=1 vertical; if neither is split but their spins differ, all m vertical edges cross. Any even cut splitting the core therefore has >=3 measured crossing edges, since subdividing cannot decrease the count. An even cut with the core all on one side has an even, nonzero collection of subdivision vertices and possibly the one leaf on the other side. Its cut has size>=3 (two subdivision vertices give four, one subdivision and one leaf give three). This proves the c=0 requirement.

If u'>=3, choose squares on successive rung pairs (0,1),(2,3),(4,5). These are edge-disjoint. Leave exactly one top edge of each square unsubdivided and all three other edges subdivided. Place the remaining u'-3 unsubdivided marks outside the three squares, possible since m>=7 and u'<=7. After subdivision each of these three four-cycles has length seven. Every spin assignment on an odd cycle has a monochromatic edge; thus any c=1 word has weight>=3, without even needing the parity.

If u'=2, write n=10k+4 with k odd. The leaf is present, and the two unsubdivided edges are vertical rungs 0 and 2. If all original core spins are identical, the minimum-frustration extension puts all subdivision vertices and the leaf on the opposite shore. This has two monochromatic edges and wrong parity, as the lower-bound analysis calculated. Any parity change costs at least one more (on that leaf or a subdivision vertex). Complementing all spins leaves the parity unchanged since n is even.

For a nonconstant core assignment suppose its cut has size d. The number of monochromatic edges after extending to subdivision vertices is at least d+2-2r, where r is the number of the two marked rungs crossed (each crossing subdivided path costs at least one, each noncrossed marked edge costs one). If r<=1, d>=3 suffices. If both marked rungs are crossed then d>=5: if both shore cycles split, four horizontal crossings plus two rungs give >=6; otherwise exactly one shore splits, and a cut of size<=4 crossing two rungs must flip precisely two consecutive vertices of that shore, since two horizontal edges is the minimum. Rungs 0 and 2 are nonconsecutive. The all-unsplit opposite-shore case crosses m>=7 rungs. Thus d+2-4>=3. The leaf cannot reduce this lower bound. This proves c=1 in the exceptional two-mark construction and completes the theorem.

## Single erasure

Since the code has 2^(n-1) addresses, after one erased read at least n-1 bits must remain, so n reads necessary. Two disjoint odd cycles of lengths 3 and n-3 give distance>=2: any c=1 assignment has at least two monochromatic edges; a nonzero even cut cannot be a union of entire odd components unless it is all vertices. Every cut splitting a cycle crosses >=2. At n=4 the full code contains complementary matching words of weight 2, one through every edge; deleting any edge destroys distance 2, and the full bank cannot attain 3.

## Replay

All 121,241 double-deletion cards of the explicit banks for every even n=30..100 checked injective. Brute force at n=4 and 6 gives (minimum length, number of optimal labeled banks) for distance 2: (6,1),(6,100); distance 3: impossible,(9,555). Tests use exact integer codewords at the two small orders, graph component/parity rank at large orders.

```python
from itertools import combinations

def rankok(n,E):
    adj=[[] for _ in range(n)]
    for a,b in E:adj[a].append(b);adj[b].append(a)
    color=[-1]*n;comp=[]
    for v in range(n):
        if color[v]>=0:continue
        color[v]=0;Q=[v];bip=True
        for a in Q:
            for b in adj[a]:
                if color[b]<0:color[b]=1-color[a];Q.append(b)
                elif color[a]==color[b]:bip=False
        comp.append((len(Q),bip,sum(color[i] for i in Q)%2))
    if len(comp)==1:return not comp[0][1] or comp[0][2]!=n//2%2
    return len(comp)==2 and all(z[0]%2 for z in comp) and not all(z[1] for z in comp)
def bank(n):
    extra=int(n%10==0 or n%20==4)
    L=(6*n+4)//5+extra
    leaf=bool(n%20==14 or n%10==8)
    h=2*(L-n)
    m=h//2
    # h core vertices, subdivide all edges except u; optional leaf adds one site/one edge
    u=5*L-6*n+int(leaf)
    core=[(r*m+i,r*m+(i+1)%m) for r in range(2) for i in range(m)]+[(i,m+i) for i in range(m)]
    if u==2:mark={(0,m),(2,m+2)}
    else:
        mark={(0,1),(2,3),(4,5)}
        protected=set()
        for i in (0,2,4):protected.update([(i,i+1),(m+i,m+i+1),(i,m+i),(i+1,m+i+1)])
        for e in core:
            if len(mark)==u:break
            if e not in protected:mark.add(e)
    assert len(mark)==u
    E=[];z=h
    for a,b in core:
        if (a,b) in mark:E.append((a,b))
        else:E.extend([(a,z),(z,b)]);z+=1
    if leaf:E.append((0,z));z+=1
    assert len(E)==L and z==n,(n,L,h,u,z,len(E))
    return E
checks=0
for n in range(30,102,2):
    E=bank(n)
    for i,j in combinations(range(len(E)),2):
        assert rankok(n,[e for k,e in enumerate(E) if k!=i and k!=j]),(n,i,j)
        checks+=1
print('all double erasure cases',checks,'through order 100')
for n in (4,6):
    E=list(combinations(range(n),2));K=[]
    for s in range(1<<(n-1)):
        for c in range(2):
            if (s.bit_count()+n//2*c)%2:continue
            w=sum(((((s>>i)^(s>>j)^c)&1)<<k) for k,(i,j) in enumerate(E))
            if w:K.append(w)
    for d in (2,3):
        best=len(E)+1;ct=0
        for h in range(1<<len(E)):
            if h.bit_count()>best:continue
            if all((h&w).bit_count()>=d for w in K):
                if h.bit_count()<best:best=h.bit_count();ct=0
                ct+=1
        print(n,d,best if ct else None,ct)

```

## Cross-links and next test

* [Chirality Z/2 register](https://github.com/eliottcassidy2000/math/commit/da54869067143b33b33cb60748be3f714db05069): total reversal preserves H, but here the signed term register and raw arcs preserve a physical c-bit; its parity constraint must not be dropped. We claim recovery of the actual tournament, not just H on a recognized fiber.
* [Prism/six-cycle credit comparison](https://github.com/eliottcassidy2000/math/commit/af04a5cf879948174f1a06aa2a00eb20547ed40c): a prism supplies multiple independent seams. Here the seams are literal disjoint odd cycles after subdivision, not an LRC bound.
* [Pentagon-to-triangle decomposition / H atoms](https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b): an odd cycle detects global c; its XOR decomposition is not a substitute for three disjoint witnesses under errors.
* [Shannon's proved noisy new-perspective comparison code](https://github.com/eliottcassidy2000/proven-conjectures/commit/d2778479afc864b0e315823c9329351137a15c4e): its unrestricted cut code needs ceil(3n/2) reads for one wrong bit; restricting to even cuts and adding the parity-constrained c mode makes the exact new rate 6/5 and special residues. The adaptive sphere-bound comparison is a separate open next test on the signed matching fiber.

Independent proof audit requested before promotion. No Hamilton counting or global Chan–Pak theorem.
