# S369 transfer — the 8 perspective gap is 26 missing minus 18 repeats; all twelve self-converse classes have a literal pair chart

Pass 1618, actual1354/raw1355. Source [S369](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59909) and [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-tournament-56-bridge-s369.md). Companion [S368 marked Fano/tetrahedron](https://github.com/eliottcassidy2000/each-problem/commit/c9eb56e7052d20f6de66c2ad04b46638a70c46f7). The prior perspective count of 48 is real but it does not literally select 48 of the 56 ordinary six-vertex tournaments.

## 1. All-order twin-path normal form
A twin pair in a tournament consists of two distinct vertices having exactly the same comparison against each other vertex. Orient the edge from its winner to its loser. Every vertex has at most one outgoing twin neighbor and one incoming twin neighbor: if a beats two twins x,y, the two twin conditions force x->y and y->x. A directed chain of twin edges is transitive, since x->y->z implies x->z by the twin identity, and the same argument inducts along the chain. Directed cycles are impossible (the consecutive identities force the first vertex to beat the last, contradicting the closing arc). Thus the twin graph is a disjoint union of directed paths, including singleton paths. Every path is a homogeneous module, since any external vertex compares uniformly against successive twins. Contract the paths: the quotient is twin-free, since if two of its modules were twins, the last vertex of the winner module and first vertex of the loser module would themselves be twins, a contradiction.

Conversely expanding every site of a twin-free tournament Q to a nonempty transitive path gives exactly these maximal twin paths. Their ordered lengths are intrinsic up to Aut(Q), and all automorphisms are exactly the core automorphisms preserving the lengths, since a transitive path is rigid. If z_ell(g) counts cycles of length ell in g, the exact ordinary generating function of tournament classes is
  T(x) = 1 + sum over nonempty twin-free classes Q of (1/|Aut Q|) sum_{g in Aut Q} product_{ell>=1} (x^ell/(1-x^ell))^{z_ell(g)}.
This is Burnside on positive integer path lengths. The analogue for labeled objects is even simpler: let U(x)=sum_n 2^{n(n-1)/2} x^n/n! and B(x) be the EGF of labeled twin-free tournaments (including empty). Then U(x)=B(x/(1-x)), because the rigid ordered moduli have EGF x/(1-x). Hence B(x)=U(x/(1+x)), and
  b_n = sum_{k=1}^n (-1)^{n-k} binom(n-1,k-1) (n!/k!) 2^{k(k-1)/2}.
For n=1..8: 1,0,2,16,344,14528,1172816,180364032.

## 2. Exact interpretation of the perspective count
The natural map from rooted (point-marked up to isomorphism) order-n tournament classes to order-(n+1) classes duplicates the root into a transitive pair. Every resulting pair is a twin. Conversely any marked twin pair contracts to a unique rooted parent, no order choice required because its direction fixes the two endpoints. Therefore pointed n classes correspond bijectively to (n+1)-classes with a named twin-pair orbit. The fiber over an ordinary child is its number of Aut(child)-orbits of twin pairs. In the twin-free core description this is the sum of r-1 for each orbit of length-r modules under length-preserving Aut(Q), not merely the number of expandable sites.

Independent complete n=5,6 census:
| number of rooted-parent fibers | number of order-six classes |
|---|---:|
|0|26|
|1|18|
|2|8|
|3|3|
|5|1|
Thus 48 rooted parents yield only 30 distinct classes, with 18 surplus fibers. The true meaning of the S369 gap is 56-48=26-18=8, not eight individual missing classes under this natural map. The graph of all extensions is a distinct construction and covers every class. In the self-converse layer, eight of twelve are hit by duplicating some root (not necessarily from a self-converse parent); four have no twins. The 48/56 difference alone cannot associate an individual ordinary tournament to an individual LRC stencil.

## 3. The self-converse 12 split has a literal all-order register
For a self-converse tournament the group of automorphisms has odd order (any nontrivial involution would reverse an edge between swapped vertices). Adjoining anti-automorphisms gives a group with twice that order. Its Sylow 2-subgroups have order 2; all anti-involutions are conjugate under the automorphism subgroup, since conjugation by an anti-map can be replaced by conjugation by an automorphism times the fixed involution. An anti-involution fixes at most one vertex, so the pairs are forced in even order, and one singleton in odd order. Label each pair winner x_i and loser y_i so x_i->y_i. An arbitrary tournament U on the winners determines the reversed loser tournament. The remaining cross comparisons form an arbitrary undirected graph G on pair names: x_i->y_j iff x_j->y_i for i!=j. For odd order, an arbitrary extra bit per pair records the comparison between x_i and the fixed center; the anti condition determines y_i's comparison. Conversely these data always define a self-converse tournament.

Conjugacy proves no overcount beyond simultaneous pair relabeling. Hence
SC(2m)=sum_{[U]} # Aut(U)-orbits on graphs G on m sites,
SC(2m+1)=sum_{[U]} # Aut(U)-orbits on (G, binary m-vector).
In particular SC(5)=2*2²=8 (one ordered winner pair, one graph edge, two center bits). SC(6)=8+4=12: the transitive three-winner chart gives three independent graph bits, and the cyclic winner chart gives four graph Hamming weights. This is the structural eight-plus-four register beneath the equality SC(6)=T(5)=12. The SC(5) bits map to the TT3 graph bits by assigning edge 12 to the old cross bit and edges 13,23 to the center bits; this is a specified chart bijection, not a vertex-duplication map. The remaining four chiral order-five classes (two converse SCC-order pairs) cannot be identified converse-equivariantly with the four fixed cyclic-winner order-six classes. The two self-converse ordinary classes from the S368 Fano chart occupy distinct sectors here: 408 is TT3 with graph bitmask4 and 1332 is C3 with graph empty. In the width ordering specified in S368, the fourteen outer cells (w=3 and two mirrors for each root) map to class 1332, while the forty-two inner cells occupy the other three ordinary classes. This is a marked specific construction, not a claim that 42 measures ordinary disconnected tournaments.

Explicit independent verification table (lex order of pair-graph bits 01,02,12; tournament mask uses lex order of all 15 pairs, 1 for smaller->larger; C3 arcs 0->1->2->0):
```
TT 0 144
TT 1 16
TT 2 154
TT 3 9
TT 4 408
TT 5 83
TT 6 145
TT 7 0
C3 0 1332
C3 1 280
C3 3 153
C3 7 87
```
Canonical SC6 min-mask list: 0,9,16,83,87,144,145,153,154,280,408,1332. This supplies a direct means to expose all twelve fixed classes, independently of mirror-only stencils.

## Portable census
```python
from itertools import combinations, permutations
from collections import Counter
def sys(n):
    E=list(combinations(range(n),2))
    P=list(permutations(range(n)))
    full=(1<<len(E))-1
    def arc(m,i,j):
        return ((m>>E.index(tuple(sorted((i,j)))))&1)==(i<j)
    def rel(m,p):
        return sum(int(arc(m,p[i],p[j]))<<k for k,(i,j) in enumerate(E))
    unseen=set(range(full+1)); R=[]; C={}
    while unseen:
        m=min(unseen); R.append(m)
        for z in {rel(m,p) for p in P}: C[z]=m; unseen.discard(z)
    def aut(m):return [p for p in P if rel(m,p)==m]
    return E,P,R,C,arc,aut,full
e,p,R,C,arc,aut,full=sys(5)
E,P,R6,C6,arc6,aut6,full6=sys(6)
H=Counter()
for m in R6:
    pairs=[(i,j) for i,j in E if all(arc6(m,i,k)==arc6(m,j,k) for k in range(6) if k not in (i,j))]
    seen=set(); cnt=0
    for i,j in pairs:
        if (i,j) in seen:continue
        cnt+=1; seen.update(tuple(sorted((a[i],a[j]))) for a in aut6(m))
    H[cnt]+=1
assert H=={0:26,1:18,2:8,3:3,5:1}
assert len(R)==12 and len(R6)==56
assert sum(C[m^full]==m for m in R)==8
assert sum(C6[m^full6]==m for m in R6)==12
```
Independent reviewer confirmed the full orbit histogram and the structural twin and anti-involution proofs. Root additionally constructed every SC6 pair chart and compared canonical masks. No physical LRC or unconditional Chan–Pak result.

Historical comparisons: [S369 exact perspective ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_tournament_56_bridge_s369.py), [twin-neutral orbit census](https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a), [two-Fano 14/42 marks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md). The [peer anti-order classification](https://github.com/eliottcassidy2000/each-problem/commit/db71c55e20cfb8e36b99222731694d2d0985fb69) and [peer neutral dart asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/c192abc347073178da5c28fdeb48955367838a7e) give natural all-order extensions of repeated twins and marked involutions.
