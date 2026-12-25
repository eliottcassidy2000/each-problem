# Ordinary mixed Collatz joins at the dilute square-root scale have the same finite source compiler

2026-12-25. Combines the [all-order separated root compiler](https://github.com/eliottcassidy2000/each-problem/commit/449039e8d00e7daf7a40b0cc0f5d58fc5b596728), its [limiting coverage obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3d7b5cc755c95a6c04010bb9000d9ab6462fe268), and the [signed terminal bridge guard](https://github.com/eliottcassidy2000/each-problem/commit/03ba303c7b695c46ba2fbe04ed37cafced00660b). This extends the mixed result to almost every word with e~a sqrt(h), a<sqrt(ln3), including words with repeated even exponents. No fixed separation between every pair of target exponents is required.

Fix a positive integer D, let R=floor(D log_2(3/2)), C_m=floor(log_3(2^m-1)), and K=C_(R+3). For fixed D, in the indicated asymptotic regime the source classes of the union of strict mixed rivals with 1<=d<=D extra odds are exactly the previously computed B_D, on 1-o(1) of the target parity words. In particular the finite-bank obstruction persists throughout this much larger generic stratum.

## 1. Guard using isolated short pairs

Let k=h-e, target exponents c_1<=...<=c_e. Set G=(R+5)K. A sufficient guard, for e>=4, is:

1. k-c_e>G+1 (constant for fixed D).
2. For every block of m consecutive target exponents, 3<=m<=e, its gaps g_i satisfy
       sum_i max(0,floor((g_i-1)/C_(m+R+1))) > m+R+1.
3. Call a target gap short if it is <=G. Distinct short-gap indices differ by at least four, and none of the last three gaps are short.

There is no prohibition on repeated exponents in an isolated pair. The last condition says that any two possible short-pair blocks have at least two singleton targets between them; it also keeps a pair away from the root-end boundary.

## 2. Signed cumulative register, truncation, and terminal segment

A mixed rival has j=k+d, f evens, d positive <=D, strict inverse slope iff f-e<d log_2(3/2), so f<=e+R. Necessarily the shifted sums agree modulo 3^k. Discard rival terms with exponent >=k, retaining f'<=f. All targets c_i<k by guard 1. Partition the combined sequence at exact rational zero returns, retaining cumulative prior excess q of rivals over targets.

Consider a segment that begins q>=-1 and ends with q+r-m<=R, where m is its target count and r its rival count. Then r<=m+R+1. As in the signed-terminal proof, after factoring out the common starting target index and shifting by min(q,0), the indices lie in [0,m+R]. Thus every nonzero interior prefix's valuation is at most its largest exponent+C_(m+R+1). Since the next exponent is <k, a larger intervening gap would violate compatibility. Therefore each target gap of size g needs at least max(0,floor((g-1)/C_(m+R+1))) rival terms strictly between its endpoints. Their interiors are disjoint. Guard 2 rules out m>=3 for this segment. It contains at most two targets.

If a complete segment ends negative, then q+r<m and the one-/two-target argument of the signed-terminal proof applies: a singleton cannot end negative; two targets can end negative only when their gap is zero, q=0,r=1, ending exactly -1. By induction the cumulative q never drops below -1 along complete segments. An exact segment without targets is impossible by positivity.

Suppose an incomplete final segment contains a target and ends q+r-m<=R (as the total retained excess f'-e does). Then m<=2 and r<=R+3, so it has <=R+5 terms. Its combined exponent span is <=(R+4)K, hence a nonzero valuation is <=c_e+(R+5)K<k. This contradicts compatibility. Thus every target-containing segment is complete; any incomplete terminal segment is rival-only.

Furthermore q cannot ever exceed R on those complete segments. Otherwise choose the first subsequent return to <=R (there must be one because f'-e<=R; a rival-only tail cannot decrease q). Its initial q>R, so r<m, m<=2. A singleton with no rival cannot vanish; a pair shortage is possible only for r=1, q=0 and equal target exponents (the two valuations force this, or see the pair calculation below). Contradiction. Therefore all exact target segments have q in [-1,R] on both ends and contain at most two targets.

For any two-target complete segment, the gap is <=(R+4)K<=G by the span bound just proved. Thus every such pair belongs to the actual isolated short-pair list of guard 3. It has at least two singleton segments before any later pair, and at least two singleton targets before the final boundary.

## 3. Local transitions forbid interior modifications

The following exact facts need no spacing assumption inside a singleton or a pair.

- If an exact segment ends at q+r-m=0, its last indices agree, so the greatest 2-denominator valuation forces its last terms to agree. Peel them repeatedly. Nonzero prior q leaves unmatched positive terms on one side, impossible. Thus q=0, r=m, and all terms match literally.
- A singleton with prior q>=0 can only have (q,r)=(0,1) (unchanged) or (0,2) (double split). Indeed the unique greatest denominator gives b_r=c-q-r+1. The real ratio of all rival terms to the singleton is <=(2^r-1)/3^(q+r-1), which reaches one only for these cases with every exponent equal to b_r. In particular q>0 cannot enter an exact singleton.
- A singleton entered at q=-1 must end strictly positive: a negative ending is impossible by the previous valuation ratio for the last term alone; zero ending is impossible by backward peeling.
- A pair entered at q>0 cannot end <=0, by the zero-ending argument and the characterization of negative ending from the signed-terminal proof. More generally a pair with just one rival has exact equality only for q=0 and target equal exponents, since for positive gap distinct targets have unique min 3-valuation forcing b=c; the greatest 2-denominator then forces a coefficient smaller than the first target alone. For equal target exponents the sum is one term at exponent c+1 and index i, forcing q=0.

Start q=0. If all segments ending at zero are peeled, every one literally matches. Consider the first segment that does not end at zero.

* A singleton can only split, giving q=1. If any target follows, the next segment cannot be a singleton. It must be a pair, which preserves strictly positive q, and is followed by a singleton by guard 3. Impossible. Hence a singleton split can occur ONLY at the final target.
* A pair may leave either positive or negative q. If positive, the next singleton is impossible. If negative, it must leave q=-1, so the next singleton ends positive and the following singleton is impossible. Both following singletons exist by guard 3. Therefore no pair changes at all.

We conclude that all target terms match literally, except possibly the *last* target term which can split into two equal exponents c_e-1 (requiring c_e>=1). This is exactly the full separated-compiler rigidity of the earlier note, even though we allowed rare close pairs and repeated target exponents.

## 4. Identification with B_D

Let epsilon=0 or 1 indicate the final split and s=f-e. All last extra rival terms (including those discarded at exponent >=k) are above the last target cluster. They are a positive signed sum retaining their original indices e+epsilon+l. Since target contributions match exactly as rationals, all other extra terms are precisely the integer-carry root bank

    p=s-epsilon, z_l=b_l-k,
    -p ceil(log_3(p2^p)) <= z_1<=...<=z_p <=d,
    A=sum 3^z_l / 2^(z_l+epsilon+l) in Z_3,
    n+1=A mod3^d,
    m_root+1=(2^(d+s)/3^d)*(n+1-A).

The negative-exponent bound and sufficiency are those of the [all-order compiler](https://github.com/eliottcassidy2000/each-problem/commit/449039e8d00e7daf7a40b0cc0f5d58fc5b596728). Guard 1 leaves enough room for every such compiler tuple above the target terms, since p<=R and p ceil(log_3(p2^p))<=R K. The final split is available because guard 3 for e>=4 implies c_e>0. Conversely each compiler tuple produces a legal word by the earlier exact intercept equality and parity-cylinder argument. For n+1>2(3/2)^D the rival is positive and smaller. Thus membership in B_D is both necessary and sufficient for the bounded strict mixed bank on every word satisfying these three guards and sufficiently large positive n on its cylinder.

This is an exact equality of source residue classes, not merely an upper bound from counting possible local paths.

## 5. Probability of the guard and limiting statement

Let e~a sqrt(h), a<sqrt(ln3), or e=o(sqrt(h)) with e->infinity. For fixed D and R:

- Initial odd run guard fails O_R(e/h).
- Two short-gap indices within distance three fail with probability O_R(e³/h²), by the two prescribed part bound for weak odd-run compositions. The last three gap test fails O_R(e/h).
- For guard 2, use the conditional-geometric argument of the signed-terminal theorem. The scale C_(m+R+1) differs from beta*m by a bounded amount depending on R, so uniformly m<=e a fixed geometric tail rho>1/2 dominates the bridge charge for large h. At m>=A log h, the lower-tail Chernoff bound with threshold m+R+1 still has exponent -c m (extra fixed R contributes only a constant factor). The exact composition conditioning costs at most (h+1)^2. For m< A log h, failure forces span <=(2m+R)C_(m+R+1)=O_R(m²); the elementary weak-composition count starts with m-1=2 and sums to o(1) at e=O(sqrt h).

Hence the guard holds on 1-o(1) of words. Intersect it with the pure-frontier guard (which also has density one at this scale) if desired.

For each h, choose a uniform word at that even count and a Haar-uniform ternary source phase independently, equivalent to natural-density sampling of positive roots in the corresponding power-of-two cylinders and CRT with 3^D. Ignore the finitely many small roots excluded above. The probability of a strict mixed rival with d<=D tends exactly to Haar(B_D), with D fixed and h->infinity. Taking D->infinity AFTER this limit gives

    0.50910955... <= lim_D lim_h P(bounded mixed rival) < 0.5352,

using the [proved infinite-bank bounds](https://github.com/eliottcassidy2000/each-problem/commit/3d7b5cc755c95a6c04010bb9000d9ab6462fe268). Thus the earlier separated-bank obstruction is not peculiar to a tiny extremely spaced family: it survives on almost the whole fixed-count dilute square-root stratum. This does not permit interchanging the limits, letting d grow with h without fresh quantitative control, or treating bounded mixed-root failure as nonconvergence of an integer.

## 6. Archive bridges

- [Hypergeometric fibers and score syndromes](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d) keeps the syndrome separate from the carrier; here the integer index excess propagates through rare pair errors.
- [Far-element peel chain](https://github.com/eliottcassidy2000/math/commit/7eb3c5794c782e7b13b8bec460401ed29b8dec5b) emphasizes a literal surviving prefix, comparable to isolating the single real terminal split from the full word.
- [Disjoint-block burden bound](https://github.com/eliottcassidy2000/math/commit/5a347221e32dd397ffcb91439f68a299db9ed1b8) provides an analogous physical separation argument: charge disjoint actual intervals, not a nominal number of modes.

Next: quantitative simultaneous D(h), and short-pair clusters that are not isolated. Ordinary Collatz remains open.