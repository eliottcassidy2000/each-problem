# Transfer 1421 — full class-chain side information costs essentially all labeled bits
Archive: https://github.com/eliottcassidy2000/math/commit/e5a4bedd151df8791964c688327641680d8e4fc9

S326 sums conditional residual entropies but leaves the side information unpriced. This transfer proves a stronger structural distinction: the entire successive induced isomorphism-class chain of a uniform labeled n-tournament has entropy C(n,2)−O(1), not C(n,2)−log₂(n!).

## The class-chain theorem
Let T be uniform labeled and C_j its induced class on the first j labels, j=1..n. For a class at size j call it bad when two vertex-deleted cards are isomorphic. The chain itself determines whether C_j is bad. Fix a representative of C_n. To assign labels in reverse order one selects a vertex whose deleted class is C_{n−1}, then repeats. If the current class is not bad, the choice is unique. Otherwise there are at most j choices. Consequently each chain fiber contains at most the product of j over its bad levels, with possible overcount due to automorphisms. Conditional entropy is bounded by Σ_{j≤n} log₂(j) P(C_j bad).

We show this series converges. Let a size-m tournament have isomorphic cards deleting distinct vertices u,v. Extend the card isomorphism to a permutation π of all m names by π(u)=v. Let s be its moved support, s≥2. On unordered pairs the relations between orientation bits and their images under π are binary equality or complement equations; all such relations are imposed except at pairs touching u.

For each fixed vertex z outside the support, the s star positions split into permutation cycles, each length≥2. Removing the unique relation touching u leaves a path in that one cycle and hence does not reduce its rank below length−1. The remaining cycles have rank at least length−1 (or inconsistency, making the probability zero). Thus the relation rank is at least (m−s)s/2. For 2≤s≤7 this already gives exponentially small union probability, since there are ≤m^s permutations of support size s.

For s≥8, the number of nonfixed unordered pairs is at least s(m−s)+C(s,2)−s/2; the only fixed pair inside the support can be a transposed pair. The complete relation bank has rank at least half that number, and removing at most m−1 equations lowers the rank by at most m−1. This gives rank ≥s(2m−s−2)/4−m+1 ≥s(m−2)/8−1. Summing m^s 2^{1−s(m−2)/8} over s≥8 is exponentially small for large m. Therefore P(bad)≤O(2^{−c m}) for some absolute c>0. This union bound permits any permutations, not just actual automorphisms; the orientation-sign inconsistency only reduces probability.

Combining the summable estimate with the fiber bound proves H(T|C_1,...,C_n)=O(1). Since the chain is a deterministic function of T, H(C_1,...,C_n)=C(n,2)−O(1). This is entropy for the labeled uniform ensemble, not uniform choice of unlabeled classes. In contrast the final class alone has H(C_n)=C(n,2)−log₂(n!)+E log₂|Aut T| by orbit-stabilizer. Every nonidentity automorphism creates a bad pair of cards, so E log₂|Aut T|=O(log(n!)2^{−cn}). The missing log-factorial is almost entirely **paid back by the chain of marks**. No free recursive codec.

## Finite census
Each tuple below is (n, labeled total, distinct class chains, bad labeled boards, conditional label entropy given chain, maximum chain fiber).
```
[[1,1,1,0,0,1],[2,2,1,2,1,2],[3,8,2,8,2.188721875540867,6],[4,64,7,64,3.610902344426084,24],[5,1024,49,1024,4.903069113594824,120]]
```
Replay: enumerate every pair bitmask n≤5; canonicalize each chart by minimum lexicographic arc-mask over all permutations, cache masks, group the prefix canonical sequence. Separately check repeated classes among all single-vertex deletions. All n=2..5 boards are bad (at 5 even pigeonhole suffices, as four-card classes number four). The asymptotic proof does not assume the finite tables have stabilized.

Archive connections:
- https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0 — opus-2026-06-03-S595: large-owner cover = 2x2 determinant (two-block); obstruction = rank-1 two-block; bounded CRT automaton empty 400/400 (HYP-2142)
- https://github.com/eliottcassidy2000/math/commit/487494b0c7aa943f755e9a253389607c542d67c4 — klein-2026-07-12-S273: the explicit two-scale constant is SMALL + adversarial-robust (C_Φ≈0.9, C_J≈7, controlled Ng=400w kills aliasing); dilation-invariance reframes the tail as primitive-spread (max Φ=0.348 to d=300, margin +0.146); rigorous gap = cross-sector cancellation (crisp lemma |Σ_s ∫ f_s g_s(wx)|≤C₀/w for kps); sin(πℓ/7) factor only 1.82×; HYP-6285 + renumber S272 6270→6272
- https://github.com/eliottcassidy2000/math/commit/f837f92de9acab8e1dc88e6ea756679218db7350 — kind-pasteur-2026-07-18-S128c77: THM-1149 maximiser proof sketch (balance => edges 7/24,7/12,7/8 = ratio 1:2:3; affine/Moebius forces d proportional; grid gives 0.333 vs exactly 0) + absorbs MISTAKE-171 + HYP-7595 + session log
Rank-one owner obstruction and adversarial cross-sector cancellation both highlight that the named constraints, not their count, matter; the maximizer balance sketch is another distinction between projected evidence and literal rank. Hadamard's recent parity menu loses only rare cross-span collisions; here the successive class-chain marks lose only a bounded amount of labeled entropy. No compression of uniform bits below entropy and no automorphism-tower result.
