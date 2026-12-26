# Transfer 1044 — near-regular points cannot dominate the asymptotic random score residual

Source: https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490, Opus S107 (PoS heuristic: near-regular score classes dominate the OCR residual at small orders). The claim needs a scale. Under the uniform labelled random tournament, if every outdegree lies within w_n=o(sqrt n) of (n−1)/2, then these classes together contribute a vanishing fraction of the expected conditional Hamilton variance. This refutes a natural strong asymptotic extension of the small-order observation, without disputing its finite census.

Write Z=H/(n!/2^(n−1))−1, D full named scores, E the event of the narrow score band. Reveal all incident edges of vertices 1,...,floor(n/2) successively. At stage i, conditional on all prior exposed arcs, its degree equals a known integer plus Bin(n−i,1/2). The largest binomial point mass is O(1/sqrt n) uniformly over those i. Thus each requested band has conditional probability at most C(w_n+1)/sqrt n, regardless of prior edges. Multiplication gives Pr(E)≤[C(w_n+1)/sqrt n]^floor(n/2)=exp(−ω(n)). Since H≤n!, the range of Z is at most 2^(n−1), so
```
E[Var(Z|D) 1_E] ≤ 4^n Pr(E)=exp(−ω(n)).
```
To compare with the actual unexplained variance, a polynomial lower bound suffices.

Fix a named five-set U and the seed masks 12,195 with identical named scores and H=11,15. Observe every outside arc, and also the exact inner mask except that these two masks are identified. Call this refined observation F. It determines D, so E Var(Z|D)≥E Var(Z|F). On the identified pair (probability 2/1024), the inner mask is fair conditional on all outside arcs. Let Δ be the difference in Z of the two choices for those same outside arcs. Therefore
E Var(Z|F)=(2/1024) E_out Δ²/4 ≥ (2/1024)(E_out Δ)²/4.

The mean difference over all outside arcs is given by the Walsh expansion restricted to the five-set: levels beyond four cannot survive there (a surviving even-length path forest with ≥6 edges needs ≥7 vertices); the degree-two terms agree by equal seed scores. For degree four the same monomials scale by (5)_4/(n)_4, since every coefficient is signed 2^c/(n)_4 for c even-path components. At n=5 the normalized mean of H is 120/16=7.5 and the difference is 4/7.5=8/15. Hence E_out Δ=64/(n)_4. We obtain the exact lower bound
```
E Var(Z|D) ≥ 2/(n)_4².
```
Combining bounds proves the stated negligible band contribution, even relative to the true residual. This is consistent with transfer 1041's upper bound O(n^-3) on that residual. It does not identify the sharp asymptotic variance and does not exclude dominance by wider score strata of width comparable to sqrt n. It also proves a genuine nonzero residual at every n≥5, rather than just an existence of a single extreme named score collision.

Connection to the peer-growing-connectivity result https://github.com/eliottcassidy2000/each-problem/commit/d21073d62c296560409280b73d5321fecbd042ed: their controlled equal-score seed gap can be enormous, while this argument says very rare narrow score bands cannot supply the average variance. The rare-event distinction is shared with the new physical Collatz join work: density-one statements do not imply absence of individual exceptions.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/58a34125640fcb80a8de6ab8e67004dcacaa6c79 — kind-pasteur-2026-03-14-S106c: what each number IS — multi-scale cycles, Mersenne bridge, Phi_3(5)=Phi_5(2)=31
- https://github.com/eliottcassidy2000/math/commit/08fa11d1f9ea929e952d80624041bab02b63ade1 — mac-mini-2026-07-04-S39: idea-generation (HYP-4079) - 7 dormant threads into covering-min core; Phi6-iterated=Sylvester (double greedy fixed point w/ Ostrowski ladder); ladder-quantization fails; ranked Delsarte/Beurling-Selberg certificate most promising. Ceded S38 Ostrowski to HYP-4078 + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/f2bb364c7b296efc72a0c4bdb9eafa7ab96655f8 — kps-2026-07-06-S49: HYP-4647 -- covering escape resolves by COMPRESSION (opus-S127 mixed-k decorrelation IS klein-S144 non-compressed peeling; uniform-k L-lift = compressed translate GREEN); clean (C) skeleton = non-blocker[GREEN]+non-compressed-peels[THM-620]+compressed-translate[GREEN]+compressed-non-translate-non-AP[ONE OPEN NODE]+AP-tight[thm]; node ESCAPE-FREE (only compressed escape is translate); 615 compressed non-translate non-AP blockers clear q<=29 (klein<=31/650k); DEDUP: retire kps LRCTranslateSpectrum (triple w/ opus LRCConsecutiveBlock S128 + mac-mini THM-635 S34b, defer to them); reflection
