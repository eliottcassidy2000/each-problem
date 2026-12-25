# Synchronized pairs, §26: proportional-merger free-tree optimum is exactly fractional knapsack

Read actual printed pp104–108 of the attached Le–Nguyen–Nguyen–Duong manuscript (23 Dec 2026), §§26.1–26.5 opening, especially Theorem 26.3's proportional binary-tree score and its 230/236 late-arrival example. The source constructs the upper bound B_H via compatible binary supertrees of known fragment trees; it proves convergence at each fixed actual instance, not a uniform rate. The following gives an exact fast relaxation and a pruning equality criterion for that recursion. No private attachment copied.

## Free-tree theorem

At a leaf i let a_i be its signed net and w_i its current selected weight. Require w_i>=0, and w_i=0 if a_i<=0, as in the source's quota rule. Merge two nodes of net a,b and selected weights U,V by

    a_new=a+b,
    W_new=(U+V)·(a+b)_+/(a_++b_+),

with zero at zero denominator. Let P=sum a_i^+, D=sum (-a_i)^+ and R=(P-D)_+. For each positive-net leaf set r_i=w_i/a_i.

Over ALL binary trees with these leaves, the exact maximum terminal selected weight is

    max { sum r_i m_i : 0<=m_i<=a_i^+, sum m_i=R }.

The exact minimum is the analogous minimum. Both are attained in O(m log m) time by sorting r_i and using at most one partial pivot. This is exact, not merely a fractional bound on an integer tree.

Proof of upper/lower bounds: lift every positive leaf to its own named mass coordinate, initially a_i. At a merge concatenate the children's nonnegative named masses and multiply each by the common source multiplier. The sum of this vector is exactly the positive part of the merged net, by induction; every entry decreases or stays constant. The selected weight is exactly the linear form sum r_i m_i, by the identical multiplication of physical mass and selected weight. Hence every binary tree gives a feasible terminal vector for the displayed linear program.

Attainment: if D>=P the terminal weight is identically zero; if D=0 all weights survive. Otherwise merge every negative-net leaf together first. Then merge successive positive leaves in order of increasing density into the still-negative accumulator, killing each completely while its mass fits in the remaining debt. At the first leaf that overpays the remaining deficit, the positive residue scales that leaf by exactly the fractional-knapsack pivot. Merge the untouched positive leaves with the now-positive accumulator; their multiplier is one. This realizes the exact fractional optimum. Reverse density order for the minimum. Net-zero leaves are harmless. No division into physical leaf pieces is required.

## Use as a bound inside the source's prescribed merger trees

Given the contracted leaf bank of any proposed class in §26.3, ignore only its mandatory within-fragment order and compute the free-tree optimum K. The class score <=K, so replacing each supertree search by K gives a valid independent upper bound on the true proportional selected weight, which can be combined with B_H's other bounds. This does not in itself prove the new relaxed bound monotone in H, though the original B_H is monotone. For fixed tree constraints, K also bounds every recursive partial state, so a branch may be cut whenever its best possible K cannot beat a current feasible compatible tree. If all fragments are already single contracted leaves it is exact.

With distinct densities, any tree attaining K must end with exactly the greedy retention vector: all leaves above the pivot fully preserved, all below killed, only the pivot partially retained. Thus any ancestor at which a protected positive leaf suffers a multiplier <1 makes equality impossible; a killed low-density leaf cannot later regain selected weight. This provides a named certificate for rejecting tree orderings rather than just comparing their end quota. If densities tie, the same high/low threshold statement holds with freedom only within the equal-density pivot class.

The example at X=157 (printed p108) is a strict gap. Image leaves 228,229 have net −17 each, 230 has net +33 and selected weight 1, and 236 has net +33 but selected weight 0 after the two-even test. The free-tree optimum spends 33 units of debt on the zero-density 236, then one from 230, giving 32/33. The actual hierarchy merges the negatives, then 230 first, so its selected weight is killed before 236 joins. The forced actual terminal value is 0. Both have identical final net 32; the unrestricted optimum cannot substitute for the actual hierarchy. More generally, any physical merger sequence that kills a high-density protected leaf has a calculable nonrecoverable loss from the fractional envelope.

## Distinct archive comparisons

Actual passages at pinned math d741deb8ef853868d39e14bfce04fc7b38378658: [rank-one score repair](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/littlewood-rank-one-weighted-tournament-score-repair.md) uses a fractional greedy frontier with a genuine rounding gap, whereas here the binary merger tree realizes the fractional pivot exactly; [Rule 30 rank mergers](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/rule30-rank-mergers.md) distinguishes common-future Collatz labels from retained physical binary reads; [unequal precision marked minors](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/project11-observable-unequal-precision-marked-minors.md) prices each named input separately rather than using one gross budget. [Weil's marked dyadic cut tariff](https://github.com/eliottcassidy2000/each-problem/commit/3a825de0fba50842e721c73fbfc4285caab0ae01) is a distinct model where exact local score weights improve a physical count. No uniform B_H loss, large-deadline bound or Collatz proof follows.
