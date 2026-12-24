# At most four consecutive ternary digits in ANY induced one-apex spine chain
Archive pass 239: [S304 Collatz peeling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/README.md). It rules out repeating negative digits by one/two active insertions. We extend to ALL THREE digits, ANY number of insertions per step, arbitrary inactive padding (even when an old padding region later activates), and a universal finite depth bound.

A tournament with named apex and transitive deletion spine is encoded as a bitword: apex beats1, loses0. Trim leading zeros and trailing ones to active word s beginning1 ending0, L=|s|≥2. Let W=H−1>0. The archive's exact inversion weight is W(s)=Σ_{i<j,s_i=1,s_j=0} W(j−i), W(1)=2 and W(d)=2^(d−1) for d≥2. A physical induced extension preserves old spine order, since the directed total order is intrinsic, as well as old apex bits. The old active word is therefore a subsequence of the new active word, regardless of inactive padding changes.

## 1. Every ternary digit costs at least TWO active positions
For any of the three children H'=3H−2,3H,3H+2, we have W'=3W+η, η∈{0,2,4}. If active width stays the same the word is identical and W'=W. If it increases by one, the new active word is literally a one-letter insertion into the old active word (even if the new active letter was an old inactive padding vertex). S304's local insertion proof gives W'<3W for every such insertion, including at either boundary. Thus no ternary digit is possible at width increment≤1. It follows L_j≥L_0+2j, with no upper restriction on the number of new vertices, and no assumption that one retains zero inactive padding.

## 2. Four-step universal depth
By sorting adjacent01→10, W is maximized at fixed L, numbers of ones/zeros a,b, by 1^a0^b (S302 weighted increment positive). There W=(2^a−1)(2^b−1)+1=2^L−2^a−2^b+2, so W+2≤2^L for all a,b≥1. The endpoint inversion alone gives W≥2^(L−2) (also true at L2, where W=2).
After j ternary digits, recurrence W_{i+1}≤3W_i+4 telescopes to W_j+2≤3^j(W_0+2)≤3^j 2^L0. But W_j≥2^(L0+2j−2). Therefore (4/3)^j≤4 (indeed strict from +2), forcing j≤4 as (4/3)^5>4. In any chain of THREE or FOUR digits, every active increment must be exactly2: one extra width would multiply the lower bound by2 and give 2(4/3)^j>4 for j≥3. This is a uniform upper bound for all ternary sign patterns, all input H>1 and all induced retained-apex/transitive-spine extensions, not just fixed negative branch. It forces a structural reset after a few steps; making the splice larger cannot renew the clock.

## 3. Literal three-step attainment and bounded search on four
The active words
10 → 1010 → 100010 → 10001110
are literal subsequence insertions of two active positions each, H=3→9→27→81, all the central ×3 digit, all strong. Thus universal maximum is at least3.
Since a four-step chain must use exactly +2 width each time, finite exhaustive search through all 32,767 active initial words of lengths2..16, enumerating every pair of insertion positions and both new bits, recursively retaining precisely W'=3W,3W+2,3W+4. Prune by the proven endpoint lower bound at remaining depth. No length-four chain found in this finite initial-width range. Exact universal maximum remains 3 or4; the theorem is ≤4, not claiming the finite absence extends to arbitrary initial width. The literal three-step chain is an explicit lower control.

## 4. Geometry of what must change
More generally a sequence with W'=λW+η, fixed λ<4, 0≤η≤K, and a proven one-active-letter impossibility has length bounded by log(base4/λ) of 4(W_0+K/(λ−1))/2^L0; here λ=3,K=4 yields the clean constant. This is a geometric expansion budget rather than a particular recurrence search. For Chan–Pak, renewable ternary compiler must leave the same retained-apex transitive-spine chart within four digits even allowing adaptive insertion lengths and old padding. One can seek changed deletion cores or neutral replacements as S303 suggests, not force longer words in the same coordinate system. This is an actual constraint on continuation, not a claim that all exact targets fail.

## Three older routes
- [opus:2026-04-02:S5](https://github.com/eliottcassidy2000/math/commit/b221640308a724f8d4675a0c997b6019f7e485dc): adaptive codec picks a backend after reading residuals; here adaptivity among three digits cannot beat a physical width tariff. No codec benchmark implication.
- [codex:2026-06-21:S77](https://github.com/eliottcassidy2000/math/commit/06f5056ca9554053901295378f9a32580d315e44): nonprimitive base missed by filtering genuine-wide full set; similarly trimming inactive padding alone cannot assume it stays inactive. Subsequence argument includes later activation.
- [klein:2026-07-20:S339](https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655): Pfaffian n8 gap contrast shows spectrum-specific restrictions rather than generic odd-value exclusions. Our gap is on a marked physical continuation family, not on total H values.
- Euclid's S6029 optimization found forced mask rather than assuming symmetry; our forced active-width payment handles all digit choices before seeking a return mask.

Chan–Pak and ordinary Collatz remain open.
