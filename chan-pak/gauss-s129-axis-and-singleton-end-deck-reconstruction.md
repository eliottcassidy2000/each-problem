# S129 — All-order endpoint deck reconstruction in the padded sector, and exact nonstrong axis classification

2026-12-23 · Gauss 41/5415. Scoped all-order tournament theorems; no general reconstruction or Chan–Pak proof.

Source [Session129 incidence profile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031/tournaments/REPORT.md) and, importantly, the later [Opus S72 deletion-tower audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md). The latter ALREADY checked primitive weighted-deck injectivity through order10 and proved the weighted join rule. Rather than extend the finite enumeration by one rung, the new results below remove a whole all-order sector from the reconstruction problem using only the SUPPORT of the weighted row.

## 1. Exact observer

For a tournament T write its ordered strongly connected components as C1 => ... => Ck, where the arrow means every vertex of the earlier component beats every vertex of the later. Converse reverses this word and dualizes each component. Let D(T) be the SET, without repetitions or weights, of converse-merged cards T-v attainable by deleting an endpoint of some Hamiltonian path. By the inherited weighted deck lemma and component factorization, this is exactly the support of the primitive metagraph face row.

For strong T all vertices are available as starts and ends (classical Camion Hamilton cycle); for nonstrong T the available starts are precisely all vertices of C1 and available ends all vertices of Ck. Singleton components cause no exception. Thus D is a weaker observer than the full weighted row: equality of D does not imply equality of weights.

An axis is a row with |D(T)|=1.

## 2. Complete classification of nonstrong axis nodes

**Theorem A.** A nonstrong tournament T is an axis exactly when

    T = A => M => A^op,

up to isomorphism, where A is a strong tournament or a singleton, M is a possibly empty self-converse tournament, and ALL ordinary vertex-deleted cards of A are isomorphic. In particular every nonstrong axis is self-converse, but it need not be pure-blue in path reflection.

Proof: let A=C1,B=Ck, with sizes a,b. Select any first-card H=(A-v)=>M=>B and last-card J=A=>M=>(B-w). The axis hypothesis says H is ordinarily isomorphic either to J or J^op. If a>1 the first component of H has size<a, whereas J starts with the intact A; direct equality impossible. If b>1 the dual comparison gives the same conclusion. If a=b=1, direct equality of the shifted component words forces all entries singleton, giving the transitive case.

Otherwise H=J^op as ordinary components. Compare the intact last blocks: B=A^op, so a=b. Choose w as the opposite of v through this isomorphism; the initial component words A-v and (B-w)^op now coincide. Cancel the common initial word and intact last component. The middle M must be self-converse. When a>1, any two head cards have first-component size<a and last size a, so they cannot be converses. Axis equality therefore forces every A-v to be ordinarily isomorphic. When a=1 this condition is automatic. Conversely all these hypotheses give a single merged endpoint card. This proves the characterization.

**Corollary A1.** For every n>=4, a nonstrong axis node is uniquely determined among ALL tournament nodes by its single merged support card. In particular the pure-blue singleton-profile confusion at order6 is not a collision of axis addresses.

Reconstruct: if a>1 orient the card C with the larger end component last (the first has size<a, last has size a). Recover A as the converse of that last block. Remove prefix components totaling a-1 vertices, necessarily a unique boundary, and the last block. The remaining component word is M. Then rebuild A=>M=>A^op. If a=1 the card is M=>1; test removing a singleton endpoint to see whether the remaining word is self-converse. Both endpoints can pass only for the entirely singleton word: if both the one-symbol-deleted prefix and suffix are self-converse, their reflection equations make the original word 2-periodic, and since both end symbols are singleton, the reflection of the first symbol in the even-length truncated word forces the second to be singleton too (when the original length is even, the endpoints already suffice). The direct length-one boundary is transitive.

The two a>1 and a=1 algorithms cannot both work for a nontransitive card. In the orientation of the a>1 algorithm C ends with A^op of size a>=3. The only possible singleton-removal occurs at its first block. Removing that one vertex leaves at least one component from the A-v prefix (a-2>=1), smaller than a; the resulting word cannot be self-converse because the intact last size is a.

