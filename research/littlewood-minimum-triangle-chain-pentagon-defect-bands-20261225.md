# Minimum triangles force an interval chain; the pentagon defect has a sharp near-end law

Transfer 591/5413 index 327, [Opus S71f](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f). The source asks why exactly three triangles force an odd number of pentagons at order five or six. Its pigeonhole explanation for the alpha_1=3 restriction is not a proof for arbitrary intersecting triples; the [preceding component proof](https://github.com/eliottcassidy2000/each-problem/commit/950d25a2227e444a701bf1a78695e98bb9c03c92) already closes that restriction. This transfer derives an exact all-order solution of the *minimum-triangle* geometry, and sharp first and second pentagon rungs inside it. The known interval-cycle normal form is inherited from [Session192](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md), rather than claimed new.

## 1. Recognition from the minimum score defect

A strong tournament on n vertices has at least n−2 triangles. Equality is exactly the generalized interval chains allowing unit parts. This characterization follows directly from the score/cut identity, and it supplies a canonical enumeration of the entire min-triangle class (not just the Busch-minimum Hamilton class).

Sort the vertices by nondecreasing outdegree d_i (i=0,...,n−1). Every proper prefix of k vertices has at least one outgoing arc to its complement, so sum_{i<k}d_i >= binom(k,2)+1. The ascending score vector d*=(1,1,2,...,n−2,n−2) meets every such inequality with equality. It majorizes all strong score lists in the usual reversed descending convention. The cyclic triangle identity c3=binom(n,3)−sum binom(d_i,2), together with strict convexity of the quadratic, shows c3>=n−2, with equality only if the sorted scores are exactly d*. The value follows by direct summation.

At equality every prefix has exactly one outgoing arc. For any arc i→j with i<j, its covered prefix cuts are i+1,...,j. These intervals partition the complete set of n−1 cuts. Therefore the forward-in-index arcs necessarily form one chain b_0=0<b_1<...<b_r=n−1, arcs b_i→b_(i+1), and all other arcs point down the index. Conversely such a board is strong for n>=3. The endpoints of the upward chain reach one another in the forward direction, any intermediate off-chain vertex is reachable from the final endpoint and can reach the initial endpoint, and the initial and final endpoints communicate in reverse through either the direct reverse arc (r>=2) or an interior vertex (r=1,n>=3). The score list agrees with d*, as each internal boundary loses one downward arc and gains one upward arc; the two extreme scores shift by one. This proves recognition.

For n>=4 the only score ties are the first two and last two positions. Choose their order by placing the tail of their mutual arc first; this convention makes both end parts p_1=b_1−b_0 and p_r=b_r−b_(r−1) equal to 1. More explicitly swapping the first two if the first part exceeds 1 splits that part into 1 and p_1−1; the last similarly splits at its end. The normalized order is uniquely defined by the scores and those two arcs, hence rigid. Remaining positive parts give an arbitrary composition of n−3. There are exactly 2^(n−4) isomorphism classes, each with n! labelings, for every n>=4. The triangle at n=3 is exceptional and has one class. This is the arbitrary-unit extension of the rigidity argument in [THM-4744](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md), which focused on parts >=2. No literature priority claim is made.

## 2. The exact five-cycle register

A directed cycle crosses any active prefix cut once upwards and once downwards because exactly one upward arc is available. Thus its ascending arcs are a contiguous segment of the boundary chain, and the descending return uses any subset of the nonboundary vertices inside that segment, in decreasing order. The one-block empty return would be an impossible 2-cycle and is excluded. This is the inherited normal form with the order reversed.

Put d_i=p_i−1>=0, i=1,...,r, so sum d_i=n−1−r. A segment of k successive blocks contributes
c_l contribution = binom(sum_segment d_i, l−k−1)
for l>=3, interpreting an out-of-range binomial as zero. In particular
c3=sum_i d_i+r−1=n−2,
c5=sum_i binom(d_i,3)
    +sum_i binom(d_i+d_(i+1),2)
    +sum_i(d_i+d_(i+1)+d_(i+2))
    +(r−3)_+.
This pentagon read is a finite local stencil of widths 1,2,3,4 with no cycle enumeration.

Say E=c5−(n−4) for n>=5. In canonical order d_1=d_r=0. For r>=4, every block occurs in at least one length-three window. If m_i is its multiplicity, the exact excess is
E=sum_i(m_i−1)d_i +sum_i binom(d_i+d_(i+1),2)+sum_i binom(d_i,3).
For r>=4, m_i=2 at i=2,r−1 and m_i=3 at i=3,...,r−2 (when present); end values are 1 but the ends have d_i=0. This is the hidden boundary-weight difference: one skipped site next to an end costs one, elsewhere costs two before adjacency penalties.

For n>=6 the exceptional normalized case r=3 has single middle d=n−4>=2 and E=2 binom(d,2)+binom(d,3)>=2. The case r<=2 cannot occur in that size. Therefore:

* E=0 has exactly one class, the all-unit generalized chain.
* E=1 has exactly two classes, a single part 2 in the second or penultimate block, converse to one another.
* For n>=8, E=2 has exactly n−5 classes: one unit excess in any bulk block (n−6 choices), or both marked near-end blocks with unit excess (1 choice); their windows do not touch.
* For n>=8, E=3 has exactly 2(n−8) classes: one near-end mark and one nonadjacent bulk mark, with no other marks. At n=8 this means none. The r=3 exceptional case is too expensive, and an amplitude-two near-end mark costs at least four.

At n=5 both canonical classes (parts 1,1,1,1 and 1,2,1) have c3=3,c5=1. Hence the source's t3=3 parity assertion for n=5,6 is actually an exact count: any board with exactly three directed triangles decomposes into singleton padding and either a strong 5-card, a strong 4-card plus a triangle, or three triangles, since any larger strong component requires at least four triangles. In n<=6 only the first fits and has exactly one pentagon. In n>=7 the other alternatives have no pentagons, so a uniform odd parity claim without the order restriction is false. No mysterious number-theoretic exception is needed.

## 3. Fixed-defect asymptotic class count

Write N_t(n) for the number of min-triangle strong isomorphism classes with c5=n−4+t. For fixed t>=2 and n→∞, r>=4 (the exceptional r=3 cost grows cubically), and sum d_i<=t because every nonzero canonical site costs at least one. Hence r=n−1−O(t), and a choice of b distinct bulk positions contributes O_t(n^b). The two distinguished near-end positions have only bounded choices.

For t=2k, the only choices with k free bulk positions must have each of their d_i=1, all nonadjacent, and exactly zero near-end marks. Their count is n^k/k!+O_k(n^(k−1)) by ordinary subset counting (excluding adjacent choices costs O(n^(k−1))); all other arrangements have fewer bulk positions. For t=2k+1 with k>=1, the leading choices have k unit bulk positions and a unit near-end mark, with no adjacent marks. There are two end choices, each contributing n^k/k!+O_k(n^(k−1)). The only alternative with k bulk sites and one extra unit of cost is an adjacent pair, and that costs a dimension in the choices, giving O_k(n^(k−1)). All other variations have fewer free positions. Thus
N_(2k)(n)=n^k/k!+O_k(n^(k−1)),
N_(2k+1)(n)=2n^k/k!+O_k(n^(k−1)).
For k=0 the exact eventual counts are 1 and 2. This explains an entire sparse polynomial band within an exponential family of 2^(n−4) minimum-triangle classes. It is not a bound for arbitrary tournaments with c3 above minimum.

## Replay

The exact integer stencil was evaluated on all 8191 canonical compositions at n=4,...,16, with independent literal directed-cycle DFS on all 127 through n=10. Additionally all 33,856 labeled boards at n=4,5,6 were scanned with score and strong tests, producing these exact min-triangle pentagon histograms: n4 {0:24}; n5 {1:240}; n6 {2:720,3:1440,4:720}, in agreement with the rigid class count and theoretical rungs. Sample canonical band counts for E=0,...,3:

| n | E=0 | E=1 | E=2 | E=3 |
|---:|---:|---:|---:|---:|
| 6 |1|2|1|0|
| 7 |1|2|1|1|
| 8 |1|2|3|0|
| 9 |1|2|4|2|
| 12 |1|2|7|8|
| 16 |1|2|11|16|

Standalone stencil and independent DFS:
```python
from math import comb
def compositions(m):
    if not m:yield ()
    else:
        for p in range(1,m+1):
            for tail in compositions(m-p):yield (p,)+tail
def formula(p):
    n=1+sum(p);C=[0]*(n+1)
    for i in range(len(p)):
        f=0
        for j in range(i,len(p)):
            f+=p[j]-1;k=j-i+2
            for l in range(max(k,3),k+f+1):C[l]+=comb(f,l-k)
    return C
def actual(p):
    n=1+sum(p);A=[0]*n;rev=set();s=0
    for d in p:rev.add((s,s+d));s+=d
    for i in range(n):
        for j in range(i+1,n):
            if (i,j) in rev:A[i]|=1<<j
            else:A[j]|=1<<i
    C=[0]*(n+1)
    def visit(s,v,M,l):
        if l>=3 and A[v]>>s&1:C[l]+=1
        for w in range(s+1,n):
            if not M>>w&1 and A[v]>>w&1:visit(s,w,M|1<<w,l+1)
    for s in range(n):visit(s,s,1<<s,1)
    return C
for n in range(4,17):
    H={}
    for p0 in compositions(n-3):
        p=(1,)+p0+(1,);c=formula(p)
        assert c[3]==n-2
        if n<=10: assert c==actual(p)
        if n>=5:H[c[5]-(n-4)]=H.get(c[5]-(n-4),0)+1
    if n>=6:assert (H[0],H[1])==(1,2)
    if n>=8:assert (H[2],H.get(3,0))==(n-5,2*(n-8))
```

## Archive lenses and peer bridge

* [Edge-strong score majorization](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/hardy-crypto-note-088-edge-strong-tournament-score-majorization-triangle-minimum.md): the first-order prefix constraints recover the actual chain, not merely a convex value.
* [Marked deletion growth](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/INTERVAL_CHAINS.md): its boundary/interior distinction is the exact reason for the two pentagon prices.
* [Tournament subset-deck middle duality](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md): remembers higher faces rather than only triples, precisely the pentagon read here.

The [peer's one-flip generator](https://github.com/eliottcassidy2000/each-problem/commit/827c7dc0fb4270dd789e3885bec2007b4ff9bcd3) distinguishes packing shapes with matching scalar cycle totals. The min-triangle chain provides an explicit sparse regime where named jump positions price the next cycle count. A useful next test is to identify the exact second and third flip moments within a fixed pentagon-defect band, not infer H merely from c3,c5. No unrestricted Hamilton-spectrum or Moore assertion follows.
