# Transfer 1229 — Twin seams and the first exponential loss of metagraph degree

Source: https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c (Opus March 22 S185). The source distinguishes arc-orbits, self-orbits and degeneracy. Its inference that trivial Aut excludes distinct reversals landing in one class does not follow. Here is a local exact structure and an all-order asymptotic.

## Theorem

Let n vertices, M=binom(n,2), V=A000568(n), E the number of distinct unordered nonloop adjacency pairs under one arc reversal. Then

    2E/V = M - M 2^{-(n-2)} + O(n^K 4^{-n})

for some absolute K. The leading loss is precisely the twin seam. A twin arc uv means u and v have identical orientation toward each other vertex. Reversing it is undone by their transposition. Among self-loop arc-orbits, exactly the twin arc-orbits admit an isomorphism from T to its flip preserving the marked unordered edge. Not all self-loops are of this kind.

Proof of the marked assertion. Such an isomorphism either fixes both endpoints or swaps them. The first possibility cannot reverse their arc. In the second, its remaining vertex cycles must all be odd: an even cycle elsewhere has an antipodal edge orbit on which an orientation must reverse, contradicting the fact only uv changes. Raising the isomorphism to the odd lcm of the other cycle lengths is therefore precisely the endpoint transposition. This implies the twin condition. Conversely the transposition works. Contracting the two twins to one distinguished vertex gives a bijection of twin-marked classes with vertex-marked tournament classes on n−1 vertices; the internal orientation of the two twins contributes no isomorphism choice.

Proof of asymptotic. Under uniform labeled T every edge is twin with probability 2^{-(n-2)}. Let g move s vertices; f=n−s. On the M unordered pairs let D(g)=M−number of pair orbits. In the signed bit-coordinate action, discrepancy d(T,gT)≤2 requires at most two violated recurrence equations. For a prescribed set of violated equations each pair orbit admits at most two assignments, so its probability is ≤(1+M+binom(M,2))2^{-D(g)}. The number of fixed pairs is at most binom(f,2)+s/2, whence D≥s(2n−s−2)/4. For s=3, D=2(n−2) exactly. For s=4 the bound is 2n−6. Summing over permutations with s≥3 gives O(n^K4^{-n}): for fixed s=3,...,8 use the displayed bound; for 9≤s≤n/2 use D≥s(3n/8−1/2), and for s>n/2 D≥s(n−2)/4, absorbing n^s and the polynomial prefactor. These are union bounds, not assumptions of independence.

Relative to the M distinct physical flips, loss in distinct nonloop neighbors is at most M. For a board with no g of support≥3 and discrepancy≤2, the only self loops are twin flips: a transposition has discrepancy 1+2r where r is the number of unlike outside contacts. Distinct physical flips x,y reaching the same class require g(T^x)=T^y, hence d(gT,T)=0 or 2 (since g permutes flip coordinates). A transposition cannot do that, and the identity cannot map distinct flips. Consequently the degree loss on the good set equals the twin count. Outside it the error is O(M) times its probability.

Passing from labels to uniform classes weights labeled boards by |Aut|. Any nonidentity tournament automorphism has only odd vertex cycles and support≥3. The same union sum bounds E(|Aut|−1)=O(n^K4^{-n}); bounded degree/twin observables of size M therefore retain the claim in class average. Handshaking concludes.

## Exact finite replay
Use bits in lexicographic pair order, bit 1 means i→j. For n=3,4,5,6 enumerate all masks, generate the orbit of each unassigned mask under all n! permutations (including orientation signs), then for each representative flip each coordinate and collect distinct nonloop orbit IDs. Counts:
n: 3,4,5,6; V: 2,4,12,56; E: 1,5,30,290.
Raw representative loop-flip counts: 2,6,16,60; raw twin-flip counts: 2,4,12,50. These representative physical counts are not arc-orbit counts when Aut is nontrivial. At n=4 mask 4, flip coordinate (0,2) is a non-twin loop (mask 6 is isomorphic), the first separation. The algorithm uses each representative's entire physical flip set, not a presumed orbit injectivity.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8 — klein-2026-07-04-S125: LRCLargeTightener.lean (HYP-4079) -- THM-615 Lemma 3 discrepancy core formalized sorry-free (exists_reach_eq_sixth: large multiplier hits reach=1/6 on any 1/w interval; large_tightener_folded_ge: folded value >= 1/12 when the good band fits a 1/w1 interval, via psi non-extremity). Registered. The loose-end confinement half, built on S123 folding + S120 margin. HONEST: large-tightener only; small-tightener near-AP argmax residual open (LRC-equivalent).
- https://github.com/eliottcassidy2000/math/commit/b7468500242a063d642b9423eb39f2c9d5b268f9 — opus-2026-07-09-S199: LRC(14) COMPLETION AUDIT (LRC14CompletionAudit.lean, root-wired) -- #print axioms certifies lrc14_from_B5 : LRCUpTo13 + hB5 => LRC14Statement is sorry-free (0 sorryAx), foundational + 2 native_decide (winData22) only; LRC(14) fully formalized + kernel-sound modulo the LRC(<=13) citation + the ONE open analytic obligation hB5 (residual B5>0 / signed diagonal-suppression gate); status-doc completion addendum + resolve root import conflict (keep mac-mini LRCDepth4Dispatch); session log
- https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418 — opus-2026-03-23-S248: session close — the 2 and 3 in edge orbits

Heraclitus's seven-name rank-25 result (https://github.com/eliottcassidy2000/each-problem/commit/7d1690966fcaed655421496b63ea2228161b20ed) also removes a scalar equality by inspecting a named swap graph. Here parity forbids an entire transposition family of false collisions, while marked reversible loops read exactly the twin geometry. This is an asymptotic adjacency theorem, not a Hamilton spectrum or unrestricted Erdős #151 result.