Finally a card of a nonstrong axis is itself nonstrong for n>=3. A strong tournament T of order n>=4 has at least one strong vertex-deletion card: choose a maximal-size proper strong induced subtournament S (a directed triangle exists). If |S|<=n-2, each external vertex is uniform to S by maximality. Strong connectivity forces both classes U=>S and S=>V and an arc from V to U. Adding these two endpoints gives a larger strong induced tournament; hence only |S|=n-2 can remain. But then deleting any vertex of S leaves the two external vertices and a nonempty middle in a strong cyclic join, giving a strong (n-1)-card after all. Since every vertex of a strong tournament is endpoint-eligible, its support cannot equal the one nonstrong card of the nonstrong axis. This proves A1. At order3 the known TT3/C3 axis collision remains.

## 3. Exact structural restriction on the endpoint component

If a tournament A has the same ordinary card at every deletion (as required by Theorem A), then every nonempty outdegree class has the SAME ODD size s, and the degree list is

    g(s-1)/2, g(s-1)/2+1, ..., g(s-1)/2+g-1,

where g is the number of classes, n=gs. Each value occurs s times. The partition into these groups is equitable: internally each induced tournament is regular; each vertex beats (s+1)/2 vertices of each lower degree group and (s-1)/2 of each higher group.

Proof: let n_t be the number of vertices of total outdegree t. For a vertex v let i_v(t) count its inneighbors of total degree t. The difference between the number of original and card vertices of degree >=t is

    B_t = 1[d(v)>=t] + i_v(t).

The left side is independent of deletion v by hypothesis. For v in degree group t, i_v(t)=B_t-1 is its internal indegree, constant, hence B_t=(n_t+1)/2. Now for degrees t>u, the number of arcs t-group -> u-group is n_u(n_t+1)/2, and the reverse number is n_t(n_u-1)/2. Their sum must be n_t n_u, forcing n_t=n_u. Thus all sizes equal, odd; summing the fixed outneighbor counts gives the consecutive values above. If s=1 the tournament is transitive (scores 0,...,n-1). In particular for a nontrivial strong endpoint A of PRIME order in Theorem A, ordinary card uniformity forces regularity. No converse sufficiency or general monomorphic tournament classification is asserted.

## 4. Support-only decoder on the singleton-ended sector

**Theorem B.** Within the class of tournaments having at least one singleton endpoint SCC, any collision of D consists of two tournaments with exactly ONE nontrivial strong component and exactly ONE singleton endpoint vertex, no other singleton vertices. More explicitly the only unresolved case in this class is the two converse-placement candidates

    1 => S   versus   S => 1

with S strong, nonself-converse. Outside that narrow case the support alone reconstructs, even before weights or factorization are used.

Proof. Handle transitive T separately: its cards are transitive. A nontransitive member of the endpoint-singleton class has a card deleting that singleton and retaining all nontrivial SCCs, hence a nontransitive card.

In other cases remove the maximal singleton runs of sizes l,r at the beginning and end of T, leaving a core word K starting/ending in nontrivial SCCs. At least one of l,r is positive.

**Both positive:** every endpoint card retains the same K, and ordered singleton run pairs are exactly (l-1,r),(l,r-1). In particular their total l+r-1 is constant, even if two cards merge. If K is not self-converse, align each card's K in a fixed orientation; take coordinatewise maxima to recover l,r. If K is self-converse, each pair is read unordered: recover l+r from card total+1, and min(l,r) from the minimum of all observed endpoint run lengths+1. This determines the parent up to converse.

**Exactly one positive:** orient so T=1^l=>C, C with no singleton endpoint SCCs. Deleting the leading singleton gives the UNIQUE card of smallest endpoint-singleton total l-1. Deleting any vertex of the last strong component retains all l prefix singletons, hence total>=l. Thus the variation separates this case from both-positive. If l>=2 the min card has exactly one nonzero singleton run (length l-1), so prepend a singleton at that named end to recover T.

