# Transfer 505 — the Golay gluing changes a physical tournament mean observer

Source [S101 broadcast](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584), [actual script](https://github.com/eliottcassidy2000/math/commit/52900edf798a83f10987e0b5393d6213c379481b). The source's literal equation "Golay = 3 * extended Hamming" is false as a direct sum of codes: the two codes have equal length and dimension but different dual distances. Here this changes an exact physical Hamilton observer and has a measurable asymptotic effect. This is a mathematical averaging design, not a cryptographic construction or a Moonshine equivalence.

## 1. Two actual codes on the same 24 arc positions

Use the direct sum C_H=RM(1,3)⊕RM(1,3)⊕RM(1,3), where each block consists of the affine Boolean functions on F₂³, i.e. the extended [8,4,4] Hamming code. It is self-dual since each basis pair overlaps in an even number of sites, and dimension 4 is half its length.

For C_G, use polynomial g=x¹¹+x⁹+x⁷+x⁶+x⁵+x+1, take all polynomials g·u over F₂ with deg u<12, and append the parity bit at coordinate 23. The 12 rows (shifted generator then appended parity) are independent by their distinct leading terms. Their pairwise dot products are all zero by direct integer bit replay, so dimension 12 gives self-duality. Enumerating 4096 codewords gives exactly the extended Golay weight enumerator. The two enumerators are

    W_H=1+42z⁴+591z⁸+2828z¹²+591z¹⁶+42z²⁰+z²⁴,
    W_G=1+759z⁸+2576z¹²+759z¹⁶+z²⁴.

These counts also give a self-contained finite verification of the only coding properties needed here; no uniqueness theorem about Golay codes is needed. The tripling construction in the archive should therefore be understood as a gluing, not a direct sum.

## 2. Exact mean blindness and sharp first failure

Let n≥8, M=binom(n,2), and embed the 24 coordinates injectively into labeled tournament arcs. Choose an affine coset of either code for the 24 arc bits, uniformly sample a word within that coset, and sample every remaining arc independently fair. Both banks have exactly 2^(M−12) different physical orientations; they use the same number of queries.

Write F(T)=H(T)/(n!/2^(n−1))−1. The coset mean of F equals

    Σ_(S in embedded C^⊥, S≠∅) F_hat(S) (−1)^(a·S),

where a is the 24-bit coset address. This follows by averaging individual characters: each unselected arc kills a nonzero character, and on the selected arcs only the dual code survives. The Walsh forest formula says the nonzero supports of F are precisely nonempty disjoint forests of positive even-edge paths, with coefficient magnitude 2^c/(n)_d for d edges and c components. In particular d≤2floor((n−1)/2).

Consequently at n=8 the Golay bank has *exactly zero* F mean for every placement and every coset, whereas the Hamming direct sum can have a nonzero mean already then. Place a weight-four Hamming word on four consecutive edges of a five-vertex path and embed the other 20 coordinates arbitrarily on distinct unused arcs. Its Walsh coefficient is nonzero. By character orthogonality the coset mean cannot vanish identically. At n=9 the Golay property can first fail: map a weight-eight word to an eight-edge simple path on nine vertices, and its remaining coordinates to any distinct unused edges. The surviving coefficient has magnitude 2/(9)_8. Thus there is at least one nonzero coset bias. These are exact marked physical witnesses; equality of code dimensions did not predict them.

## 3. Random placements separate the two banks by ten powers of n in variance

For each placement, average the squared coset bias over a uniform coset address. By orthogonality it is the sum of squared Walsh coefficients on embedded nonzero dual words. Now choose a uniformly random injective placement of the 24 labels among the M arcs. Each given word of weight d has uniform d-subset support, hence

    E_placement,coset (coset mean F)² = Σ_(d>0) A_d(C^⊥) E_d(F)/binom(M,d).

Here E_d(F) is the whole degree-d Walsh energy and A_d is the number of codewords of weight d. This is an exact finite identity for any n≥8 and any binary linear code, even without self-duality.

For fixed d=2j, counting the even-path forests gives E_(2j)=2^j/(j! n^j)(1+O_j(1/n)), because the leading term consists of j disjoint wedges. Also binom(M,2j)∼n^(4j)/(2^(2j)(2j)!). Thus for the Hamming direct sum, the first nonzero level j=2 dominates:

    mean squared bias = 32256 n^(-10)(1+O(1/n)).

For the Golay gluing, j=4 dominates:

    mean squared bias = 5222891520 n^(-20)(1+O(1/n)).

Constants are 42·2·16·4! and 759·(2/3)·256·8!, respectively. This is a strict ten-power separation at the same exact coset query cost, or a five-power separation for RMS bias. It concerns only the average over random placements and cosets, not arbitrary best/worst placements or estimation error of an individual sample. It does not establish second-moment preservation of the entire tournament count distribution. Indeed a single surviving Walsh dual word in H² could cause a variance bias despite exact mean.

The [peer's cut-switching orbit](https://github.com/eliottcassidy2000/each-problem/commit/5ab2f0e1cb566b6398e88b3817048946f35a7b2b) supplies a different mean-preservation mechanism: its dual consists of cycles, disjoint from path-forest supports even when minimum dual weight is small. The present example isolates a distance-based mechanism with equal query cost. The geometric support of the dual, not the weight enumerator alone, decides a specific placement. This makes the next concrete question: can a dual code placement simultaneously avoid the support of H and the larger support of H²?

## Replay and archive lenses

Generated all 4096 words of each code and all 144 generating-row dot products of the Golay candidate. Weight counts agree with the displayed polynomials. The explicit Golay rows in 24-bit integer notation (least significant bit = x⁰; coordinate 23 = appended parity) are 8391395, 8394182, 8399756, 8410904, 8433200, 8477792, 8566976, 8745344, 9102080, 9815552, 11242496, 14096384. An octad is word 8391395. This makes the finite code census reproducible without external tables.

- [Sphere-packing connection synthesis](https://github.com/eliottcassidy2000/math/commit/7207e482906555e51f7315f95ef5b63c5349bb62): it identifies the Hamming and Golay carrier sizes; the present dual support test shows which part of that analogy actually acts on Hamilton path counts.
- [Signed affine Golay centroid chart](https://github.com/eliottcassidy2000/math/commit/c275ecc75826257b8c213ef6e4a1d746eff3e265): like its marked centroid versus scalar cell count, physical placement matters before averaging.
- [Spectral metagraph and classical code dictionary](https://github.com/eliottcassidy2000/math/commit/815c029393a08ebbab06189c233c24f71817b967): the Walsh grading is exact on the labeled cube; here we use that grading and not any claimed quotient association scheme.

The numerical ADE and exceptional-group coincidences do not establish identities of structures. No Hamilton-spectrum, Gilbreath, PH or Moonshine conjecture is proved.
