# Transfer 2018 — the Hamilton partition function has an exact ordered-component law

Archive: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68992 (S615). The archive identifies the Hamilton path partition function and ordered strong-component multiplicativity. Preserve that theorem, not the unproved comparison to Go values or the Clausen excess.

## Exact tilted law

Let h(T) be the number of directed Hamilton paths, and choose a labelled tournament with probability proportional to h(T). Equivalently, choose a uniform random ordering of n labels, plant the n−1 consecutive forward arcs, and choose all remaining edges independently and fairly. Each tournament occurs once for each planted path, so this is exactly the size-biased measure.

Write Q_n for the probability of strong connectivity under this tilt, with Q_1=1, Q_2=0. Every SCC is an interval of the planted ordering: the path visits components in their unique topological order and cannot return. For a composition n=s_1+...+s_r, the event that these are exactly the components therefore has probability

    2^{r−1−Σ_{i<j}s_i s_j} Π_i Q_{s_i}.

The exponent counts every cross edge except the r−1 already planted boundary edges. Internal planted experiments are independent; conversely strong interiors and the required cross edges give precisely those components. This proves the formula even with singletons, and normalization gives an exact recurrence for Q_n. No independent-cut approximation.

Alternatively let B_k be the event that every crossing edge of prefix k points forward. Then P(B_k)=2^{1−k(n−k)}. For any set of cuts the joint probability is the factor above without the Q factors, using the composition determined by the cuts. Inclusion–exclusion gives every cut-count factorial moment.

## Sharp first two exponential scales

For n≥4, B_2 implies B_1 (the only added constraint is the planted first edge), and B_{n−2} implies B_{n−1}. The endpoint probabilities are both 2^{2−n}, and their intersection has probability 2^{5−2n}: the two endpoints expose 2n−3 distinct arcs, of which two are planted. Remaining cuts have 3≤k≤n−3. For n≥6 their total probability is O(2^{−3n}) with absolute constant, since k=3,n−3 contribute at most 2·2^{10−3n}, and the rest at most n·2^{17−4n} for n≥8. Thus

    1−Q_n = 2^{3−n} − 2^{5−2n} + O(2^{−3n}).

In particular almost every nonstrong tournament in the tilted law has an endpoint singleton; the simultaneous two-endpoint event is already a strictly smaller exponential order. This is a partition-function consequence, not the uniform isomorphism-class measure, and not an identification with combinatorial game addition.

Relation to the recent phase-drift countermodel: the exact joint cut register, not the scalar partition function, controls the exceptional corrections. Unlike a formal subadditive model, here the actual planted probability space supplies the joint events.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/6206b64a17f6555660528e6dc26a11f3f4c54229 — mac-mini-2026-06-27-S61: merge arXiv:2604.23906 -- HYP-3089 (exact I(13,7,1)=covering mod 7 apex bridge; V* crossover unifies paper-wall/Conj7.1-D/project-V* as one constant; analytic substitute for enumeration) + reflection three-walls-one-constant + I(k,p,1) and lonely-arc computations
- https://github.com/eliottcassidy2000/math/commit/5f54ce5ced453b8557544722fcff231b98767be9 — opus-2026-07-11-S259: ATTACK on <=6-core anti-concentration -- it HOLDS via the coprime core's EQUIDISTRIBUTION in good set G' (Weyl, density 1/7), within-G' union bound Sum-density<1 for ALL covering families (coreCover<=0.65). Corrects S258 (missed it); succeeds where single even-fold failed. Rigor = Erdos-Turan discrepancy + runner-1 positional (near-AP=S255). Reflection + HYP + script/out
- https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8 — oracle-2026-06-03-S578o: hardness = 3-term folds, not 4-term energy; 4-term is the translation-invariant shadow; how 3 encodes 4 (HYP-2114)
