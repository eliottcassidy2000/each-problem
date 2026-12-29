# The leading nonloop degeneracy: exactly two named collision sectors

Transfer 1226, [Opus S208](https://github.com/eliottcassidy2000/math/commit/c27d027afc55e947201c5ef90c16dd09fd674b74), isolates the simple local-metagraph degeneracy into loop-orbit mass and extra parallel edge orbits. We derive the missing leading coefficient of the latter, improving the [exact two-defect weighted trace bound](https://github.com/eliottcassidy2000/each-problem/commit/572f60d8b5abf6fc858daf39bbda60faf183c9fb). This is for the UNMERGED ordinary single-arc reversal graph, not complement lines.

Let N=binom(n,2). Let m(C,D) be the number of physical unordered edge orbits connecting distinct unlabelled classes C,D (an orbit of the reversible marked edge (T,e), identified with its representation from either endpoint). Put M=Σ_{C<D:m>0}(m-1). Thus the archived D=T-2E satisfies D=S+2M, where S is the number of self-loop-directed arc orbits. We prove
```
M ~ 6 * 2^(N-2n)/(n-4)!,
D-S ~ 12 * 2^(N-2n)/(n-4)!.
```
In particular the earlier exact W_n=tr(R²)-N A_n has M/W_n→1/8, not merely the previous upper bound M<=W_n/4. The two contributions to M have asymptotic ratio 2:1.

## Witness classification

For a nonloop multiplicity m>=2, choose arcs e,f in DIFFERENT Aut(T)-orbits of a representative T whose reversals give the same class. An isomorphism g from T^e to T^f gives gT=T^{g(e),f}. It cannot have g(e)=f (then it is an automorphism taking one mark to the other), so its physical displacement is two. In particular g is even, because the sign of the orientation-vector parity shift under a vertex permutation is its permutation sign. It follows that support 1 or 2 is impossible. For support 3, g is a 3-cycle; support 4 gives a double transposition. For support k>=5 the two-defect witness count is negligible on the stated scale, by the orbit-loss tail of the previous exact W formula. We may use the same tail even with displacement bounded by any fixed integer instead of two: only the polynomial number of specified defect sets changes, and the first support has orbit loss >=2.5n-O(1).

### Sector A: a directed triangle with one defective external row

For a 3-cycle g on U={a,b,c}, the pair orbits meeting U have length 3: one internal orbit and one for each outside vertex. Exactly one orbit can have two disagreements. If it is the internal orbit, U is transitive and has identical exterior connections from each member. Of the three internal edges, two flip to another transitive module (self-loop), and only one flips to a cycle. Thus no pair of distinct internal marks produces nonloop multiplicity.

If the defective orbit is the row to an outside vertex x, the internal triangle is cyclic, all sites y other than U and x see the three U vertices identically, and the x-row is a nonconstant 3-bit word. Let the three arcs to x vary freely (physical cube). Choose the unordered triple, x, either of the two internal cycle orientations, one uniform bit for each y outside U∪{x}, and all orientations among the n−3 sites outside U. The number of named charts is
```
C_A = binom(n,3)(n-3) * 2^(N-2n+3).
```
C3 rotates the three variable bits so the quotient is the four-vertex Hamming-weight path. The central edge (weights 1 and 2) has two physical flips in each direction. Its two class vertices are generically rigid (proved below), so it contributes one to M. The weight 0 and 3 vertices have C3 symmetry and their corresponding outgoing physical flips collapse into one orbit, hence they contribute no extra nonloop edge.

### Sector B: two pairs with crossed middle contacts

For g=(ab)(cd), its two antipodal edges ab,cd are forced disagreements because their endpoints swap. If displacement is two then every other edge is preserved by g. Thus all outside sites see each pair as identical, and the cross block has two bits (a→c=b→d, a→d=b→c). If those bits are equal then each pair is a genuine twin module; its internal flip is a loop and there is no nonloop excess from the two-defect witness.

If the bits are unequal the cross block is a directed 4-cycle (either chirality). Vary the two internal pair edges freely, producing a physical square. Choose two unordered pairs in 3 binom(n,4) ways, choose the cross chirality and all outside contacts (two independent bits per outside site), and the outside orientations. Thus the chart count is
```
C_B = 3 binom(n,4) * 2^(N-2n+3).
```
The simultaneous swap of both pairs acts antipodally on the square, whose quotient has two class vertices and two parallel physical flips. Individual pair swaps also reverse four cross contacts and swap an internal arc, so have displacement five and do not identify corners. Its central edge contributes one to M, with both endpoints generically rigid.

## Generic uniqueness of these charts

Here the required probability is conditional on one of the two named chart patterns; an unconditioned typical-board result cannot simply be reused. A polynomial number of permutations of support <=4 that fail to preserve the designated blocks (U for sector A; the two distinct pairs for sector B, all other sites singletons) are unlikely to be near-alignments: choose a relocated vertex v whose image is in a different designated block. For each untouched outside site y (outside the four special sites and the support, leaving at least n−8), the orientations from v and g(v) to y are independent fair bits, independent across y even under the chart pattern. Thus chance of at most eight mismatches is O(n^8 2^{-n+8}). Union over <=n^4 permutations and over the at most eight corners. The probability tends to zero.

For support >=5, use the unconditioned orbit-loss tail, bounding labeled boards with displacement <=8 by O(poly(n)2^(N-2.5n)); each board lies in O(n^4) possible named charts, by picking the four relevant sites and partition. Bad-chart count from this cause is still o(C_A+C_B). Thus all but o(1) of named charts simultaneously exclude all such extra near-alignments at their corners. Call these charts good.

For a good sector-A chart any isomorphism of corners is within S3 on U (corner-to-corner displacement<=3), and only the cyclic group preserves the internal cyclic orientation, so chart stabilizer is exactly C3. The weight-one/two corners are rigid, since rotating a nonconstant row cannot fix it. For good sector B only the subgroup generated by the simultaneous pair-swap can identify corners; chart stabilizer order two, and both class vertices are rigid.

Furthermore good chart *edges* cannot coincide across different chart orbits. On a central endpoint the only even nonidentity permutation of displacement two in sector A is one of the two rotations of the same U, and its unique defective row x determines the chart. In B the only such permutation is the simultaneous pair swap, determining the two pairs and remaining fixed exterior bits. These properties are isomorphism invariant. Thus if another chart central edge were identified with this one, its endpoint transports this same witness and therefore transports the entire chart. This also precludes identifying sector A with sector B.

Consequently the two good chart orbit banks give distinct contributions to M of at least (1-o(1))3 C_A/n! and (1-o(1))2 C_B/n!. Since binom(n,3)(n-3)=4 binom(n,4), their sum is
```
(1-o(1)) 144 binom(n,4) 2^(N-2n)/n!
= (1-o(1)) 6*2^(N-2n)/(n-4)!.
```

## Matching upper bound, without overcounting symmetric exceptional classes

Every remaining excess nonloop edge has a witness of the restricted kind e,f from different marked arc orbits. Such witnesses count at least 4(m-1) per unordered class pair after dividing the labeled witness sum by n!. To see this directly, for the m marked orbits let s_i and t_i be their physical orbit sizes at the two endpoints, with s_i=|Aut(C)|/a_i, t_i=|Aut(D)|/a_i, where a_i is their shared marked stabilizer (reversing the marked arc preserves its stabilizer). The normalized number of ordered witnesses for distinct orbit indices at C is Σ_{i≠j} s_i s_j |Aut(D)|/|Aut(C)|=Σ_{i≠j}s_i t_j>=m(m-1). Count the reverse direction too. Since m>=2, that is >=4(m-1). This charges genuine excess without dividing bad classes by an assumed generic orbit size.

For both leading supports we classified ALL possibilities. The internal triple and genuine two-twin-pair sectors cannot supply distinct nonloop marks. If an uncounted extra edge has any remaining support-3 or -4 witness then it belongs to a bad chart; each named such chart has only a bounded number of support-3/4 witnesses of its defining type (constant corners and choices of the defective arcs). The bad chart count is o(C_A+C_B). Higher-support witnesses are negligible by the polynomial-tail bound. Divide by n!, use the per-edge witness inequality, and get o(2^(N-2n)/(n-4)!) residual excess. In a good chart the marked orbits leading to any duplicate nonloop target are exactly its middle flips: an additional such mark would supply another even displacement-two near-alignment, contradicting the proved local classification. Thus its excess is exactly one. This gives the matching upper bound and proves the claimed asymptotic, with sector A contributing 2/3 and sector B 1/3.

The factor separating W and actual M is meaningful: sector A has extra weighted return mass at its two symmetry-rich ends, and in sector B genuine twin pairs yield weighted self-loop cross terms. Those mass terms do not represent extra nonloop edges. We have not computed the exact loop number S beyond the previously proved leading term or an exact finite expression for E.

## Three archive lenses
- [KPS S20, independent plane versus joined color predictor](https://github.com/eliottcassidy2000/math/commit/93588ec4df5c33cda0e4ba3fa02749b5689d92dc) shows the loss of information when distinct correlated components are aggregated. Here weighted orbit traces omit the distinction between genuine extra edges and high-stabilizer mass; the two small charts recover it.
- [Mac-mini S57, bypassing a mapped obstruction](https://github.com/eliottcassidy2000/math/commit/041b6db5ee8d433a4820a9ade4abf46e51cfc153) separates a coarse obstruction from the remaining sharp case. The exact W trace bound likewise narrows the task but does not by itself identify M; local marked geometry does.
- [Boxeph S45, residue-diagonal convention](https://github.com/eliottcassidy2000/math/commit/a8340cd042e8e6257502d16f8fa4e55c5a0bccb8) records when a diagonal sum carries no target mass. Here a weighted diagonal return contributes to W yet not to nonloop excess.
- [Riemann's odd-cycle finite-precision Burnside core](https://github.com/eliottcassidy2000/each-problem/commit/d3d7bb2176dcb3585482bcb2ea9d89522da17622) keeps orbit types before scalar evaluation. The two surviving near-alignments realize exactly such an orbit-type split at the graph level, not a shared number-theoretic proof.

No result about Chan–Pak, Gilbreath, or the original Collatz conjecture follows.
