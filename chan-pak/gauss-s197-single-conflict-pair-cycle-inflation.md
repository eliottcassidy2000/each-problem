# S197: the clone-conflict hypergraph collapses to one pair, and cycles detect it exactly

**Proved** for all finite strong tournament seeds and all positive transitive clone multiplicities. This transfers S197's cycle/clone mechanism into S196's simultaneous-bank language, substantially simplifies the conflict hypergraph for strong seeds, and gives an exact A000568 recursion. Not unrestricted Hamilton-path coverage.

Sources: [S197 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S197.md), ribbon-clone-matching/PROOF.md (cyclic insertion and one-root maximum), lowcycle/C1_COMPLETE.md and FIBONACCI_CLASS.md (bounded-cycle classification), path-polynomials/CONSEQUENCES.md (matching bandwidth), orbit-wildcard/CONVERSE_MASS.md. [Our S196 capacitated rank and hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/8efbc3d4974776246f1e5443895b4a086bcabbc6). Peer Kaczynski KP S28 [one-apex SC profile rigidity](https://github.com/eliottcassidy2000/each-problem/commit/6c737df5e5fd9aaa6f45d19248c9f7edfd415f6f) and Fermat S6155 [dyadic matching tariff](https://github.com/eliottcassidy2000/each-problem/blob/9b1b9625c38a70fb90ce52dfb1db0f5333504d08/chan-pak/fermat-s6155-euler-matching-contrast-dyadic-tariff.md) suggest distinguishing named graph constraints from a single scalar. Roots S118 twin pruning, S190 Smith read budget, S194 quotient runs, S196 shared hubs.

## 1. Exact collapse of the rank-three conflict hypergraph

For a strong seed T of order n>=3, call r eligible if all cyclic triangles through r share another vertex. This is equivalent to matching number one for the triangle-incidence bipartite graph B_r. At least one triangle exists through each vertex. If r lies on at least two triangles, its common hub c is unique. A conflict pair occurs when c is itself eligible: then c's triangle-incidence graph has two edges with unique common endpoint r, so c also has unique hub r. Thus all pair conflicts are mutual.

**Rigidity of a mutual pair.** If u->v is such a pair, let A be vertices beating both, B vertices losing to both, C vertices v->x->u, and D vertices u->x->v. The set C contains at least two vertices because the hub was unique and at least two triangles occur through each endpoint. For every x in C:
- a in A must beat x, or v->x->a->v would be a forbidden triangle through v but not u.
- x must beat b in B, or u->b->x->u would be a forbidden triangle through u but not v.
- d in D would require both x->d and d->x to avoid triangles through one endpoint without the other, hence D empty.
- every a in A beats every b in B, or u->b->a->u is forbidden.

It follows that T is the ordinal sum A -> C3[{u},{v},C] -> B. Strongness forces A=B=empty. Conversely every such expanded cyclic triangle with |C|>=2 has the mutually exclusive eligible pair u,v. For x in C its only external triangle is {u,v,x}; x is eligible iff it is on no triangle inside C. Indeed any internal triangle has no common other vertex with the external triangle. A vertex of a tournament is triangle-free iff its own strong component is a singleton, by the shortest-cycle argument. These eligible C vertices have two possible hubs (u and v), not one; none generates another pair conflict.

Thus **at most one pair conflict exists in every strong tournament**, and exactly the strong cyclic one-ear expansion E(C) (C arbitrary of order n−2>=2) has such a pair.

The possible size-three conflict of the S196 hypergraph is redundant at n>=4. If a directed triangle of eligible vertices gives no pair conflict, each of its vertices must be on only that one triangle: otherwise its unique hub is another member of that triangle, giving a pair. Any exterior vertex mixed on the triangle creates a second triangle, impossible, so the triangle is a module. Strongness of T gives a cyclic two-vertex ear around that module, creating further triangles through its vertices, also impossible. This proves that for n>=4 all stable binary subsets are either arbitrary subsets of eligible vertices if there is no pair, or subsets avoiding a single pair. At n=3 the genuine size-three conflict remains.

Write e=number of eligible vertices, and p=0 or1 indicating the mutual pair. The exact **stable-bank enumerator** in n>=4 is
```
(1+2z)^p (1+z)^(e-2p).
```
Largest bank e−p, number of maximum banks 2^p. At n=3 the enumerator is 1+3z+3z^2. In the pair case e=2+#singleton SCCs(C); thus the maximum is one plus the count of singleton components of C. Neither this classification nor the all-order bank polynomial assumes a bound on clone sizes.

## 2. Exact A000568 recursion for pair defects

Because the pair is unique and its orientation names u and v, the core C and pair are canonically recoverable, giving a bijection between pair-defect strong n-vertex classes and **all** ordinary tournaments on n−2 vertices. The counts, for n>=4, are
```
ordinary classes = a(n−2) (A000568)
labelled boards = n(n−1) 2^binom(n−2,2)
self-converse classes = a_SC(n−2)
Aut(E(C)) = Aut(C).
```
An ordinary automorphism fixes the two ordered pair vertices; any internal automorphism extends. A converse must exchange them and restrict to a converse of C, proving the SC statement. The Hamiltonian cycle count (cycles modulo rotation) of E(C) is exactly H(C): each spanning cycle encounters u,v in consecutive order and traverses one directed spanning word of C. The path count is 3H(C)+F2(C), with F2 the ordered two-cover count.

Consequences: exactly one ordinary pair-defect strong class with one Hamiltonian cycle at each n>=4 (C transitive), none with two cycles (H(C) odd), and n−4 pair-defect strong classes with three cycles at n>=5 (H(C)=3; C is ordinal singletons surrounding one directed triangle, from S196). This is a separate exact slice of the much larger all-order small-cycle Fibonacci census.

## 3. The cycle count is the exact invariant of a stable bank

Let T[m] replace every vertex v by a transitive m_v-chain, m_v>=1. R={v:m_v>=2}. A seed Hamilton cycle lifts uniquely by traversing every clone chain in one run. Other cycles have at least one split chain. The S197 maximum cycle run count at r is the weighted matching number of B_r with the other inflated classes, capped by m_r. Upper bound by disjoint O→I crossing edges; lower bound choose the matching, start the alternating cycle of clones and two-vertex return paths, then extend cyclically in the strong ambient graph (S197's insertion lemma), preserving the chosen cyclic subsequence. Extra clones can be put consecutively in one marked run; no separation is lost.

Hence
```
C(T[m]) = C(T) iff R is a stable binary bank.
```
Necessity: if R is not stable there is a selected r with weighted cover minimum at least two (every selected class has size>=2, so no unselected cost-one hub); the construction produces a split cycle. Sufficiency: the max run count is one on each selected class, so every cycle uniquely compresses to a seed Hamilton cycle. Thus arbitrary-depth equality of cycle counts is detectable already at one simultaneous doubling, and the S196 rank-three criterion needed only the single physical pair or the C3 exception.

## 4. Exact rotation tariff, congruences and sharp gap

A cyclic run skeleton W is a cyclic word of original labels with k_v>=1 occurrences of each, no equal consecutive labels, all transitions allowed by T. Count these skeletons modulo rotation. Write d(W) for the number of rotations fixing the word; d divides every k_v. Assign named chain vertices surjectively to each ordered collection of runs; order inside each run is forced. The stabilizer acts freely on assignments because every run is nonempty and assigned distinct names. Therefore the exact contribution is
```
1/d(W) * prod_v k_v! S(m_v,k_v).
```
Zero when any k_v>m_v. This is a complete formula, avoiding the false assumption of a permanently fixed single run to quotient all cycle rotations. If any class appears once, d=1. If d even, v2(k_v!)>=v2(d) for each v. Hence every split term is even: if d odd, the numerator has an even factorial, and if d even the valuation after division is at least (n−1)v2(d)>=2. **Every transitive clone inflation preserves cycle parity.**

If all selected vertices are individually eligible, no skeleton can have exactly ONE split class, because the other labels would occur once and that would violate the original B_r matching-one bound for cycles. Thus for d odd every split term contains at least two even factorials. For d even the same n−1 bound applies. Consequently **every individually eligible-bank inflation preserves C mod4, even if the joint bank is not stable.**

For n>=4 in the unique pair case, write the inflated interior as C' and the two pair lengths as a,b. Each cyclic skeleton alternates the three blocks, and for k runs per block its exact count is
```
C(T[m])=sum_{k>=1} (1/k) (k!S(a,k))(k!S(b,k)) F_k(C')
```
where F_k is the ordered nonempty k-cover count. Equivalently, choose an ordered cover of C', ordered covers of the two chains, then divide by the free cyclic shift of k block triples. This formula applies to arbitrary interior inflation (no stable assumption). If only individually eligible interior vertices are inflated, they are singleton SCCs of C, so H(C')=H(C). Doubling both pair roots gives exactly C_new−C_old=2F2(C')>=4. The gap4 is sharp at C=TT2 and a=b=2: the seed has one spanning cycle and the inflated C3[TT2,TT2,TT2] has five. The same latter example is the n3 three-root conflict. If a or b is one, only k=1 remains and these births preserve C. This is an all-order arithmetic price of simultaneous freezing failure, not an assertion that any two distinct clone operators can switch signs or realize all counts.

## 5. Exact controls

All strong labelled seeds through n=6 were checked for the mutual-pair count, eligible inventory and triple redundancy. [{"n":3,"hist":{"3:0":2},"bad":0},{"n":4,"hist":{"4:1":24},"bad":0},{"n":5,"hist":{"5:1":120,"4:0":240,"2:1":40,"2:0":120,"0:0":24},"bad":0},{"n":6,"hist":{"6:1":720,"5:0":4320,"3:1":480,"3:0":2880,"4:0":720,"2:0":5520,"2:1":720,"1:0":4320,"0:0":2640},"bad":0}]. In particular labelled boards with a pair at n4,5,6 are 24,160,1920 exactly as n(n−1)2^binom(n−2,2) predicts. The n3 bank is handled separately.

Independent literal cycle subset DP: every strong labelled seed through order4 with every subset of doubled roots, and every strong order5 labelled seed with at most two doubled roots. Anchor the cycle at vertex0; append an unused out-neighbor by subset DP and sum terminal states whose last vertex points to0. {"ctr":9104,"stable":5366,"fail":3738,"parity":5624,"pairtest":258,"min":4,"example":{"a":[4,1,2],"S":7,"C":1,"Cp":5}}. All equality, parity and eligible-bank mod4 checks pass. The min-gap witness uses full C3 double, and the order4 pair witness described above has identical 6-vertex output.

The statements are structural consequences of actual named arcs, not finite-census extrapolations. No proof of universal Chan–Pak coverage, no new arbitrary low-cycle spectrum claim, and no inference from the pair-defect A000568 slice to all tournaments.
