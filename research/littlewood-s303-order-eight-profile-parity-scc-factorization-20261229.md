# S303: distance-profile parity fails at order eight; exact SCC generating law

Source: [March 24 S303](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270). The archived observations concern the converse-merged profile from the transitive origin and conjecture P(-1)=0 from orders 5–7. This conjecture fails at the very next order. The underlying weight is the feedback-arc minimum (FAS), which equals both origin-to-class distances even without an all-order arbitrary-pair completeness theorem.

## Exhaustive order-eight profile

Extend one representative of every ordinary order-seven class by a new vertex with all 2^7 orientations, canonicalize by score blocks and deduplicate. This covers every order-eight tournament class since deleting the new vertex gives an order-seven tournament. Compute FAS by subset DP: append each candidate last vertex j to the previous subset, charging its outgoing arcs to the vertices already placed. Merge converse pairs by canonicalizing the transpose. Independent replay instead traversed all 2^21 pinned chart words and their Hamilton-order canonicalizations, finding the same profiles.

| Distance d | Ordinary | Self-converse | Converse-merged |
|---:|---:|---:|---:|
|0|1|1|1|
|1|21|3|12|
|2|151|11|81|
|3|584|20|302|
|4|1429|33|731|
|5|2141|41|1091|
|6|1797|37|917|
|7|690|22|356|
|8|66|8|37|
|Total|6880|176|3528|

Alternating sums are +8 ordinary, +4 self-converse, +6 merged. Equivalently there are 1767 even-distance and 1761 odd-distance merged classes. This refutes the proposed balance beyond n=7. The maximum origin distance is 8; this table does not independently certify the full all-pairs order-eight diameter.

## Exact structural generating series

Let S(z,q) sum z^n q^f over nonempty strongly connected ordinary tournament classes, including singleton. Let S_sc(z,q) be its self-converse subseries. Write A for all ordinary classes (including empty), C for all self-converse classes, and B for all converse-merged classes. Then as formal power series:

A(z,q)=1/(1−S(z,q)),    C(z,q)=(1+S_sc(z,q))/(1−S(z²,q²)),    B(z,q)=(A(z,q)+C(z,q))/2.

Proof: the condensation of a tournament is a total order of directed strongly connected components. FAS is additive over this ordered join: any ranking restricts to a ranking of each component, so the cost is at least the sum; concatenate optimal component rankings to attain it. Thus the SCC factorization gives A. Converse reverses that ordered sequence and takes converse within each factor. A self-converse tournament therefore consists of an arbitrary ordered first half of SCCs, their reversed converses, and optionally one self-converse strong middle component. The paired factors contribute z^{2n}q^{2f}, yielding C. Burnside for the involution yields B. At q=-1 the paired factor contribution is always positive: only the unpaired middle component carries sign. This is an exact parity accounting law, not a duality or topological claim.

For n=0…8, the alternating coefficients of A are [1,1,1,0,−2,−2,−2,6,8]; C coefficients are [1,1,1,0,0,2,2,−6,4]. The resulting strong-only alternating coefficients of S for n=1…8 are [1,0,−1,−1,2,−1,5,−6]; those of S_sc are [1,0,−1,−1,2,1,−9,0]. At order eight the self-converse alternating sum +4 is entirely from paired SCCs, even though its strong-middle contribution vanishes.

## First-shell height is not quantized by distance

Reversing an arc of span d≥2 in the increasing tournament yields a strongly connected interval of length d+1 and n−d possible placements. Each placement is a distinct ordinary class by the ordered SCC structure; H=1+2^(d−1) by the [sharp single-flip construction](https://github.com/eliottcassidy2000/each-problem/commit/b284f627807c073311034cccfc3d1e7963c12e77). Thus all first-shell ordinary classes have mean H exactly 1+(2^n−2n)/M, M=binom(n−1,2), yet range from 3 to 1+2^(n−2). Converse merging pairs placements by reflection, giving ceil((n−d)/2) occurrences, so first-shell merged mean is asymptotic to (8/3)·2^n/n² by Σ_{t≥1}ceil(t/2)2^{−t}=4/3. This is exponential, not a universal linear law in n or a fixed quantization of H by distance. The archive's descriptive within-order average may still be investigated.

## Reproducibility and scope

The class-generation approach can be implemented by starting at n=1 and adjoining a named vertex with every orientation, retaining one lexicographic canonical representative per class. The FAS recurrence is D(∅)=0, D(S)=min_{j∈S}[D(S\{j})+#{i∈S\{j}:j→i}]. For each representative compute this at the full set, and count it once for ordinary profile; count once per pair with its canonical converse for merged. Independent complete pinned-chart replay verifies every entry and self-converse count. This extends the earlier [order-seven distance census](https://github.com/eliottcassidy2000/each-problem/commit/107c1af81e35f5a464514bf97dfcc1440ea1b79a) and the [S297 exact transitive return law](https://github.com/eliottcassidy2000/each-problem/commit/55087c263eae7d34ce5b6ef687d522a51c549f76). It does not infer topological manifoldness from a weight profile, or assert all-order sign asymptotics.