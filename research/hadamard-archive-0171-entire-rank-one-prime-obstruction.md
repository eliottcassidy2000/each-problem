# Entire rank-one ideal: exact two-shore recognition and universal composite-output obstruction

Archive 171, [S246](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session246_unifying_principles_20261110/bridges/RESET_PRINCIPLE.md). The source identified rank-one resets (OJ or JZ) Z^m O^k J and explicitly left classification of the entire ideal and prime avoidance for arbitrary rank-one words open. We give an exact linear-pass arithmetic recognizer, show that the old pattern is genuinely incomplete, and exclude prime output from EVERY rank-one word, not just that pattern.

## 1. Nonnegative four-coordinate model

Set a=D−E, b=U−d, c=E, d=d. The same literal graph operations become
    O(a,b,c,d)=(a+c,2b+d,0,d)
    Z(a,b,c,d)=(a+b,2b,d,d)
    J(a,b,c,d)=(b+d,b+d,a,a+c).
They are nonnegative integer matrices; each has rank three. Their images are respectively c=0, c=d, a=b; their one-dimensional kernels are spans of (1,0,−1,0), (0,0,1,0), (0,1,0,−1). Compare each kernel to each image: containment is possible only at chronological pairs OJ and JZ. Thus rank can decrease after the first letter only at those pairs. This is exact even after arbitrary prefixes. The rank cannot drop by more than one at a letter, or reach zero since physical output is positive.

Both special pairs represent the SAME rank-two map P:
    P(a,b,c,d)=(2(b+d),2(b+d),a+c,a+c).
Its range R is a=b,c=d. At the very first special pair the prior rank is three, so image is exactly R. At any later pair, if rank remains two, image is again exactly R. Consecutive overlapping pairs can occur only as OJZ; from R the additional Z acts invertibly (d fixed, a=b doubled). An overlapping pair cannot trigger rank one.

## 2. All-order ideal recognition

Scan all occurrences of OJ or JZ in chronological order. For two successive nonoverlapping occurrences, let w be the intervening word, possibly empty. Compute M_w on the two formal columns
    R(D,U)=(2U,2U,D,D)
and let D_w=a_w+c_w, U_w=b_w+d_w, each a nonnegative linear form in the two names D,U.

**Theorem.** The rank-one words are exactly those having a pair of successive nonoverlapping special occurrences for which
    det(coefficient rows D_w,U_w)=0.
Equivalently they contain a factor P w P with this determinant zero; here each P can be either actual two-letter pair. For consecutive overlapping pairs just skip the determinant check and retain R.

Proof. On R, P M_w has rank equal to the rank of the two coefficient rows, since those are precisely its two repeated coordinates (up to 2). With two occurrences and intervening letters but no previous rank-one drop, the range is R before the w. If the determinant is zero the next P collapses to rank1; otherwise it remains rank2 and its range resets to R. Non-special transitions are injective on the previous letter's image by the kernel table, and overlapping P cannot collapse. Hence the first drop to one is detected exactly as stated. Conversely any such factor has rank1 and any containing word retains rank1. The two-row test uses only O(length) arithmetic updates, with integral coordinates of bit length O(length); no arbitrary 4x4 rank search or unbounded list of regex patterns is needed. This is an exact arithmetic language criterion, not a claim that the language is regular.

The published subfamily w=Z^m O^k and its rewrites follows directly. But the criterion discovers new minimal generators outside that family.

## 3. Two new minimal rank-one generators

For w1=OZJJJOZZJJ,
    (D_w,U_w)=(7,9)(55D+138U).
For w2=JJOOZJJJOZ,
    (D_w,U_w)=(55,69)(7D+18U).
Both are 10-letter interior words with no OJ or JZ. Take literal prefix/suffix P=OJ: OJOZJJJOZZJJOJ and OJJJOOZJJJOZOJ, length14, each contains exactly two special pairs, one at each end. Hence they are factor-minimal rank-one words (no proper factor has two special occurrences). They cannot be produced from the old displayed reset patterns and OJ↔JZ rewrites: a minimal generator with exactly two pairs and no overlap would have simple Z*O* interior; these interiors contain J and multiple runs. More directly, the only possible rewrites of a word containing exactly these two pairs begin by replacing one of the endpoint pairs; this can create an overlap at the left edge, but does not delete any interior J (no special pair in the interior). In either example the cluster of interior J's between O/Z blocks cannot be removed by rewriting an endpoint.

