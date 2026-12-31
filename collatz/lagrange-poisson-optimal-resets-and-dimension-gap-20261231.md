# What a 7/4 debt reset buys: the local exponent gap and a Poisson cut law

31 Dec 2026. This connects the [sharp local mass exponent](https://github.com/eliottcassidy2000/each-problem/commit/4a39e009972886770cbae9fc3f1941c9b226a939) to an **unconditional** first-window statistic of actual positive integers. It is a lattice debt statistic, not the real maximum-height ratio of the [earlier rise calculation](https://github.com/eliottcassidy2000/each-problem/commit/f205d0ec57657f4f7f3341714ce955d0d3d8a5c6). The first-window proof does not use Plasma's weighted block estimate. That input is used only in interpreting the inverse-tree spectral root as the sharp mass exponent.

Give an odd departure of the shortcut map T weight +3 and an even departure −4. An integer cap B≥3 is respected by a piece if **every contiguous subword** has sum ≤B. Just bounding prefixes from one start is weaker. Let K_B be the *minimum number of cuts*, chosen even with hindsight, partitioning a nonempty word into such pieces. No letter may be dropped.

Write r>1 for the nontrivial positive solution of

    r^7 − 2r^4 + 1 = 0,   r = 1.08628639329… .

There is an explicit constant A=0.03088177534… such that:

1. For uniform integers X ≤ x < 2X, take **all** N=floor(log₂ X) initial shortcut parities. If N r^(−B) → t in (0,∞), then K_B converges in distribution to Poisson(A t). In particular, allowing k adaptive cuts gives limiting coverage exp(−At) Σ_{j=0}^k (At)^j/j!. One gets probability one of no cuts in the limit if N r^(−B) → 0, while the probability of any fixed cut budget tends to zero if N r^(−B) → ∞.
2. The height mass threshold s_B of the inverse collar satisfies

       1 − s_B ~ A r^(−B) / (ln 2 − (ln 3)/2) = 0.21469377691… r^(−B).

Thus the same coefficient controls two different limits. The finite positive-integer test crosses over at B≈log_r log₂ X with an unavoidable lattice phase. Any method requiring at most a fixed number of these capped pieces all the way to 1 needs B−log_r log₂ X → +∞ to cover density one. This is a necessary condition on a proof strategy, not evidence for divergence. Integer X is understood throughout.

## First excursion and the constant

For iid fair letters let S be the unreflected walk starting at 0. Put τ=min{n≥1:S_n≤0}, m=Eτ, and L_B=P(max_{i≤τ}S_i>B). The return time has an exponential tail by negative drift and a Chernoff bound. Tilt the step probabilities to p₊=r³/2 and p₋=r^(−4)/2. Their sum is one and drift d=3p₊−4p₋ is positive by strict convexity. Put v=P_*(τ=∞)=1−E r^(S_τ) by summing stopped path weights. Let H be the first strictly positive ladder height under the tilt. Then

    r^B L_B → v (1−E_* r^(−H)) / ((r−1) E_* H).              (1)

Indeed at the first strict crossing of B the likelihood ratio back to the original walk is r^(−B−i), i=1,2,3 the overshoot. Under the tilt the successive strict ascending ladder heights have iid increments H∈{1,2,3} of span one (paths +3, −4+3+3, −4+3−4+3+3). The overshoot over B tends to mass P_*(H≥i)/E_* H: as B increases by one the overshoot decrements or, at 1, refreshes from H. This is a finite ergodic chain. Restricting to crossing before τ multiplies this limit by v: impose τ>M first and restart the unrestricted crossing from S_M for B>3M. The discrepancy is at most P_*(M<τ<∞), vanishing as M increases. Summing the weighted overshoots proves (1).

Two reversal identities simplify the coefficient. First, 1−E_*r^(−H) is the original probability of never going strictly positive, by reversing the likelihood change at the first positive site. It equals 1/m: the probability that time n is a weak record minimum equals the probability of no strictly positive partial sum up to n, by reversing the steps. The limiting mean record frequency is 1/m by the law of large numbers on the returns with interarrival law τ. Second, under the tilt the probability that n is a strict record maximum tends to v by the same reversal. The mean record frequency is d/E_*H since the maximum divided by n tends to d and the ladder increments have mean E_*H. These frequency comparisons use Cesàro averages of bounded indicators and need no nonlattice assumption. Thus

    L_B ~ m A r^(−B),     A = (v/m)² / ((r−1)d).             (2)

For an algebraic formula let Z be the three roots inside the open unit disk of z^7−2z^4+1. On |z|=u for 1<u<r, 2u^4>u^7+1, so exactly four roots lie within, including 1, the only unit-circle root. These four are simple by the derivative. The quartic f(w)=1−E w^(−S_τ) has zeros 1 and 1/z for z∈Z: stop z^S at τ, bounded before stopping and with S_τ≥−4. Wald gives f'(1)=−m/2 and f(1/r)=v. Consequently

    v/m = (1−1/r)/2 · ∏_{z∈Z} (1−z/r)/(1−z).

The decimal values are illustrations of this formula.

## Adaptive cuts

Scan b←max(0,b+step) from b=0. If the update would exceed B, cut **before** that letter and set b=3, retaining the odd letter as the start of the next piece. This is optimal: the first piece of any admissible partition is no longer than the greedy one. Truncating an admissible piece still gives an admissible piece. Removing the greedy prefix from an optimal partition therefore leaves a suffix with at least one fewer piece, and induction applies.

On a fresh tape the time W_B to overflow from 0 satisfies W_B/r^B ⇒ Exp(rate A). For example, for z>0, writing σ for the first time S>B, the exact transform at h=z r^(−B) is

    E exp(−h W_B) = E[exp(−h σ); σ<τ] / (1−E[exp(−h τ); τ<σ]).

The numerator equals L_B+o(h) since σ<τ on success and E[τ;σ<τ]→0. The denominator is L_B+hm+o(h). The same limit holds starting at 3: before returning to zero the probability of overflow tends to zero and the time to the first nonpositive level on the unreflected walk is almost surely finite. Each greedy overflow leaves the deterministic state 3 with independent future letters. Thus the scaled successive inter-cut times converge jointly for each fixed number of cuts to independent exponentials. This proves the Poisson count law on the fair tape. The extreme regimes follow by monotonicity in the observation time for increasing B, or by repeated independent all-odd blocks when B stays bounded.

Transfer to actual integers is exact up to o(1). Each length-n shortcut word is a unique residue modulo 2^n: toggling bit n of a start changes the iterate after n steps by the odd number 3^{J_n} while preserving all earlier parities. The first N−floor(√N) steps have total variation error O(2^(−floor(√N))) from fair bits. At full N the likelihood ratio to the fair tape is ≤2. For any given final letter, a cut triggered there implies some suffix ending there has sum >B. Reverse that prefix and use the nonnegative martingale r^S to bound this by r^(−B) on the fair tape. The omitted suffix thus changes the count with probability O(√N r^(−B)) in the critical and sparse regimes. In the dense regime the shorter prefix alone suffices. Since T^j(x)≥x/2^j, a trajectory cannot reach 1 before N, giving the stated necessary condition.

## Why the same constant occurs in the dimension gap

In the matrix of the preceding note at s=1−ε each step is its fair probability multiplied by exp(ε times the nominal log height increment). Up to τ write G=τ ln2−J_τ ln3. This is positive since J_τ≤4τ/7 and E G=m(ln2−(ln3)/2). The first-return weight of state zero in the surviving walk is

    F_B(ε)=E[exp(εG); max_{i≤τ} S_i ≤ B].

The critical ε solves F_B(ε)=1. Indeed every loop at zero is a unique concatenation of these first returns. For B≥6 the matrix is irreducible: every state drains to zero, 0→3→6→2→5→1→4 covers the first seven states, and higher states follow by +3. At spectral radius one the positive Perron vector transforms the matrix into a stochastic chain, preserving the weight of loops, so its first-return mass is one. Strict increase gives uniqueness. For each sufficiently small positive ε the full exponential moment exceeds 1, and F_B(ε) increases to it. Thus ε_B→0. Taylor expansion is uniform near zero by the exponential tail of τ, giving

    L_B = ε_B(E G + o(1)).

Now (2) yields the dimension gap. The calculation involves only this finite matrix, not an interchange of block-theorem errors as B grows.

**Checks.** Greedy versus interval dynamic programming: all 49,140 tests on nonempty words of length ≤12 at B=3,5,6,7,11,13. At B=36 the leading asymptotic predicts gap 0.01091 versus certified 0.01237, so do not use the asymptotic as an exact finite cap. Direct numerical matrix evaluation gives ratios of gap to leading term about 1.0255, 1.00148 and 1.000075 at B=60,100,140 respectively.
