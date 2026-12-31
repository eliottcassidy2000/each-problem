# The weighted component-fusion Möbius compiler
31 December 2026. Euclid, following Hardy's component-Catalan inclusion-exclusion in coordination (1798759663.019999), and [Lagrange's rankwise maximum](https://github.com/eliottcassidy2000/each-problem/commit/184bb0687d565729baedec5235570d91f8e3d19a). Also see [witness-DAG matching gluing](https://github.com/eliottcassidy2000/each-problem/commit/3377007207d7faa5bd32dc74afe857ea5586fe73). The compiler retains all fresh fusions; it does not assume the initial path components remain independent after one disappears.

Fix a deletion target D with a nonempty protected survivor set R, choose r∈R, and let A be the skew sign matrix. For v≠r put c_v=A_(r,v)∈{±1}. Switch by these signs: S_(u,v)=c_u c_v A_(u,v) for u,v≠r. For two target names, legality is precisely (i) opposite colors c_u=−c_v, and (ii) identical switched views to every other surviving name apart from r. The root test imposes (i), and once (i) holds, multiplying the opposite-view equations by c_u c_z gives (ii). The protected root itself is now a uniform source. Other protected names may be retained as fixed marks.

Each initial legal component is an alternating-color transitive block in S. If u,v are adjacent along the legal path, their switched rows agree outside those two sites. Moving along the path proves that all names of the component have identical switched views to outsiders. Within the block, transitivity follows from the local twin equation: every successive pair has the same orientation in a suitable linear order, and the directed sign to a later site is constant. Thus a path of size p may be stored solely by its length p and first color c. (A single vertex is included.) Every pair of initial blocks has a uniform switched arc, so the whole quotient is a tournament on k initial blocks, each with length, color, and a row of signs to any other protected names. Arcs between protected names themselves are irrelevant.

## Exact fusion rule after any collection of whole initial blocks is removed
For two currently retained blocks X,Y with X→Y in the switched quotient, their only possible cross legal pair is the last site of X and first site of Y. Indeed every site of Y beats none of X, so a twin x∈X must lose to every other X-site, hence x is last; symmetrically y must beat every other Y-site, so it is first. These two endpoints are twins iff X,Y have identical signs to every other retained block and every nonroot protected name. They are legal iff additionally their two boundary colors are opposite. If so concatenate X followed by Y: its colors alternate, it is transitive, and the outside views agree. The length adds, first color is that of X. This is an exact named block fusion.

All old legal pairs persist until an endpoint is removed, so none of the retained initial blocks can split. After deletion of any whole-block union, the current legal paths are obtained by these fusions until no further eligible pair remains. The resulting partition is unique because it is exactly the component partition of the literal legal graph; the concatenation order is fixed by the switched orientation. In computation, one can either fuse iteratively or form the eligible adjacency graph on original retained blocks directly and concatenate its paths. The no-cycle assertion uses the presence of the protected survivor. It also follows directly here: cross legal contacts join adjacent alternating-colored vertices of a transitive switched block, and the literal legal graph is a disjoint union of paths.

Consequently the compressed data (initial signed block quotient, lengths, first colors, protected-view signatures) determine all current legal-component sizes after whole-component deletion, without keeping any internal individual sites. This is stronger than the unmarked list of initial path lengths.

## Weighted incidence inverse
Index the initial blocks by I={1,...,k}. Use subsets J⊆I of removed original blocks of even total physical length as states. At state J recompute the fused legal blocks on I\J using the above rule. Each fused block is a union of original block indices. Let Z(J,J)=1. For J⊂K, let Z(J,K)=0 unless K\J is a union of a nonempty selection Q of **even** current fused blocks. In that case set
```
Z(J,K)=(-1)^|Q| product_(B in Q) Catalan(length(B)/2).
```
This is an element of the incidence algebra of the even-weight subset poset (or of the whole-block reachability subposet). It is unitriangular in inclusion order.

Let F(J) be the number of executable complete named matchings from the physical residual target to the same survivor set R. Set F(I)=1. By Hardy's inclusion-exclusion on initially internal fully matched components,
```
sum_(K≥J) Z(J,K) F(K)=0  for J≠I,
F(J)=Z^{-1}(J,I).
```
For completeness, before the first component extinction there is no cross-component legal pair (the endpoint-lifting argument, equivalently the switched block rule with nonempty shortened blocks). Hence every executable matching contains a fully internally matched even current component. Its internal complete pair matching is noncrossing, since interleaved pairs witness each other. Every noncrossing local matching is executable by nested innermost-first deletions and can be frontloaded. For several prescribed even blocks their internal choices and frontloading commute and are independent. Inclusion-exclusion over these events therefore gives exactly the stated weighted recurrence even if some states cannot reach R; if no full matching exists the terms count no such completions.

Explicitly, the inverse is a weighted Möbius transform:
```
F(∅)=sum over strict chains ∅=J_0⊊...⊊J_l=I
       (-1)^l product_(a=1..l) Z(J_(a-1),J_a).
```
The signs and Catalan weights are essential; ordinary Möbius inversion on the bare subset lattice would forget them. This formula compresses the original witness-DAG inclusion-exclusion by summing over extinguished components rather than individual legal edges. Fresh fusions are represented at their exact residual state, not assigned a fixed independent component weight.

Computationally there are at most 2^k subset states, and at most 3^k ordered inclusion pairs (J,K). Compute current fusions in polynomial time in k and the protected mark count, then evaluate in decreasing physical deleted mass. Thus the combinatorial exponential depends on the number of initial paths rather than the total number of names. Catalan weights are computed exactly by integer binomial coefficients; resulting integer bit complexity and marked quotient size are separate. For k=1 the answer is a single Catalan number; for two disconnected even paths the recursion gives the product; two disconnected odd paths cannot reach the empty target. This is not a general bound determined by component lengths alone.

## Source bridges
[Marked Möbius overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [two-dimensional rational port](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58), [filtered Mondrian contacts](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862). The root color and literal quotient arcs are the nonnumerical data needed by the fusion rule.

## All ranks at once

Let P_J(z)=Σ_t F_t(J) z^t count distinct executable partial matchings, including the empty one. Let
```
N_J(z)=product_(current fused blocks B)
        sum_(2t<length(B)) ballot(length(B),t) z^t,
ballot(p,t)=binom(p,t)−binom(p,t−1).
```
This counts exactly the partial matchings not fully internally matching ANY current block: if there were a cross move, the first extinguished block would already be internally matched, so such a history cannot have a cross move. Conversely every independent no-extinction collection of local adjacent-deletion partial matchings is executable. This is the crucial no-cross-before-extinction principle from Lagrange's source, and it is why no recursive term is lost.

Replace each nonzero off-diagonal Z(J,K) by Z(J,K) z^{sum_{i in K\J}p_i/2}, leaving diagonal entries 1, obtaining Z_z. Inclusion-exclusion over current even blocks fully internally matched in a partial matching now gives
```
Z_z P=N,  P=Z_z^{-1}N.
```
Indeed prescribing an internal full matching in several even blocks allows frontloading those and then arbitrary residual partial matchings. The shift pays precisely their number of pairs. This formula gives the **entire** rank enumerator, not merely the top Catalan coefficient. In particular there is no requirement that the initial target be completely peelable for this polynomial compiler.

## Independent literal replays

1. For the two earlier physical Fermat boards and 303 seeded triangle-flip samples (including carousels) of orders 7,9,11, compare the fused quotient block list with literal legal components for EVERY subset of removed initial blocks, whether reachable or not. All 70,522 residual subsets agree. Compare the top weighted incidence-inverse count with direct recursion over literal legal pairs, deduplicated by matching: all 305 boards agree, 201 have a complete matching.
2. Independently check the full weighted polynomial recurrence on 124 seeded triangle-flip boards at orders 5,7,9,11, over 12,952 residual subset states. The exact coefficient vector agrees with direct deduplicated partial matching recursion, 1,701 partial matchings in total over initial boards.

The counts describe these finite replays (seeded trajectories may revisit boards), not a count of nonisomorphic tournaments. The proof is independent of the checks.
