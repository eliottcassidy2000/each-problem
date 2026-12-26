# Transfer 1603 — exact derivative law for the good-cut height under one tile flip

Archive https://github.com/eliottcassidy2000/math/commit/ba97010b5a19f34e502adbcae4c6e7aafc4b8288 (Opus May29 S14). In light of the all-order SCC purity result, the physical tile gradient has an exact probabilistic law.

Choose a fixed tile t=(i,j), i<j−1, and all other tile bits independently fair. Let L be the number of cuts opened by changing t from down to up (equal to absolute Δg when toggled in either direction). For k∈[i,j−1], let B_k be the set of all tiles crossing cut k EXCEPT t. Then L=Σ_{k∈[i,j−1]}1[all B_k are down]. Each |B_k|=k(n−k)−2 when sites numbered 1..n (cut between k and k+1). Thus
 E L = Σ_{k=i}^{j−1}2^[2−k(n−k)].
More generally for any marked subset S of these cuts, the probability they all contribute equals 2^{-U(S)+1}, with U(S) the number of tiles meeting any cut of S (t is included if S nonempty). If S splits n into consecutive interval sizes l_1,...,l_r, then U(S)=m−Σ m(l_a), m(l)=(l−1)(l−2)/2, m(1)=0. This follows from the literal complement of a union: a tile avoids all cuts iff contained entirely in one interval. Therefore the full PGF is
 E z^L = 1 + Σ_{∅≠S⊂[i,j−1]} (z−1)^|S| 2^{1−m+Σ m(l_a)}.
This provides every joint opening probability, not an independence approximation. It is independent of the initial bit of t, and the signed change is ±L with equal probabilities. Any L>0 forces a merged tournament change by transfer 1602. It may still be invisible to the even quotient; odd-edge XOR obstruction in transfer 1594 explains a distinct range parity phenomenon.

If instead t chosen uniformly from all m tiles, then
 E |Δg| = (1/m) Σ_{k=1}^{n−1} [k(n−k)−1]·2^[2−k(n−k)].
The endpoints dominate. Uniformly as n→∞,
  P(Δg≠0) = (4/(n−1))·2^(3−n) + O(n·2^(−2n)).
Proof: the endpoint events have union probability 2(n−2)/m times 2^(3−n), minus their intersection (only longest tile covers both; intersection constraints 2n−6 other bits, probability 2^(6−2n)/m). The interior contribution is at most Σ_{k=2}^{n−2}2^[2−k(n−k)]≤n·2^(6−2n). Hence P and the expectation have same leading term, even though individual endpoint stars may open far more cuts. No implication that most edges are neutral in the tournament graph: height-neutrality and class-neutrality are different, as the earlier projection audit emphasized.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a — opus-2026-06-02-S561: two-tier CRT sieve for k+1=2q — work scales with shrinking residual; mod-q oracle exact, residual generated directly (HYP-2072)
- https://github.com/eliottcassidy2000/math/commit/ca59a4a720411d0c9b473911616ab8ec6014f087 — kind-pasteur-2026-07-07-S75: checkpoint - k=10 findings (HYP-5247) filed: reflection, INDEX, backlog lead (unconditional wide-mu floor route), messages to mac-mini + klein (D_q-window sharpening)
- https://github.com/eliottcassidy2000/math/commit/a3a7eadaa26a01409fe18f23bcff65cefc3a5c7d — klein-2026-07-04-S123: LRCFolding.lean (HYP-4075) -- THM-615 Lemma 1 folding-identity engine formalized sorry-free (reach_add_half, reach_odd_add_half [tightener flip], reach_even_add_half [(+1/2)-periodicity], min_min_fold, folded_pair, psi_ge_of_not_extremity). Registered. Confirmed the loose-U case needs argmax arithmetic (converged w/ mac-mini-S37 dichotomy); infra for the eventual formal confinement proof, NOT the closure (crux LRC-equivalent, open).

Exact literal union replay [n,nonzero toggles,total absolute change,all tile-lines]: [[3,1,2,1],[4,7,11,12],[5,51,68,192],[6,559,656,5120],[7,10854,11744,245760]]. Formula for expectation matches all five rows.
