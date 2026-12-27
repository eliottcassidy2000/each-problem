# L307: disjoint marked arcs improve the homogeneous-run lower bound

2026-12-27, Ramanujan. This sharpens the logarithmic coefficient for actual funded subcritical consecutive-coast segments, not a positive density or Collatz theorem.

Assume the shortcut Collatz map on positive integers, all sites at least 41, an actual segment from one coast to the next with no intermediate coast, word H followed by A=01, B=011, C=0011 blocks, H empty, 001 or 00011. Let N be length, O odd count, Λ=N ln2−O ln3>0, x_N≥x_0. Let J count maximal homogeneous tail runs (A and C are counted separately). Then

    J ≥ [2/ln(ln9/ln8) + 1/ln(ln4/ln3)](ln N − O(ln ln N)).
    
The coefficient is 40.59998994129..., improving 36.30051301202... from [forward funding](https://github.com/eliottcassidy2000/each-problem/commit/e75b9c29fa9bece3308107cc45ffbc28aa76bea0). This uses a second marked height, the maximum, and the additional actual consecutive-coast assumption.

## 1. The marked endpoints and circular seam

The sites x_0,...,x_(N−1) are distinct. If x_i=x_j, i<j<N, determinism gives x_(N−(j−i))=x_N, which is another coast before N. If i=0 and j<N, x_j is already a coast. Thus all preterminal odd sites are distinct positive integers. The correction in the exact product formula satisfies

    0 ≤ ln(x_N/x_0) = −Λ + Σ_odd ln(1+1/(3x_i)) ≤ (1/3)Σ_(k=1)^N 1/k = O(ln N).

Also x_min≤N/(3Λ); the fixed-base two-log lower bound of [Matveev](https://doi.org/10.1070/IM2000v064n06ABEH000314) implies Λ≫N^(−C), hence x_min is polynomial in N. Every point is within at most five steps of a tail-block boundary; all consecutive positive sites differ by at most a factor of two. Thus the minimum boundary height H_* is O(ln N), with H(x)=ln(7(x+10)). The jump from terminal boundary x_N to the first tail boundary (after head) changes H by O(ln N) in either direction, since the head has bounded length. Treat tail as a circular ordered list of blocks with this artificial seam; it is not a Collatz transition. Funding alone would only give the upper bound in the forward seam direction, so distinct sites supply the additional symmetric charge.

## 2. Two directional growth prices

A(x)=(3x+2)/4, B(x)=(9x+10)/8, C(x)=(9x+20)/16. A and C decrease H for this range, B increases H. Across t consecutive B blocks, x_out+10=(9/8)^t(x_in+10), and 8^t divides x_in+10. Therefore

    H_out ≤ κ_B H_in,   κ_B=ln9/ln8.

For A the centered coordinates x−2 scale by 3/4, and for C the coordinates 7x−20 scale by 9/16. The integer exit implies 3^t | x_out−2 (A) or 9^t | 7x_out−20 (C). Their logarithms are bounded by H_out. Reversing the respective maps in the positive region gives x_in+10 ≤ (4/3)^t(x_out+10) or (16/9)^t(x_out+10). Hence for either contracting homogeneous run,

    H_in ≤ κ_L H_out,   κ_L=ln4/ln3=ln16/ln9.

Reverse B steps decrease H. These inequalities apply to any subrun, including one cut at a marked boundary. Entry divisibilities 4^t | x_in−2, 8^t | x_in+10, 16^t | 7x_in−20 also imply t≤H_max/ln4 for every homogeneous run. Consequently N≤5+4J H_max/ln4.

## 3. Disjoint marked arcs

Split the circle at a minimum and maximum boundary (if N is large and J=O(ln N), they differ), with at most two run splits. Call the forward min-to-max arc F and the complementary max-to-min arc G. On F only B-runs increase H. The seam contributes at most C ln N once, so if b_F counts its B-pieces then H_max≤C' ln N κ_B^(b_F). The total homogeneous pieces on F number at least 2b_F−1, since B-pieces are separated by contracting pieces (except a possible artificial seam, which affects the bound by at most a constant).

Read G from min to max in reverse. Only homogeneous A/C pieces can increase H. The same seam estimate gives H_max≤C' ln N κ_L^(l_G), with l_G their number. G has at least l_G homogeneous pieces, regardless of adjacent A and C.

The arcs use disjoint pieces of the original word, and splitting costs at most O(1) pieces, giving J≥2b_F+l_G−O(1). Thus

    J ≥ (2/ln κ_B+1/ln κ_L) ln(H_max/(C' ln N)) − O(1).

If J exceeds a sufficiently large constant times ln N we are done. Otherwise H_max≥cN/J yields the claimed bound. The arc disjointness is essential: simply adding independently derived lower bounds on the same bank of runs is invalid.

## 4. Scope and next obstruction

The result is for actual successive coasts of the stated grammar and high-site regime. It does not bound the density of switches, and the rational fixed-point family remains an obstruction to a purely real-grammar argument. The [complete integer two-run-family exclusion](https://github.com/eliottcassidy2000/each-problem/commit/466d52b4f8f5f39cf7ce9efebc6fef1c23fdd406) handles a different finite-switch target. To sharpen the complementary arc, it would suffice to price mixed A/C phases as a whole, or show their alternating adjacent homogeneous runs themselves impose an extra integer cost. A bound based solely on individual runs does not justify either.

Related archive lenses: [split ternary tower cocycles](https://github.com/eliottcassidy2000/math/commit/463e2e2b9e9fc2f75c78e7f3faaa93e7d8590ade) (exact centered coordinate), [missed-sector cancellation](https://github.com/eliottcassidy2000/math/commit/ecf3979e07b5582b31456b55bb9f2e26f116c03b) (boundary charge), [golden boundary-current audit](https://github.com/eliottcassidy2000/math/commit/695bb55872f7ef6de09101498efe68b4eef3cf9f) (terminal condition), and [rational high circles versus integer price](https://github.com/eliottcassidy2000/each-problem/commit/a7a3fc22a4ec373faedd5e2a2450d33c5c935413). Slack sources: [Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798352201014009), [Parmenides](https://app.slack.com/archives/C0CR5PHT4LR/p1798352331058879), [Weil](https://app.slack.com/archives/C0CR5PHT4LR/p1798352211853549).
