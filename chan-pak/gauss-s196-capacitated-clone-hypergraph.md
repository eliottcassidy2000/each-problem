# S196: simultaneous clone amplification, weighted triangle covers and exact largest strata

**Proved** for the physical transitive cloning operation, including arbitrarily many clone classes, all positive integral sizes and arbitrary stage order. Full Chan–Pak coverage remains open.

Sources: [S196 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S196.md), spectral-moves/PROOF.md (one-root matching rank and star amplifier), clone-determinants/PROOF.md (unit sign switch, deletion-one binary word), symmetry/PROOF.md and orbit-spectrum/PROOF.md (Hamilton orbit mass). The distinct-return versus spectral sidecar in Euclid S324 [proof](https://github.com/eliottcassidy2000/each-problem/commit/cb92e720c59360e058af16ea2d90b7e860dd9051) and Erdős S249 [matching repair](https://github.com/eliottcassidy2000/each-problem/commit/b02a50ca036d01682412256d2bf38a159163026a) inspire a physically named multi-port capacity. Earlier roots S118 twin-aware pruning, S188 return multiset factorials, S195 repeated-ear observer.

## 1. All-order capacitated run law

Take a seed tournament T, positive multiplicities m_v, replace each v by a transitive chain of length m_v, with all original named cross arcs uniform. For chosen root r put O=N+(r), I=N−(r), and B_r the bipartite graph O→I of directed triangles through r. For every r-clone in the enlarged tournament, the maximum number of separated runs obtainable if its own chain is allowed to grow further is
```
k_r=1+min_{C vertex cover of B_r} sum_{v in C} m_v.
```
For a fixed size m_r the maximum actual run count is min(m_r,k_r). Indeed further clones of r are isolated in its cross bipartite graph: earlier r-clones are on the I side, later clones on the O side, and none adds an O→I edge. Every other class blows up its vertex of B_r by independent twins, with complete bipartite edges exactly where the old graph has edges. In any vertex cover of that blown-up graph, for each original edge at least one entire endpoint fiber must be included, or two uncovered copies leave an uncovered edge. Hence the minimum cover weight is exactly as displayed. By König's matching theorem this is the maximum matching of the expanded triangle graph. The S196 path insertion proof is literal: each gap between consecutive r-runs uses disjoint O→I crossing edges, and any matching of size at most m_r−1 gives a partial path alternating one r-clone and two edge endpoints, extendible to a Hamilton path while keeping those separations. If there are surplus r-clones, put them consecutively with the initial clone before inserting non-root vertices, so no selected separators disappear. Thus the formula describes maximum runs for every actual size and every future size.

In particular cloning just one other root s to size t changes the matching number to
```
min(t+nu(B_r−s), |N_B(s)|+nu(B_r−({s}∪N_B(s)))).
```
This follows by partitioning vertex covers into those containing s and those avoiding s, which must contain all its neighbors. This is a literal piecewise-linear rank fan with an integer breakpoint, not an approximate analogy between matrix rank and a tournament. The original finite template can acquire polynomially many clone runs when multiple classes grow, even if each root originally had only one matching edge.

## 2. Exact hypergraph of simultaneous stable binary roots

Assume T is strong of order n>=3. A subset R of its original vertices is *stable binary* if each root r in R continues to have strictly positive binary-affine growth in 2^(m_r) for every assignment of arbitrary positive sizes to all the other roots in R. All vertices outside R have size one. This is stronger than the individual one-root star test and does not require offsets to be units.

**Theorem.** R is stable binary iff for every r in R there is a vertex c_r outside R belonging to every directed triangle through r. Equivalently, build a rank-at-most-three conflict hypergraph on eligible roots (roots with nu(B_r)=1); exclude all ineligible vertices. For each eligible r:
- If B_r has at least two edges, it has a unique common endpoint c. Forbid simultaneous selection of {r,c} whenever c is eligible.
- If B_r has exactly one edge xy, forbid simultaneous selection of {r,x,y} whenever all three are eligible.

The stable binary sets are exactly independent sets of this hypergraph.

Proof: in a strong tournament each r is on a triangle. The degree-one matching condition at all multiplicities is equivalent to the weighted vertex-cover minimum being one. Set each selected root to size two; every cost-one cover must consist of a single unselected original vertex meeting all edges. This is necessary and that same vertex proves sufficiency at all higher sizes, by the capacitated law. A nonempty bipartite graph with matching number one is a star, with a unique center unless it consists of one edge. This yields exactly the listed conflicts. Thus doubling each chosen class ONCE is the complete arbitrary-depth certificate, despite unbounded future sizes. No old arc is ever altered.

## 3. Positive multiaffine joint return

For any stable binary R, write X_r=2^(m_r)−2. There exist nonnegative integers A_J (J subset R) such that
```
H(T[m])=sum_{J subset R} A_J prod_{r in J} X_r.
```
They are literal compressed Hamilton-word counts, with r appearing twice iff r in J and every other original label appearing once. Indeed maximal same-class runs compress to words on original names, no consecutive repetitions. The capacity theorem bounds each selected label's repetitions by two, and each nonselected label occurs once. Each actual compressed word lifts by independently distributing named chain-clones into its ordered nonempty slots. Splitting a transitive m-chain into two ordered nonempty runs gives 2^m−2, and one run gives 1. The converse construction is exact.

If H_J denotes the physical count after doubling exactly those classes in J, then A_J=2^(-|J|) sum_{I subset J} (-1)^(|J|-|I|) H_I. These differences are nonnegative multiples of 2^|J|; they give an exact joint test rather than treating two fixed noncommuting 2H±1 maps as independent. A_J need not be positive for every J; the capacity law characterizes the individual marginal degree only. The hypergraph classifies perpetually binary *ports*, not arbitrary adaptive rerootings or unit signs.

## 4. The sharp n−1 bank is exactly the one-apex stratum of A000568

No n-root stable bank can exist in a strong tournament: no frozen cost-one cover remains. There is an (n−1)-root bank iff T has a vertex c whose deletion is transitive. Indeed the only possible hub is c, and every directed triangle must contain c. Conversely if T-c is transitive, all triangles through each r≠c have that common frozen endpoint c. This explicitly realizes n−1 independently growable roots, though not arbitrary alternating unit signs.

There is also a full count of that extremal stratum. For n>=4, mark the hub c, order T-c as v_1→...→v_(n−1), and write b_i=1 iff c→v_i. Strongness is equivalent to b_1=1, b_(n−1)=0: otherwise v_1 is a source or v_(n−1) a sink, while these two conditions give a spanning directed cycle. There are 2^(n−3) rooted words and n!2^(n−3) labelled marked boards.

A second hub d must appear in every inversion pair i<j with b_i=1,b_j=0, since these are precisely the directed triangles with c. The pair (1,n−1) forces d=v_1 or v_(n−1). If d=v_1, the suffix can have no 1-before-0 and ends in 0, so b=10...0. If d=v_(n−1), the prefix can have no 1-before-0 and begins with 1, so b=11...10. They are distinct for n>=4 and are two markings of exactly C3[TT_(n−2),K1,K1]. That board has a unique maximal proper nonsingleton module (the transitive chain may have smaller interval modules); its two singleton hubs cannot swap because their arc would reverse. Every unique-hub board is also rigid since the remaining transitive order is fixed. Hence all extremal boards are automorphism-free.

Consequently for every n>=4:
```
ordinary unlabelled strong classes with max stable bank n−1 = 2^(n−3)−1
labelled count = n! (2^(n−3)−1)
self-converse count = 1 + [n odd] 2^((n−3)/2)
converse-merged count = (ordinary+self-converse)/2.
```
For the third formula, converse acts on the free interior word of length n−3 by reversal and bit complement, so ordinary fixed words exist exactly when this length is even, with one free bit per opposite pair. The two exceptional extremal words exchange under converse but represent the same self-converse isomorphism class. At n=3 the one directed triangle has three choices of frozen hub, max bank two, and a single ordinary/self-converse class with order-three automorphisms. This links the full A000568 structure to a precise marked geometry; not a formula for all A000568 classes.

## 5. Exact finite replay

Enumerated labelled strong tournaments through n=6; tested every selected subset and each selected root weighted by 2 on selected vertices and 1 elsewhere. The minimum cover was computed by choosing a subset of O and paying the forced opposite neighbors, and compared with the common-hub criterion. Independent expanded-twin augmenting-path matching checked all selected-root tests through n=5. Totals: 4329753 cover/criterion checks and 44313 independent matching checks. Histograms of the largest stable bank, on labelled strong boards:
```
[{"n":1,"all":1,"hist":{"0":1}},{"n":2,"all":0,"hist":{}},{"n":3,"all":2,"hist":{"2":2}},{"n":4,"all":24,"hist":{"3":24}},{"n":5,"all":544,"hist":{"0":24,"1":40,"2":120,"4":360}},{"n":6,"all":22320,"hist":{"0":2640,"1":5040,"2":6000,"3":2880,"4":720,"5":5040}}]
```
The max n−1 counts at n=4,5,6 are 24,360,5040, as predicted. Sample extremal adjacency rows and masks: {"3":{"z":2,"a":[4,1,2],"S":3},"4":{"z":3,"a":[8,1,3,6],"S":7},"5":{"z":4,"a":[16,1,3,7,14],"S":15},"6":{"z":5,"a":[32,1,3,7,15,30],"S":31}}. The order-five histogram has no max-3 board; this is a finite detail, not a claimed all-order gap.

The all-order assertions follow from the weighted-cover argument and explicit inversion-pair classification. Scope: actual transitive clone operations with fixed underlying labels, preserving strongness. No arbitrary Hamilton count coverage, no claim that all nonnegative multiaffine profiles are physical, and no promotion of a binary-offset sign switch to a universal inverse-target theorem.
