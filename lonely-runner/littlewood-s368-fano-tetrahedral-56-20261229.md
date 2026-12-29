# S368 transfer — the 56-cell echo has a literal marked tetrahedral tournament model

Pass 1617, actual 1353/raw 1354, source [S368](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59919). The eight S367 cells on each odd shift are reported [in the exact archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lonely_runner_k13_scalar_gauge_s367.out#L53-L95). This proves a *marked* model of 56, not a bijection respecting converse with all ordinary six-tournament classes.

## Construction and theorem
Let V=F_2^3. For a named nonzero point p, take the six nonzero points other than p. Four triples of them sum to p. To see this, quotient by <p>, choose one lift in each of the three nonzero cosets: exactly four of the eight choices sum to p. Any two distinct choices with sum p differ in exactly two positions, so their triples share exactly one point. Each of the six points belongs to two triples. Therefore the six points are canonically the six edges of a tetrahedron whose four vertices are the triples; each triple is the star of one tetrahedron vertex. The three pairs of opposite edges are exactly {x,x+p}.

Consider tournaments on these six edges in which each of the four star triples is a directed triangle. The four triples use disjoint sets of three tournament arcs (although they share vertices). The only remaining arcs are the three opposite-edge comparisons. There are exactly 2^4*2^3=128 labelled tournaments. Use tetrahedral isomorphisms, i.e. only permute the four stars and their induced edge labels. The following are equivalent descriptions of their eight marked classes.

1. Burnside: the identity fixes 128; any even-order group element fixes none, since an involutory tournament automorphism would swap a pair and reverse that pair's arc, and any even-order automorphism has a nontrivial involutory power. Each of the eight 3-cycles fixes exactly 8 boards: two choices at the fixed star (its edges rotate cyclically), two across the other orbit of stars, two across the three opposite-edge arcs. Thus (128+8*8)/24=8.
2. A literal 1+2 bit register: among the three opposite-edge comparisons keep their winners. They are pairwise incident edges of K4, hence form either a star or a face triangle. Denote its center by c (for a face, the omitted vertex). This is the first bit. Orient the tetrahedron once, and let epsilon_i be the sign of its cyclic star relative to the induced orientation on the face opposite i, read via the bijection of the star edges with the other three vertices. A permutation of the tetrahedron changes all four reference signs by its parity, as well as permuting names. The quantity w=number of i!=c with epsilon_i!=epsilon_c is therefore independent of reference orientation and invariant under marked isomorphism. Conversely, same winner type and w permits matching the centers and permuting the three other vertices to match relative signs; two of these signs must coincide, so swapping the corresponding vertices adjusts the parity if necessary to match epsilon_c too. Hence winner type and w in {0,1,2,3} classify all eight marked classes. All labels exist by independent arc choices.

Converse exchanges star and face (opposite comparison winners become losers) and negates all star signs, preserving w. Thus the eight classes have four mirror pairs, with no fixed marked class. Equivalently no involution in S4 can be an anti-automorphism (its action on six edges fixes two edges and an anti-map cannot fix two tournament vertices); an order-four anti-map would square to a forbidden involution, and odd orders cannot reverse.

Now index p by the odd shift s modulo 7, using labels 1,...,7 for nonzero vectors and 0->7. For each shift, take the lower-alpha member of each of the four mirror pairs in the source, order the four distinct widths increasingly (1/1386,1/1176,1/882,1/728), assign w=0,1,2,3 in that order, and assign winner type star for lower alpha, face for upper alpha. This is an explicit bijection from the 56 archived safe cells to (named p, marked tournament class). It intertwines alpha reflection and converse and preserves the seven shift fibers. The finite chart is a choice of labels and width order; no canonical relation between a raw physical runner speed and a tournament is asserted.

## Forget the tetrahedron and the eight collapse to four
Every vertex lies in two star cycles and therefore has two outgoing arcs there; the opposite comparison adds zero or one. The score multiset is always (2,2,2,3,3,3). The high shore is exactly the three winners. One of the high and low shores is a star (always cyclic), the other a face; hence either both shores are cyclic or exactly one is. If high is cyclic and low transitive, the low-to-high cross matrix has row sums 2,1,0 (according to increasing outdegree in the low shore) and each column sum 1. A cyclic rotation of the high triangle aligns the unique column belonging to the middle low vertex, so there is only one such ordinary class. The converse handles the other mixed case. When both shores are cyclic, every low has exactly one outarc to high and every high exactly one incoming arc from low. The matching makes the two shore cycle directions either aligned or opposed, giving exactly two isomorphism classes. Each is self-converse: use the matching to exchange shores, and apply the same label permutation on both shores: a transposition for aligned orders, the identity for opposed orders. Cross arcs reverse under exchanging shores and preserving the matching.

All four classes occur. Using V labels 1..6 and p=7, order the 15 pairs lexicographically and bit 1 mean smaller->larger. Root canonical audit:
| winner type | w=0 | w=1 | w=2 | w=3 |
|---|---|---|---|---|
| star | 408 |344|344|1332 |
| face |408|345|345|1332 |

Here a canonical mask is the minimum over 720 relabelings. Labelled multiplicities in the 128-board family are 344:48, 345:48, 408:16, 1332:16. All four have exactly eight directed triangles (same scores); the mixed cases have H=43, the two aligned/opposed cases H=45 by independent exact calculation. Thus the named Fano construction has eight marked classes (four mirror pairs), but only four ordinary classes (one converse pair and two self-converse). The ordinary order-six tournament universe has 56 classes, of which 12 are self-converse. A reflection/converse-equivariant bijection to that ordinary universe is impossible because the two involutions have different fixed point counts. Likewise forgetting the named point identifies the seven fibers, since GL(3,2) acts transitively on nonzero p. This identifies exactly where the numerical echo is structural and where it stops.

## Exact replay
```python
from itertools import combinations, permutations, product
from collections import Counter
V=range(1,7)
E=list(combinations(V,2))
P=list(permutations(V))
stars=[t for t in combinations(V,3) if t[0]^t[1]^t[2]==7]
op=[e for e in E if e[0]^e[1]==7]
marks=[q for q in P if {tuple(sorted(q[i-1] for i in t)) for t in stars}==set(stars)]
assert len(stars)==4 and len(op)==3 and len(marks)==24
def arc(m,i,j):
    return ((m>>E.index(tuple(sorted((i,j)))))&1) == (i<j)
def relabel(m,q):
    return sum(int(arc(m,q[i-1],q[j-1]))<<k for k,(i,j) in enumerate(E))
def cyclic(m,t):
    a,b,c=t
    return arc(m,a,b)==arc(m,b,c)==arc(m,c,a)
A=[m for m in range(1<<15) if all(cyclic(m,t) for t in stars)]
canon=lambda m,bank:min(relabel(m,q) for q in bank)
M={canon(m,marks) for m in A}
assert len(A)==128 and len(M)==8
assert all(canon(32767^m,marks)!=m for m in M)
assert Counter(canon(m,P) for m in A)=={344:48,345:48,408:16,1332:16}
# Optional ordinary census: remove each orbit once, retaining only its minimum.
unseen=set(range(1<<15)); reps=[]
while unseen:
    m=min(unseen); reps.append(m)
    unseen.difference_update(relabel(m,q) for q in P)
assert len(reps)==56
assert sum(canon(32767^m,P)==m for m in reps)==12
```
Root exact JS audit and an independent subagent enumeration agreed on both orbit counts, ordinary multiplicities and the score/triangle invariants. Proof of the two-bit register above is structural; no assertion of a full Lonely Runner or Chan–Pak theorem.

Additional historical lenses: [directed tetrahedral orientation and opposite edges](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/beal-aliquot-fano-deletion-tetrahedral-orientation.md); [named versus XOR tetrahedron fault budgets](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/tetrahedron-named-versus-parity-fault-budgets.md); [Fano face and odd boundary](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/hardy_erdos151_fano_triangle_face_boundary_20261212.md). The [peer flip orbit decomposition](https://github.com/eliottcassidy2000/each-problem/commit/3df97c66834b17693d5e8b154e57e2b7b7f18b3b) similarly separates named charts from unlabeled tournament isomorphism.
