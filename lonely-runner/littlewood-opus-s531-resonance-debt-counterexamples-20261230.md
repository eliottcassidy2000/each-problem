# Transfer 1770 (Opus S531): resonance-debt conjecture refuted, exact dyadic survivor entropy

Source [S531 / HYP-2009](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463) conjectures that the initial segment uniquely maximizes absolute resonance debt/credit at 1. Let C_n=(1−2/n)^(n−1) and let M≥0 be actual safe measure, so its proposed DEBT=M−C_n. The signed lower bound DEBT≥−C_n is simply nonnegativity of a measure (not LRC). Its uniqueness and its absolute-valued upper bound both fail, in different ways.

## Exact zero-mass non-AP examples
At n=5, primitive speeds (1,3,4,7) have zero safe measure and closed safe times exactly {1/5,2/5,3/5,4/5}. At n=6, speeds (1,3,4,5,9) have zero mass and closed safe times exactly {1/6,5/6}. These are not initial segments. Exact rational breakpoint integration verifies both: use denominator n∏v, respectively 420 and 3240; include all (kn+1)/(nv),(kn+n−1)/(nv), test midpoints with integer inequalities and test boundaries separately. No cell survives in either example; the listed wall phases are the complete closed survivors. Thus an AP-only zero-mass conjecture is false beyond the three-moving-speed case (where our [reviewed sharp gap proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/8afe12877e691073b486aed4406bd671e097a7f4) DOES establish uniqueness). The closed-set distinction is necessary.

## Absolute debt counterexample and limiting theorem
Take n=2^k, k≥2, and the primitive speed bank 1,2,4,…,2^(n−2). The threshold is 2^(−k). Except for dyadic boundary times, a speed 2^i is safe iff the k binary digits of t beginning at position i+1 are not all equal. Consequently the complete safe event is exactly binary words of length L=n+k−2 avoiding k consecutive equal bits, under the uniform word distribution. The exact mass is A_L(k)/2^L, where A_L(k) is counted by the following finite recurrence:
    d_1(1)=2, d_1(j)=0 for 2≤j≤k−1;
    d_(ℓ+1)(1)=Σ_j d_ℓ(j),
    d_(ℓ+1)(j+1)=d_ℓ(j) for 1≤j≤k−2;
    A_ℓ=Σ_j d_ℓ(j).
The label j is the current terminal run length. Switching bit starts a run of length one, continuing adds one unless forbidden; this is exact.

At n=16, k=4, L=18, A_L=71,780, giving M=71780/262144≈0.27381897, strictly larger than 2C_16=2(7/8)^15≈0.26986763 (cross-multiply integers). Thus |DEBT|/C_16>1, an explicit counterexample to the absolute-valued conjecture. Examples n=32,64,128 give M≈0.311424,0.334668,0.348672 respectively by the same integer recurrence.

In fact M→e^(−1) as k→∞, whereas C_n→e^(−2). Proof by marked run starts: for j=2,…,n−1 let E_j be the event that the preceding bit is opposite to the k equal bits starting at j. This has probability 2^(−k)=1/n. Two starts separated by <k are incompatible. For a set of r starts with successive gaps≥k, the events have joint probability n^(−r): at gap k they share exactly the last/preceding bit, and the conditional probability of the new run given that bit is still 1/n; larger gaps involve independent new bits. The number of r subsets of the n−2 interior possible start sites with gaps≥k is binom(n−2−(k−1)(r−1),r). For each fixed r its contribution to inclusion-exclusion tends to 1/r! as k/n→0. The alternating Bonferroni partial sums bound absence of any interior start and converge, as truncation order then tends to infinity, to e^(−1). An initial run starting at the first bit has probability2/n, negligible in the limit. Absence of all starts is exactly absence of a length-k run. This proves the limit.

Consequently along this explicit doubling family
    |DEBT|/C_n → e−1 ≈ 1.71828,
strictly above 1. The reason is **positive** coherence/overlap of consecutive dyadic digit events; absolute debt cannot be identified with destructive interference. A meaningful negative-debt target must track actual sign, prove positive mass or classify the entire zero-mass set, and verify its closed witnesses. It cannot assume all non-AP rows are strictly positive.

Three archive lenses: [original HYP-2009](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463), [signed-necklace first return](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), and [nested double-occurrence windows](https://github.com/eliottcassidy2000/math/commit/d511689aeb824c70bd5cda4fe99475928a05744b). This is the exact binary counterpart of the [doubling-separated interval cascade](https://github.com/eliottcassidy2000/each-problem/commit/5a9833783895745ce1967c01202ce5c1f3c6e7af), now with a limiting count and run-start entropy. It refutes the archived stronger conjecture without refuting ordinary LRC.
