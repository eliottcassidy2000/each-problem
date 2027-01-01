# §35 sampled carrier and optimal named spoke queries

Source [HN manuscript §35 pp187–193](https://github.com/openai/math/blob/a2bbc6fd79ca59f067fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), entire section personally read, Fig.26 inspected. Small disjoint patches around dust retain at most three colors and firm comparisons; stamps encode the whole row. A locally finite fine triangulation authenticates all incident stamps using one physical site, including witness-priority cells in the light locus. After forgetting same-color boundaries, heavy tiles are witness-free; through bands remain immune to conflicts except opposite spokes, whereas conflicting noncenter bands must lie entirely in one patch and are pure. Pure systems have diameter≤1+5δ, using common comparisons transported along pure bands. The wheel spoke comparison matrix has ones except for the unique opposite-spoke pairing. No independent physical cover asserted.

## Sharp direct query budget for the named spoke register

Fix an exterior label on a wheel and let m≥2 be the number of spokes of that label. Lemma35.6 uses the matrix J−P, P the permutation matching each spoke to its unique opposite (same label). The row identity is exactly an all-ones word with one zero at a known column. Suppose one row is unknown and we may query comparison against a chosen named column, repeating if allowed. Let b_j be the number of queries of column j. Distinct rows with their zeros at i,j differ in exactly b_i+b_j positions. For e known erasures and t arbitrary errors, the necessary and sufficient direct-query condition is
```
b_i+b_j ≥ d := 2t+e+1  for all i≠j.
```
Necessity follows by overlapping Hamming balls after erasing differing bits; sufficiency is unique nearest decoding on the remaining coordinates. The exact minimum total number of queries is
```
m·d/2                 if d even,
m·(d+1)/2 − 1         if d odd.
```
Proof: sort b. If b_min≥ceil(d/2), the total is ≥m ceil(d/2). Otherwise every other b_j≥d−b_min, so total≥(m−1)d−(m−2)b_min, minimized at the largest allowable b_min below ceil(d/2). For odd d choose a single floor(d/2) column and all others ceil(d/2); for even d choose all d/2. The case m=2 gives d in both formulas. Thus no error/erasure budget needs m−1 queries, one erasure needs all m, one arbitrary bit error needs 2m−1, and any unqueried pair of columns produces indistinguishable rows. The result sharpens the source's distinct-row argument into an explicit marked-query cost.

This uses the actual opposite-spoke comparison pattern, but repetition under arbitrary independent bit corruptions is a model. It does not assert several physically independent copies of a token comparison are available, or that all of a noisy sampled wheel can always be repaired. XOR-coded queries would have a different coding problem; these are direct named comparisons only.