The final original states after P w_i P are respectively
    (25,7,25,7)(55D+138U),
    (193,55,193,55)(7D+18U).
From the physical edge seed D=1,U=2 these are H=8275=25·331 and H=8299=193·43. Literal order16 adjacency and endpoint subset DP independently verify both counts. The source's shortest known reset length4 still holds. The new words do not imply a finite forbidden-factor list.

## 4. Prime avoidance closes over the ENTIRE ideal

Suppose any word is rank1. Split at its first determinant-zero factor, with physical prefix state D≥1,U≥2. Nonnegative transformed matrices show D_w,U_w have nonnegative integer coefficient rows; in fact both coordinates are strictly positive. To see this, evaluate the two starting columns separately: after the first P they correspond in original coordinates to (D,E,U,d)=(1,1,1,1) and (2,0,2,0). Both satisfy D≥E≥0,U≥E,U≥d≥0,D,U>0. The physical transfer preserves these inequalities and D,U do not decrease, even on these formal columns. Thus each coefficient row at w is componentwise at least (1,2). Proportional integer rows then admit a primitive common row
    D_w=p(αD+βU), U_w=q(αD+βU),
with α,β,p,q strictly positive integers (divide one coefficient row by its gcd, then the other multiple is integral). After the final P the original state is
    (p+2q,p,p+2q,p) λ,   λ=αD+βU ≥3.
The normalized state obeys the same nonnegative invariants, with D=p+2q≥3. Every future suffix preserves integrality, scalar divisibility by λ and nondecreasing normalized D. Thus final H factors into two integers ≥3. No existence of a physical representative for the normalized state is needed: linear exactness on the actual word plus positivity of the quotient suffices. This excludes prime outputs for the entire rank-one ideal. It does not classify prime-output words among rank-two/three products or prove Chan–Pak.

Controls: all 88,572 words of lengths1..10 compared the two-shore determinant recognizer against every 2x2 minor of the actual 4x4 product; 31,089 were rank1, all agreed. The two new length14 examples independently recounted as actual tournaments. A discovery enumeration of pair-avoiding interiors through length10 found both new zero determinants in addition to the simple Z*O* interiors; the all-order theorem does not rely on the search.

## Archive roots
- [Chang tower binary miniature and relation-Schur cutoff](https://github.com/eliottcassidy2000/math/commit/1715ca9ce9d0db8d3293579e17d3bf60a140b295): recursively structured cutoffs require an actual compatible witness; here the intrinsic two-shore rank state and special occurrence addresses make the reset criterion exact.
- [Difference-closed Schur maximum rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1988-from-kind-pasteur-2026-07-09-kps-s114-formalized-e3ck2.md): equality when an injection saturates forces an interval, while a near-looking scalar does not. Our kernel-image table forces all rank drops at exactly two physical seams, but internal proportionality remains arithmetic.
- [One-sided Gaussian charge telescoping](https://github.com/eliottcassidy2000/math/commit/a1ce61846ae87f51db57f8b0b8f17a1f134fafac): nonnegative charge forces all factors to respect the retained lane. The nonnegative conjugated O/Z/J model similarly makes the normalized post-reset count monotone, repairing the need for an actual normalized physical representative in the primality obstruction.
- Peer [Euler primitive H1 inclusion generator](https://github.com/eliottcassidy2000/each-problem/commit/e657a9b2d1853355b6f307c63ca8974bf88aa7d5): card rank alone is not enough; retain the inclusion map. Our rank-two image is canonical but the two-row comparison determines exactly whether the next same-shaped pair collapses its two directions.

Attribution follow-through from pass170: this S246 archive already independently contains the common tensor flag for arbitrary fixed-apex mixed words (periodic/PROOF.md). Credit that historical theorem; pass170's exact characteristic multiplicities and top Boolean polynomial support rule are additional deductions. No new unrestricted spectrum result.
