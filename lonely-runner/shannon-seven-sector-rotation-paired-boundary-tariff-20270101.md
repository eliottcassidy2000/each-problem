# Seven-sector rotational compression and paired boundary tariff

Extends Cauchy's signed-debt correction (6285efdb82421ed759701998ac2a6769a36aa2f0) and Euclid's uniform midpoint certificate.

Let A be m distinct integer clocks, phases ax+y mod 1. Let k count ALL occupied sectors of the 7-sector partition; h counts the occupied nonzero sectors. Let K_h be the probability r independent uniform singleton sectors cover all 6-h still-missing nonzero sectors. Define
G(k)=[k K_(k-1)+(7-k)K_k]/7, 1<=k<=6, G(7)=K_6=1.
At a fixed fractional shift y mod 1/7, the seven rotations have exactly k choices for which zero is occupied. Thus F_A(x)=7 integral_[0,1/7) G(k(x,y))dy. This identity is exact, including walls of measure zero.

## Theorem: a rotation-compressed paired boundary bound
Put M=max_{1<=j<min(m,7)} (G(j+1)-G(j)), with empty maximum zero. Then
|F_A(x)-F_A(x')| <= 7 M min_c sum_{a in A}|a-c| |x-x'|.

Proof: translate y by -cx, harmless under averaging. Off simultaneous walls in x, each clock has precisely one boundary per reduced circle, at y=-ax mod 1/7, velocity -(a-c). As y traverses that circle an individual clock changes k by -1,0,+1 only. The derivative is 7 sum_a (a-c)[G(k_after)-G(k_before)]. Each bracket has absolute value at most M. Continuity and finitely many affine cells on every bounded x interval extend the bound across walls. The brackets sum zero, thus c can be chosen as a median. In the degenerate m=1 case the pressure is constant.

More explicitly set w_j=G(j+1)-G(j). For each threshold k>=j+1, pair each entry wall with the following exit wall around the reduced circle. Its contribution to F'_A is 7 w_j sum_pairs(a_entry-a_exit). This is an exact signed pair ledger; walls that merely exchange occupations cost zero. The total number of paired entry/exit walls over all j is at most floor(m/2); each individual jump occurs at most once. In particular local |F'_A| <=7 sum_j w_j sum_pairs|a_entry-a_exit|. The bound uses only the active occupation thresholds, not all seven individual crossings per clock.

The increments are explicit: for 1<=j<=6,
7w_j=j(K_j-K_(j-1))+(6-j)(K_(j+1)-K_j),
where the second term is zero at j=6. Each K increment is nonnegative and <=(6/7)^r by coupling the singleton draws. Hence 7M <=6(6/7)^r automatically, and clipping j to min(m,7)-1 can yield far more than the constant 6/7 improvement.

## Missing-sector boundary variant
Condition on the exact set S of t nonzero sectors missed by the r singleton draws. The failure set in y is the union, over S, of the translated empty-sector intervals. Sort the clock phases on the full circle. A sector of length 1/7 can be empty only inside a consecutive clock gap of length >1/7. Each such gap contributes one interval of length gap-1/7 for each s in S; there can be at most six such gaps. At a generic x each union component has two endpoints inherited from clock phase boundaries; its length derivative is a difference of two clock speeds, at most D=max A-min A. Thus the conditional absolute derivative is <=t g(x) D where g(x) is the number of gaps >1/7; t=0 or t>m gives a constant conditional success probability. Averaging yields a second local bound
|F'_A(x)| <= g(x) D E[t 1_{1<=t<=m}].
This costs only the exposed gap endpoints and missing sectors, rather than the total clock spread; the uniform version uses g<=min(6,m). This may be useful for dense clock banks and gives exactly zero wherever all gaps <=1/7. The proof applies on nonsingular intervals; continuity extends a uniform bound. No assumption of independence among clock phases.

## Five-clock source replay
For A=(0,1,2,3,4), B=(0,1,2,5,6), r=2 the K numerators over 49 are (0,0,0,0,2,13,49). G numerators over 343 for k=1..5 are (0,0,0,6,36). Hence M=30/343. Median spreads are 6 and 10, so a wall-free global Lipschitz bound on F_A-F_B is 480/49, improving 4032/49 to 5/42 of the original bound. Literal integer integration on the 420-grid gives max absolute slope for A 180/49, B 270/49, difference 390/49 (the separate sharpened B bound is 300/49). The midpoint positive-part error is now <=120/(49N), by Euclid's same integral argument; likewise the negative part. This is an analytic partial result for the archived pressure, not the unrestricted Lonely Runner conjecture.

Archive connections: [row/column modes](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md), [paired resonance versus screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352).