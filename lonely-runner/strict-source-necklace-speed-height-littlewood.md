# Strict circular source classes: exact speed-height spectrum and entropy bound (Oracle S512)

[S512 archival capstone](https://github.com/eliottcassidy2000/math/blob/a565e647904d958b53b36d3dd969a4337f8f9abb/07-reflections/lrc-tournament-analysis-capstone-s512.md) uses a finite speed box; its zero failures are not a proof of every speed set at n≤7. Moreover [its exact script](https://github.com/eliottcassidy2000/math/blob/a565e647904d958b53b36d3dd969a4337f8f9abb/04-computation/lrc_source_reachability_deep_s512.py) admits non-tournaments on the boundary (both directions zero at a coincident or antipodal pair). The actual output shows H=4 and H=7 with degree sums 8 and 8, rather than 10, at n=6; these are not tournaments. It also reports a second n=4 class of score sum 2 rather than 3. Hence the finite-box menu needs correction. We replace the box observation by a precise height spectrum for every strict source type.

For each necklace class C from [the reviewed odd-run classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/714b00a1e2d93c3c5cdf112d2f6d3042f0304d2e), let b(C) be the least maximum speed in a primitive bank of m=n−1 distinct positive integer speeds realizing a strict observer source of type C at some non-wall time. Every type occurs (n≥5), so define B_n=max_C b(C). At n=4 only the transitive strict class occurs.

## Exact enumeration

At maximum speed B sweep the GLOBAL arrangement of time walls on [0,1/2] for all speeds up to B:
- (nk±1)/(nv), 1≤v≤B (observer threshold);
- k/(2d), 1≤d<B (runner collisions or antipodes).
Add endpoints. The arrangement is finite, all exact rational. The strict property and chart are constant on each open cell; t→1−t reverses the circular order, and since speed bank is fixed it reverses all arcs. To cover every orientation, either process the reflected chart too, or sweep [0,1]. IMPORTANT: the reported counts below explicitly scan both sides by recording each found run necklace and its reversal with the reflected time. A non-wall strict chart found at any speed wall irrelevant to its own bank extends to a nearby open global cell. At each midpoint collect safe speeds, take every m-subset including B, discard nonprimitive sets, form the P/A sequence, and canonicalize ordered P-run sizes by cyclic rotation. First occurrence when B increases equals b(C).

## Entropy obstruction

There are O(B²) global walls since Σ2v and Σ2d are O(B²), regardless of n. At each cell there are at most C(B,m) banks; exact classes per height B therefore at most O(B²) C(B,m). Meanwhile the identity term in the Burnside sum gives the lower bound B(m)≥2^{m−1}/m; the nonidentity rotations contribute only O(m²·2^{m/2}) and hence the asymptotic B(m)∼2^{m−1}/m. From the binomial entropy bound, if B/m→c>1, then log C(B,m)≤m[c log c−(c−1)log(c−1)]. Therefore
 liminf B_n/(n−1) ≥ c_* = 1.2938153733404…,
the unique c>1 with c log c−(c−1)log(c−1)=log2. This is an information-theoretic obstruction to low-height universality, not an LRC obstruction: a bank only needs to hit *one* class, not all. The sharp S511 universal even grid upper bound gives limsup B_n/(n−1)≤2, by taking the strict safe coordinate residues as speeds at common time 1/q (and removing their gcd if necessary).

Archive lenses: [finite field orbit compression](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). Analogy: [named cycle overlap](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), where counting labels rather than averaging changes the necessary budget.

## Replayed exact histogram

|n|least height : count|
|---|---|
|4|4:1|
|5|5:2|
|6|6:3, 7:1|
|7|7:5, 8:1|
|8|8:9, 9:1|
|9|9:11, 10:5|
|10|10:16, 11:11, 12:3|
|11|11:22, 12:26, 13:4|
|12|12:34, 13:46, 14:14|
|13|13:43, 14:74, 15:41, 16:14|
|14|14:49, 15:122, 16:120, 17:22, 18:3|
|15|15:65, 16:217, 17:194, 18:96, 19:14|
All target counts reached. The worst height at orders 4…15 is 4,5,7,8,9,10,12,13,14,16,18,19. Each permitted class is witnessed by an explicit primitive bank at a rational interior phase; the global wall method excludes every lower height. The grid proof and counting lower bound concern strict class universality only.
