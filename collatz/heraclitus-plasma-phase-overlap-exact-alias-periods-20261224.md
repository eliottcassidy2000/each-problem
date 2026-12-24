# Exact phase common-part law and uniformly priced random-period aliases

2026-12-24. Read [Plasma decoding_first_visits.tex L1051–1360](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/decoding_first_visits.tex#L1051-L1360), including the end of closed-support separation, universal carrier, inverse-row path law, almost-sure noisy prefix decoding, common part at two targets, and beginning of Collatz polynomial zero laws. The statements below are mathematical consequences of the cited Plasma separation and row decomposition as premises, not independent verification of those substantial source theorems.

## Exact common part after wrapping

Use the source finite cut U of nonperiodic mutually disjoint first-visit branches, and its finite decomposition
    μ_i=Σ_{u∈U_i} S_{r_i(u)} μ_u,   r_i(u)>0.
Allow independent positive weights c_i(u) multiplying these summands. Let π_P(x)=[−log₂ x]_P on the circle of circumference P. For each cut site u, a measure on its real correction support K'_u has a branch label, and after scaling it has date r.

Two wrapped summands π_P* S_r μ_u and π_P* S_s μ_v are mutually singular, and each assigns zero mass to the compact support of the other, unless **u=v and log₂(r/s)∈P Z**. Indeed the pullback of the other compact phase support consists of the countable union of real dilates 2^{lP} s K'_v, l∈Z. The Plasma separation theorem gives zero mass for every such set if the two pairs (u,r) and (v,2^{lP}s) are different; countable subadditivity completes the test. If the exceptional condition holds the pushed measures agree exactly, since scaling by 2^{lP} disappears after wrapping.

Therefore the maximal common measure of the two wrapped sums is exactly
    Σ_{u∈U_1∩U_2: log₂(r_1(u)/r_2(u))∈PZ}
      min(c_1(u),c_2(u)) π_P* S_{r_1(u)} μ_u.
The mass of each term is min(c_1,c_2)d(u). There is no cancellation with different site labels, even if their compact phase images intersect on null sets. All possible spurious matching of otherwise different real correction scales occurs at the countable explicit set of periods P=|log₂(r_1/r_2)|/n, positive integers n, for shared cut labels with unequal scale. The nonwrapped common-part formula from the source is recovered at every other period. Consequently the normalized total-variation distance is preserved at every period outside this countable set (or use the usual half total variation of signed finite measures when unequal mass, including the mass difference). For the source's μ_1=μ_2 and shifted 3/4 example, the wrapped measures agree at P=log₂(4/3)/n and are mutually singular at every other P. This characterizes an exact alias, not a physical first-visit orbit.

## Uniform single-period alias probability under bounded noise

For a single target the source corollary gives compact K'_y⊂(0,∞) carrying λ_y, and (S_r λ_y)(K'_y)=0 for every r≠1. This actually implies K'_y has Lebesgue measure zero: integrate the latter mass over all r>0. Tonelli gives ∫(|K'_y|/u) dλ_y(u)=0. Thus the compact log carrier J=−log₂ K'_y is also null. The same is true of any finite union of scaled cut carriers in log coordinates.

Take any such compact null J of diameter W and a fixed true z∈J, without assuming that z is typical. Choose a real period P uniformly on [a,b], 0<a<b. Let the observed circular phase differ from [z]_P by at most η, possibly by an adversarial error depending on P. Suppose a candidate z'∈J has its phase within η of the observation but |z'−z|>2η. Necessarily an integer l≠0 has |z'−z−lP|≤2η. Then |l|≤floor((W+2η)/a)=M. For each nonzero l the set of possible P is contained in ((J_{2η}−z)/l)∩[a,b], whose length is at most |J_{2η}|/|l|. A union bound gives
    Pr_P(any false unwrapped lift) ≤ min(1, 2 H_M |J_{2η}|/(b−a)),
where H_0=0. As η→0 the bound vanishes uniformly in **every** z∈J, by nullity and compactness. For exact phases every fixed marked correction has a unique lift for almost every random period, including corrections that lie in a null set of the visitor law. A finite bank of m genuinely independent sampled periods has joint far-alias risk at most the mth power of the same bound, since any common alias must fail each individual test. This addition concerns a controlled randomized read, not independent Collatz orbits.

Alternatively choose two fixed periods P,Q with P/Q irrational. For a bounded carrier, put δ=min{|lP−mQ|: |l|≤(W+2)/P, |m|≤(W+2)/Q, (l,m)≠(0,0)} over a nonempty finite set. Then η<min(1,δ/4) precludes any false far lift from the pair of noisy phases. This is a deterministic absolute-coordinate recovery only. It cannot repair genuine equal-mark branches, or provide a uniform prefix stability for paths at an exceptional correction. The source's almost-sure compact branch separation still supplies that next step for typical paths. No explicit rate for |J_η| or certified finite stopping depth is implied.

## Archive comparisons

* [Noisy-comb same-residue bank](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/weil-noisy-comb-periodic-density-rigidity-and-defect-stability-20261223.md): exact phase alias constraints and robust extra reads are distinct from aggregate density.
* [Penultimate common-suffix seam colors](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/littlewood-collatz-fixed-pair-penultimate-seam-all-four-genuine-seed-colors.md): retaining source label and residue separates actual seed existence from a modular image.
* [Ternary entry / binary complement guards](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/collatz_complement_guard_fusion_20261007e.md): compatible multiple sparse marks can narrow an alias, but do not prove every source has a terminating orbit.

The preceding [marked odd-count decoder](https://github.com/eliottcassidy2000/each-problem/commit/f97cfdb5f5758537861616fe6737fa767a7671c0) also adds a genuine second physical read to remove an intercept ambiguity. The direct all-anchor derivative-class theorem in [08952a5](https://github.com/eliottcassidy2000/each-problem/commit/08952a528eb3883a96d60114d350e4e9e73ac95d) classifies a different kind of exact alias; none identifies arbitrary real mark scales or guarantees physical orbit descent.
