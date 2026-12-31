# S8: unique self-converse Paley extensions at every order; corrected full mu

Transfer796, manifest index28, opus:2026-03-05:S8, actual [source 52bf123](https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050), draft n8-anomaly-deep-dive.md and blackself8_deep.py read. This resolves its OQ-A (Paley extension uniqueness), corrects OQ-B's premise, and gives the full independence polynomial rather than the support-only proxy.

## 1. All-order one-vertex extension classification

Let R be any regular tournament on odd m=2r+1 sites, and T its extension by one vertex w. Then T is self-converse if and only if it is obtained by replacing some vertex v of R with a transitive two-site module and R has an anti-automorphism fixing v.

Proof of necessity: an anti-automorphism a of even-order T cannot fix any vertex, because it would force its outdegree to equal (m)/2, not an integer. Thus v=a(w) is an old vertex, and T-v is regular because it is the converse image of T-w. For every old u distinct from v, the two equal degrees in T-w and T-v give
  1_{u->w}=1_{u->v}.
Thus v,w are ordinary twins, i.e. identical external contacts, and their own edge is necessarily transitive. R is regular and has no ordinary twin pair (two twins have scores differing by one). Hence T has exactly one such pair: any pair wholly in R would be twins there, while a second w,u pair would imply v,u are twins in R, by equality of all outside contacts after removing w. The anti-automorphism preserves this unique pair, descends to an anti-automorphism of the quotient R, and fixes its module label v.

Conversely any anti-automorphism of R fixing v lifts by interchanging the two clones. No counting, spectrum, or accidental equality of H is needed. For each eligible v, two attachment masks are possible, N_R^+(v) and N_R^+(v) union {v}, depending on the edge between w and v. They are distinct and cannot duplicate another vertex's mask by the uniqueness argument. Different eligible vertices yield isomorphic extensions exactly when they are in the same Aut(R)-orbit: an isomorphism must preserve the unique twin pair and descend to the quotient. Internal orientation is immaterial up to swapping the names.

In particular for a Paley tournament P(q), q a prime power =3 mod4, translation is transitive and x->2v-x is an anti-automorphism fixing v (negation changes square to nonsquare). Every self-converse one-site extension of P(q) is therefore the SAME unmarked tournament: transitive doubling of one vertex. Exactly 2q of the 2^q named attachments qualify. The extension has exactly two regular deletion cards: any further one would give another twin pair. Both cards are the original Paley tournament. This holds at every Paley order, not just q=7. Independent actual anti-isomorphism backtracking for all 8+128+2048=2184 attachments of P(3),P(7),P(11) finds exactly 6,14,22 self-converse. All other attachments have only one regular deletion. At q=7 the fourteen new-outneighbor masks (bits 0..6) are 11,22,23,44,46,49,57,69,75,88,92,98,101,114.

## 2. Exact full Omega on the q=7 extension

Take w=7 with outneighbors {1,2,4}, clone of site0 with 0->7. The literal score vector is (4,3,3,4,3,4,4,3). Hamilton deletion counts are (189,135,135,135,135,135,135,189); parent H=657. This identifies the source's T_657 by its actual Paley deletion and the theorem, not just its Hamilton count.

The historical code blackself8_deep.py's mu_value lists ONLY triples of the complement; moreover for each 5-site support its cycle loop has a break after the first cyclic order. Supports and directed cyclic occurrences are not the same. Count every cycle as a cyclic order modulo rotation. Fix the least vertex of each support as the root, then use endpoint subset DP for paths from root over the support, closing each last edge back to root. The exact values are:

| length | cycle supports | directed occurrences |
|---|---:|---:|
| 3 |20|20|
| 5 |48|84|
| 7 |8|114|
| total |76|218|

On 8 sites no three disjoint odd cycles exist. There are 31 disjoint pairs of triples and 24 disjoint (triangle,5-cycle) pairs of occurrences. Therefore the FULL independence polynomial is exactly 1+218x+55x², giving 657 at x=2. The triple-only polynomial is 1+20x+31x² giving 165 at 2. This independently checks the historical target without trying 2^218 subsets. In general, given counts C(S) of cycles on each named support, the independence polynomial is a subset packing DP (process least remaining site; either uncovered or choose one odd cycle support containing it, with multiplicity C(S) and factor x).

The correct mu(C)=I(Omega(T-C),2)=H(T-C), as opposed to the source's triangle-truncated mu. For the 20 triangles its histogram against the truncated read is:
* 2 triangles: 3 -> 3,
* 6 triangles: 5 -> 5,
* 12 triangles: 9 -> 13.

Thus the genuine D_v=sum_{triangle C contains v}mu(C) is (78,70,70,70,70,70,70,78). The all-54 result of the archive holds only for the truncated read. OQ-B's proposed uniformity does NOT hold for the actual Paley extension. On 5 sites all odd cycles intersect, but length-5 multiplicity may be larger than one (P(7)'s 21 five-supports already contain 42 cyclic orders). This explains the missing +4 in twelve complement cards.

The exact automorphism and anti-isomorphism check is a score-pruned vertex permutation backtrack: candidate image j of i satisfies d(i)+d(j)=n-1 (anti) and every previous arc is reversed. Independently compare against the number of regular deletion cards by subtracting 1_{i->j} from each remaining score. For the cycle calculations, H(S) is endpoint DP summed at full subset; C(S) is rooted endpoint DP closed to the root. Pair count is sum_{S<R disjoint} C(S)C(R); triangle mu is H(V-C), independently 1+2sum C(S) over odd cycle supports in that five-card. Replayed all 70 near-regular P7 attachments: the truncated uniform D test selects exactly the fourteen twin masks; none of these has truly uniform D. No universal assertion about every possible non-Paley 8-board is needed.

## 3. Two additional scope corrections and connections

For an involutory anti-automorphism the induced path reversal permutation is an involution. Its fixed-path count has the same parity as H, which is odd by Rédei's theorem (also OCF at x=2). Thus if H/Fix is an integer at all it cannot be even. The old ambiguity about the phrase H/Fix even cannot be settled by more searches; (H-Fix)/2 is a different observable and may have either parity. This does NOT identify a named BlackSelf class from an ambiguous paper definition.

Literal source T_A (H621, |Aut|9) has bipartite triangle-disjointness with shore sizes 10,10, confirmed by actual row-mask graph coloring. By the reviewed [triangle criterion](https://github.com/eliottcassidy2000/each-problem/commit/74b53385aabe42fc4e2986490388197d25c4dea6), the entire conflict graph is indeed both claw-free and perfect, not merely C5-free. Conversely at order8 a C5-only test cannot establish perfection because of [seven-site odd-antihole census](https://github.com/eliottcassidy2000/each-problem/commit/bc636adabb6db50ae1d9196087566f31745b1619). Compare Kaczynski and Parmenides' prime extension work [prime strong entropy interpolation](https://github.com/eliottcassidy2000/each-problem/commit/3d63f0505f42d6bbbc3993c08b62e2bdc882c4a0): preserving a regular card with just one added vertex and self-converse forces a module, rather than breaking modules with sentinels.

Three archive lenses: [named deletion versus score](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [Paley difference-set coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [module/diagonal register](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). The all-order result concerns self-converse one-site extension of regular founders, not Hamilton extremality, Chan–Pak coverage, or general BlackSelf classification.
