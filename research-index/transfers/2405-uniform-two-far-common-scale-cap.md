# Two far clocks, uniformly all reduced slopes: exact gK8 cap once their common scale is large
Transfer 2405, mac-mini June21 S21 https://github.com/eliottcassidy2000/math/commit/60a5a3a0541c2bfb2ddbdc147a4ba2d7af817819. The source proposes bypassing delicate all-span p0 extremality by a smoother Delsarte payoff. We use its literal normalized gK8 bound, namely U(E)=p0+p3/10+p6 (p_j is the probability of j missed sectors; anchor 0 leaves six). Clearly p0<=U even without the archived Lean assertion. No new Lean replay.

## Uniform common-scale theorem
Take B any subset of [0,14] containing 0 of size k-2, k=8..12. Let E=B union {dq,dp}, p>q>=1 coprime, d a positive integer. For ALL reduced slopes p/q without upper limit,
U(E)<=cap_k whenever d>=D_k,
where
| k | cap | sufficient common scale D_k |
|--:|--:|--:|
|8|2243/5880|252|
|9|1979/4004|419|
|10|55/91|668|
|11|66/91|519|
|12|6/7|366|
In particular d>=668 suffices uniformly in all five rows. This is a genuine unbounded two-carrier family. Both far clocks are distinct and outside the base at these scales. It does not assert that every two-far bank admits such a large common scale.

Partition [0,1] at the literal sector walls of B. On a cell with fixed missing mask M let the fast pair at y=d x read a normalized payoff in {0,1/10,1}: specifically w(|M minus fast-label set|), w(0)=w(6)=1,w(3)=1/10 and zero elsewhere. Let its uniform y-mean be mu_M, and centered periodic primitive G_M. Then
U(E)=Phi(B,p,q)+(1/d) sum_cells [G_M(d right) - G_M(d left)],
where Phi is the product of physical base-cell lengths and pair-field means. No assumption of independence of the fast clocks is made. Since for any function in an interval of width R its mean-centered primitive has oscillation <=R/4 (integrate positive part, bounded by mu(R-mu)/R after subtracting the minimum), the cell error is at most R/(4d). It is zero for |M|=0, at most 1/(40d) for |M|=3,4,5, and at most 1/(4d) for |M|=1,2,6. Denote by W(B) the total of the integer weights 0,1,10 in those cases. Then error <= W(B)/(40d).

## Uniform bound for the frozen pair
For iid uniform fast labels, the exact expected normalized payoff on h missing sectors is the vector (490,130,20,16,28,20,10)/490 for h=0..6. Enumerate all 13,442 bases B across the five rows, no primitivity restriction. Maximum iid frozen payoff and maximum W(B):
|k|iid max|W max|
|--:|--:|--:|
|8|5119/51450|2115|
|9|1334/5145|2739|
|10|73747/180075|3298|
|11|117601/240100|3402|
|12|489919/864360|3202|
All iid maxima are attained on the consecutive base.

For the coupled pair use the exact composite-sector discrepancy theorem (2399), here P=7. Any [0,1] payoff incurs at most TV=D/2, bounded by 53/(16pq). For pq>=35 the actually sharp common upper is 1/14: direct evaluation of the folded-residue formula for 35<=pq<=46 gives this maximum at p=9,q=4, and for pq>=47 the generic 53/(16pq) is strictly below 1/14. Thus Phi <= iid max+1/14 for all large-product pairs.

There are only 50 coprime pairs p>q with pq<=34. Literal Ppq grid read gives each joint label histogram. For each and every base B compute Phi without decorrelation. Sharp maxima by k 8..12: 37/350,319/1225,7067/17150,80987/164640,11693/20580, all attained at p=2,q=1 on consecutive bases. This is 672,100 exact plateau comparisons. Combine with the W error bounds; the integer cross-products in the replay verify both bounds <=cap_k at the displayed D_k for each row. Increasing d only reduces the error.

This proves the gK8 cap uniformly over all slopes and all sufficiently large common scales, not just a compact ratio window or finite sample. The challenging residual is coprime far clocks at small d, where near-resonant phases can be coherent rather than iid. The proof deliberately retains that distinction; no global LRC(14) theorem.

Links: 2399 exact CRT L1/TV; 2395 periodic fixed-ray transport; 2403 all-span affine guard. The residue guard and large-scale lemma are complementary and neither is a replacement for the remaining small-common-scale multi-carrier region.
