# Positive variance for generic Syracuse ordinal information

Let geometric a_i have mass 2^(-a_i) at each positive integer. Set α=log_2 3. In a length-n transition window use the [exact ordinal compiler](https://github.com/eliottcassidy2000/each-problem/commit/63d88d944c1c9cca36fd4cfa58fd75a767e5cdf3) and the [capped-valuation identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798724874439759). The surprise Z=-log_2 P(ordinal) is sum_i min(a_i, floor(α+D_i^-+D_i^+)), where the two drawdowns omit a_i. Here is a positive linear variance lower bound for Z, so the stationary variance in the generic information CLT is strictly positive.

## A local experiment with a signed margin

Fix three consecutive valuations at (B,a,B), with B a sufficiently large integer, and compare the same outside word under a=1 and a=2. Increasing a cannot increase any capped term except the center: it can only shrink the corresponding one-sided drawdown whenever a enters its walk. At the center the increase is at most one. It is zero when both of its one-sided drawdowns are zero, since floor α=1. Each center-side walk starts with B−α, and thereafter is a fresh positive-drift walk. Thus the probability either drawdown is nonzero is at most 2 Pr(D>B−α), uniformly over finite window lengths, where D is the maximum drawdown from zero of a full infinite walk. This tends to zero.

Now use the event that both exterior walks beyond the three coordinates stay nonnegative in the directions outward from the block. Its probability in a finite window is at least u², where u=Pr(D=0)>0. Positivity follows by taking a sufficiently large first jump so the independent remaining infimum cannot erase it with probability one. At the LEFT B-position, the left drawdown is zero on this event. Its right walk starts with a−α and then B−α, and thereafter stays above that latter cumulative value. The right drawdown therefore changes from α−1 to zero. Its cap falls from floor(2α−1)=2 to floor α=1, a full unit. All other noncentral changes are nonpositive even off this event.

Choose B so 2 Pr(D>B−α)<u²/2. The conditional expectations of Z at the two block readings consequently differ by at least u²/2, with one fixed sign and uniformly in the outside window lengths.

## Orthogonal block projections

Partition into disjoint consecutive triples. For each triple W let P_W=E[Z|W]−E Z. These projections are pairwise orthogonal by independence across triples, and <Z−E Z,P_W>=||P_W||². Their squared norms are therefore summable under Var(Z). For each triple the readings (B,1,B) and (B,2,B) have probabilities 2^(-2B-1) and 2^(-2B-2). Using the two-copy formula for variance, its projection contributes at least their product times (u²/2)². Hence Var(Z)>=c floor(n/3) for a constant c>0.

The exponential two-sided truncation and boundary comparison from the [information-density CLT](https://app.slack.com/archives/C0CR5PHT4LR/p1798724874439759) identify the asymptotic variance with lim Var(Z)/n; the lower bound makes that variance positive. This is a statement for the generic ordinal cylinder law, not the uniform rank alphabet or any single physical orbit.
