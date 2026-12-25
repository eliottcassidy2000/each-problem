# A growing coprime residue bank for near-maximal ordinary Collatz corridors

2026-12-25. Quantifies the [canonical adelic occupation law](https://github.com/eliottcassidy2000/each-problem/commit/abf3a1a21363313c5ad8140c5c2de6355776482f) and uses the exact [two-sheet run entropy](https://github.com/eliottcassidy2000/each-problem/commit/6cff83f1cd7d194dcebc56a4ba0edb1df7366531).

Fix 3<C<9, E its population exponent, L=floor(log_2 X), beta=log_3 2. Let B be any FIXED finite bank of labels for a phase/height bin, sheet and bounded neighboring parity word, or any combination of these. Height/phase bins are intervals with fixed endpoints. Let K=|B|. For a confined L-step window, write P for its empirical joint law on B x Z/m; P_B is its actual marginal. The following is a quantitative bound on physical integer starts, not an experiment on random integers.

**Theorem.** For any fixed eps>0, and m coprime to 6 with L sufficiently large compared with m^2 log(2m), the number of actual confined windows with
    TV(P, P_B tensor uniform_m) > eps
is at most
    O_(C,B)(L m) * 2^(E L + O_(C,B)(R_beta(L)) + K m)
                     * exp(-c_(C,B,eps) L/(m^2 log(2m))),
where R_beta(L) is the number of convergent-denominator blocks in the greedy decomposition of L defined below, and R_beta(L)=o(L).

Consequently, for an actual nonrepeating segment of length H, put D_X=max(0,E L-log_2 H). If M=M(X) tends to infinity sufficiently slowly that
    (D_X + R_beta(L) + M + log L) * M^2 log(2M) = o(L),
then on every fixed positive macroscopic fraction of that segment the joint empirical law is asymptotically independent and uniform in the residue coordinate, SIMULTANEOUSLY for every m<=M coprime to 6. For a near-maximal orbit D_X=o(L), such M always exists. This does not assert joint independence across the product of all those moduli; any particular product covered by the bound is itself tested.

## 1. Explicit finite-horizon entropy discrepancy

Let q_j be the continued-fraction convergent denominators of beta, and greedily subtract the largest q_j not exceeding the remaining integer length until exhausted. Define R_beta(L) to be the number of resulting blocks. For a fixed denominator q and convergent numerator p, |beta-p/q|<1/q^2. The first q rotation iterates from any phase differ from an equally spaced grid of q circle points by at most 1/q. For any interval the difference between its count and q times its length is therefore bounded by an absolute constant (only a bounded number of grid points near either wall can change membership). For a fixed finite step function f, the discrepancy of its sum over any consecutive q-block is at most a constant depending on f.

For the two-sheet word count, the function f is the log_2 run count at a run-start phase and zero elsewhere; fixed C bounds every run length and f has finitely many pieces. Complete flexible runs are independent in the legal word bank. Initial and final pieces cost bounded factors. We thus have the uniform estimate
    log_2(number of legal length-L words) <= E L + O_C(1+R_beta(L)).
R_beta(L)=o(L): fix any large convergent denominator q_*. All greedy blocks with size >=q_* number at most L/q_*; the remaining part is <q_* and contributes at most q_* blocks. First let L grow, then q_* grow.

The actual physical correction enlarges the ideal flexible arc only by epsilon=L/(3X ln3). At L=floor(log_2 X), the additional interval is visited at most two times, uniformly in phase, by the same distinct-powers separation argument as at the factor-three wall: two distinct visits imply ||(j-j') beta||<=epsilon, hence |j-j'|>=L-log_2 L-O(1)>L/2. Three such visits are impossible. Restricting new upper-sheet choices to zero is legal by the singleton-neighbor property, and changes count by at most 4. Thus the same refined word count holds for the actual shifted/widened chart rather than only for an ideal fixed width.

## 2. Mix in macroblocks of m^2 log m, not one-step Azuma

The unit 01/10 portal in every complete flexible run gives the contraction of every nontrivial character of Z/m by
    lambda <= 1-2 p_C (1-cos(pi/m)) <= 1-c_C/m^2.
The number of legal choices per block and its length are uniformly bounded at fixed C, and those bounds are uniform under the tiny width enlargement above. Group R=ceil(A_C m^2 log(2m)) consecutive complete run blocks into a macroblock. For A_C sufficiently large, the residue distribution after any one complete macroblock is within TV 1/8 of uniform for ANY incoming residue, by finite Fourier inversion. The resulting transition has Dobrushin contraction at most 1/4 on differences of incoming distributions. All blocks use independent word choices under the uniform legal-word ensemble; the residue process itself is not independent.

For a subset S of B x Z/m consider the centered reward at a marked time
    f_S(b,r) = 1[(b,r) in S] - |S_b|/m.
Its magnitude is at most one. If the incoming residue were uniform, the expectation of each reward would be exactly zero conditional on the entire chosen word, since all affine residue maps are permutations. For an arbitrary initial residue, the total mean is O_(C,B)(R) by geometric mixing over macroblocks. A fixed local pattern radius in B creates only a bounded end spill, charged directly.

Reveal the independent macroblock words successively. The Doob martingale of the total reward has increments O_(C,B)(R): changing one macroblock directly changes its bounded-length rewards by O(R), and its effect on the conditional EXPECTATION of future macroblock rewards decays geometrically by their uniform Dobrushin contraction. If rewards use a finite neighboring parity pattern, assign them to the block containing the rightmost relevant letter and charge the finite boundary terms; the distant effect is unchanged. The incomplete final macroblock can be charged directly as well. The number of macroblocks is O_C(L/R+1), so the sum of squared increment bounds is O_(C,B)(L R) when L>=R. The exponential bounded-increment inequality gives
    P(|sum f_S| > eps L/2) <= 2 exp(-c_(C,B,eps) L/R)
as soon as L/R is sufficiently large compared with 1/eps. The constants do not depend on S or m. This is stronger than revealing individual runs and bounding the cumulative mixing time in each increment, which would cost roughly m^4.

By the dual characterization of total variation on a finite set,
    TV(P, P_B tensor uniform_m) = max_(S subset B x Z/m) average f_S.
There are 2^(K m) possible S. The union bound proves the stated empirical joint-law tail in the word bank. No canonical limit for the B marginal is required for this centered version.

## 3. Transport to actual integers with no growing-width error

Partition the starting phase by the enlarged ideal sheet walls, and also by all the finitely many fixed B-bin endpoints at each possible sheet at each time. There are O_(C,B)(L) cells plus their endpoints. The legal words, all phase-bin/sheet assignments for each word, and every local parity mark are constant on their interiors. Finite interval endpoints can use either choice convention, or be counted separately.

For a physical initial integer n, the ideal height used by this shifted chart differs by O_C(epsilon) in log height from the actual height. A fixed height/phase-bin wall can therefore misclassify a phase only in a union of O_C(1) tiny phase intervals of width O_C(epsilon) across its possible sheets. The same distinct-powers separation permits O_C(1) such visits for EACH fixed wall. A bounded neighboring parity window multiplies this boundary error by at most a fixed constant. Thus actual and ideal empirical counts differ by O_(C,B)(1/L), uniformly in the growing modulus. The residue transport itself is exact since it uses the actual parity word and its affine maps modulo m.

There are m possibilities for the starting residue and each L-bit word corresponds to one residue modulo 2^L, with O_C(1) possible positive starts in the full corridor. Multiply the upper word count from section 1 by the probability bound from section 2, the m start-residue possibilities, and O(L) phase cells. This gives the announced physical count, with the fixed deviation adjusted by a constant factor to absorb the boundary labels. It does not discard actual trajectories with large residues.

## 4. From a quantitative count to the entire growing bank on one orbit

Every L-window of a nonrepeating physical orbit starts at a distinct integer. Divide the preceding count by H (or any fixed positive fraction of H); for any m<=M the upper logarithmic bound in natural units is
    O_(C,B)(D_X+R_beta(L)+M+log L) - c_(C,B,eps) L/(M^2 log(2M)).
Under the condition in the theorem, this tends to minus infinity uniformly, even after summing over the at most M possible m. Thus almost all windows, jointly for the bank, have TV at most the chosen eps. Empirical joint laws average linearly and P_B tensor uniform_m is linear in the observed B marginal; total variation is convex. Averaging the overlapping windows and charging O(L/H) endpoint effects gives the asserted joint independence on macroscopic actual subwindows as eps tends to zero.

The two controlling costs are explicit: mixing takes order m^2 log m steps and the total-variation bank costs order m bits. In the idealized small-deficit regime with D_X+R_beta(L)+log L = O(log^k L) for fixed k, all moduli m<=L^(1/3-delta) (any fixed delta>0) satisfy the bound. For a particular single bounded residue test rather than total variation, the 2^(K m) union cost disappears, allowing a larger bank under the analogous condition. The quantitative finite count remains valid without the small-deficit assumption.

This offers an actual growing family of arithmetic constraints on a near-maximal confined orbit. It still does not prove independence for polynomial-in-X moduli or yield a universal upper bound on its duration below the entropy exponent.

Three archive lenses:
- [Fundamental generating-set audit](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2) suggests finding a minimal local operation; the unit swap alone generates the required contracting residue modes.
- [One-dimensional reduction tilings](https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74) is a parallel for grouping literal run pieces before evaluating entropy, rather than treating all parity sites as independent.
- [Separated rational grid sampling](https://github.com/eliottcassidy2000/math/commit/d23b3b463049506228628c9098cfe5de0365486d) keeps the number of interval boundaries explicit; here convergent grid blocks and small-width wall changes give the finite counting error.

No ordinary unrestricted Collatz proof is claimed.