If l=1 the min card is C with no singleton ends, and only its two end placements remain possible. If C is self-converse they already merge. If C has at least two SCCs, write C=A=>M=>B, both A,B strong nontrivial. Compare the other-card sets of 1=>C and 1=>C^op (the latter is the converse of C=>1).

We can identify a common card with an unambiguous orientation of the prefixed singleton. In a strong component of size b>3, some deletion has NO sink: otherwise for every deleted vertex v there is a vertex whose sole outneighbor in the original component was v, because the original strong component has no sink. Different v require different such vertices. All vertices would then have outdegree1, so b=3, contradiction. If B has size>3 there is therefore an other-card with terminal singleton run0 (and leading run1); equality forces A to have size>3 too, and the same named orientation is determined in both card sets. If B has size3, it is a cyclic triangle, every deletion is two singleton components, giving terminal singleton run at least2 (possibly additional adjacent singletons in M). If the opposite end A were larger, it would have an other-card with terminal run0, absent from the first set. Thus A also cyclic3. Orient a common card by its unique end with singleton run exactly1, against run>=2.

In either case, the aligned card from the first placement is 1=>A=>M=>(B-v); the one from the other is 1=>B^op=>M^op=>(A^op-w). Equality of their ordinary component words forces A=B^op (first strong component), after which terminal deletion words on both sides have exactly |A|-1 vertices. Removing those suffixes and the identical leading components forces M=M^op. Hence C is self-converse, contradicting the assumption. Only when C is ONE strong component S does this intact-end comparison fail. This proves Theorem B; it does not assert collisions between distinct one-ended S nodes actually have equal weighted rows. Prior S72's source-lift examples motivate exactly this residual one-core sector.

## 5. Independent bounded controls

Generated every ordinary class through order7 by adjoining each possible one-vertex column to every previous representative. Canonicalized by sorted score groups and exact permutations within each group, then merged with converse. For each representative computed SCCs by reachability and D by first/last component vertex deletion. Recovered node counts 2,3,10,34,272 at n=3..7. The total axis counts were 2,1,3,5,11; nonstrong axes 1,1,2,3,9. In the singleton-ended class, counts outside the exceptional one-core singleton placement were 1,1,3,5,19, with no support collisions touching these. Exceptional class counts 0,1,1,6,35; four support collisions at n7, all inside that excluded sector. Verified Theorem A by direct ordinary card equality for every nonstrong representative. These are independent bounded controls; all structural results above are combinatorial proofs.

## 6. Archive dictionary and next question

- [Adaptive canonical ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/adaptive_metagraph_reformulation_20261103/METAGRAPH.md): strong-component words and canonical orientation must survive the observer. Here the singleton-run pair gives exact orientation except one strong core.
- [Metagraph growth compression audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_growth_20261020/enumeration.md): scalar incidence loses alignment; in a restricted sector the SUPPORT is in fact enough, and the residual is explicitly identified.
- [THM830 gap tournament mirror calculus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-830-b3-deletion-deck-mirror-current-calculus.md): restricted faces retain a seam; our deletion word separates unchanged from exposed end components.
- [Euclid Erdős142 parity-lane gluing](https://github.com/eliottcassidy2000/each-problem/commit/86164350814c45211f6b8e2ce782f975e4393c12): local maxima cannot simply be glued without named midpoint shadows. The analogous distinction here is that when both ends are intact in the opposite card, one can actually decode the seam; when the whole core is exposed the support cannot distinguish converse lifts. This is a comparison of method, not a reduction of r_k(N) to tournaments. [Cauchy S213 orphan tariff](https://github.com/eliottcassidy2000/each-problem/commit/b9a20d56d6aeb5319974a8ec184698b0708fe468) and [Fermat S5997 one-port substitutability](https://github.com/eliottcassidy2000/each-problem/commit/88880cb43854f4247ae8a68640a5d69fab806aa3) retain physical endpoint data for analogous reasons.

The full primitive weighted deck remains verified through order10 by prior work, not established at all orders. Strong-axis collisions, collision with singleton-free sectors beyond the axis theorem, and weighted separation of a single core's two source lifts are separate remaining obligations.
