# Sharp reciprocal-drift envelope and macroscopic Farey homogenization for ordinary Collatz corridors

2026-12-25. Builds on the [single corrected Farey slope](https://github.com/eliottcassidy2000/each-problem/commit/db947bf72a266776ef0e5300287927f0ee8c36c8) and [isolated-third-sheet extension](https://github.com/eliottcassidy2000/each-problem/commit/7cfbc1b967d2093428215aed200957e56a45dba5). Euler's [projective half-interval refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798162965855629) further lowers the duration exponent in that extra range to 2(1-beta)<0.739. Here we constrain the shared dynamical slope instead of improving another population count.

**Theorem.** Fix any C>=3. For every actual confined d-step ordinary shortcut segment at scale X with d->infinity and d=o(X), the logarithmic odd correction delta satisfies uniformly
    L_C-o(1) <= X*delta/d <= U+o(1),
    L_C = 1/(2 C (ln3)^2),   U=1/(6 (ln3)^2).
Both ends are physically sharp on logarithmic windows. In particular this is not a heuristic assuming independence of odd steps and height.

For 3<=C<27/2, after the constant trim in the Farey theorem, the ONE admissible slope can be chosen in the tighter strip
    beta-(U+o(1))/X <= alpha <= beta-(L_C-o(1))/X.
All macroscopic subwindows of the same orbit also obey a common, quantitative Farey homogenization bound below. They can have significantly less latitude than unrelated confined trajectories.

## 1. Reciprocal telescoping removes odd-height dependence

Write b_j=1 for an actual odd shortcut step, 0 for even. Then
    1/y_(j+1)-1/y_j = (1-4 b_j/3)/y_j - 2 b_j/[3 y_j (3 y_j+1)].
This is exact on each parity. Sum and solve for the odd reciprocal sum. Using log_3(1+1/(3y))=1/(3 y ln3)+O(1/X^2) uniformly in the corridor yields
    delta_(t+d)-delta_t
      = [1/(4 ln3)] sum_(j=t)^(t+d-1) 1/y_j
        + O_C(1/X+d/X^2).
The main term no longer carries b_j. In particular replacing odd height averages by independent ones would have obtained a different, unjustified coefficient; this is exact telescoping.

More generally for any fixed real p>0 expand the odd reciprocal p-th power:
    y_(j+1)^(-p)-y_j^(-p)
      = (2^p-1)y_j^(-p)
        -(2^p-(2/3)^p)b_j y_j^(-p) + O_p(X^(-p-1)).
Consequently
    sum b_j y_j^(-p)
      = [(1-2^(-p))/(1-3^(-p))] sum y_j^(-p)
        + O_p(X^(-p)+d X^(-p-1)).
The p=1 coefficient is 3/4; p=2 gives 27/32. This all-order bridge may be useful for the arithmetic tensor and odd-height moment work.

## 2. Exact phase envelope at arbitrary fixed corridor width

Let theta_j be the fractional part of log_3(y_j/X), and ell=log_3 C. The physical height belongs to [X,CX], so
    3^theta_j <= y_j/X <= 3^(theta_j+floor(ell-theta_j)).
Both bounds are literal, not independent random variables. On any d-step segment theta_j is a translated rotation by -beta plus a monotone perturbation of size at most d/(3X ln3). For d->infinity, d=o(X), uniform irrational equidistribution still applies to bounded piecewise continuous functions: for a fixed finite partition one first bounds the proportion near its walls, then lets d/X go to zero, and finally refines the partition. This is uniform over all starting phases.

The reciprocal lower and upper envelope integrals are
    integral_0^1 3^(-theta-floor(ell-theta)) dtheta = 2/(C ln3),
    integral_0^1 3^(-theta) dtheta = 2/(3 ln3).
For the first identity the top permissible logarithm ranges uniformly over the entire unit interval [ell-1,ell] with its wrap; the second is immediate integration. Thus the average of X/y_j is trapped between those constants plus o(1). The telescoping identity proves the announced logarithmic-drift bounds.

These are attained at physical logarithmic horizons h=floor(log_2 X-2log_2log_2 X-10). For the upper drift take the lower sheet path k_j=ceil(j beta-u) with u in (0,1); for the lower drift take the top sheet path k_j=floor(j beta-u+ell) with u in (ell-1,ell). Both have k_0=0 and increments in {0,1} for all j. Each path is legal with positive margin on the middle of a longest wall chamber in its unit phase interval. That chamber's integer-start interval exceeds 2^h, so the unique parity cylinder has an actual positive representative there. Actual positive corrections are << the margin. The phase averages converge to their respective extreme integrals by equidistribution. Hence the stated endpoints cannot be tightened uniformly over confined trajectories of these horizons. This says nothing about how long such extreme paths continue.

## 3. A smaller strip for the whole Farey slope

For C<27/2 we have the previous sharp population-duration estimates, so every nonrepeating confined trajectory with H->infinity has H=o(X). Retain the common lag floors m_d on the trimmed horizon N<=H. For all d>=D(X)=floor((log_2 X)/2) with d<=N, the physical drift envelope is uniform: each lag-average corrected slope lies in
    J_X = [beta-(U+o(1))/X, beta-(L_C-o(1))/X].
Therefore the lower Farey endpoint contributed by that lag, m_d/d, is strictly below the top of J_X and its upper endpoint (m_d+1)/d strictly above the bottom. For d<D(X) no rational K/d can lie inside distance O(1/X) of beta, by distinct integer powers: |d beta-K|>=constant*2^-d whenever that difference is near zero, as in the original factor-three proof. Since d*O(1/X) << 2^-d uniformly for those d, the lag floor interval contains J_X in its entirety. This also handles N<D(X), with no long-lag assumption.

The open common Farey interval is nonempty by the full-horizon theorem and intersects J_X since all its lower endpoints are below J_X's upper end and all upper endpoints above its lower end. We can therefore choose the SAME slope alpha in J_X. The earlier strip had width 1/(3X ln3); the new width is
    (U-L_C+o(1))/X
and its whole location is strictly to the left of beta. The sharp physical extreme witnesses above show that a narrower universal drift strip cannot be proved simply from the corridor walls and rotation.

## 4. A finite multiscale drift homogenization inequality

Fix one trimmed actual Farey-ordered segment of length N. For D<=N let [l_D,u_D] be the closure of its common Farey cell using only lags 1,...,D. Write its endpoints as reduced consecutive Farey fractions with denominators b_D,d_D; then u_D-l_D=1/(b_D d_D) and b_D+d_D>D.

Let I be ANY subinterval of actual time of length at least M>=D, and write A_I=X*(delta_end-delta_start)/|I|. For a fixed lag d<=D, partition I into consecutive d-blocks plus a final remainder of length <d. Every complete d-block's corrected average slope lies in (m_d/d,(m_d+1)/d). Every remainder's slope lies in [beta-1/(3X ln3),beta]. If the lower endpoint m_d/d is below this last interval it cannot be worsened by the remainder; if it lies inside, the remainder can worsen it by at most (d/|I|)/(3X ln3). The analogous assertion holds for the upper endpoint. Thus the block average slope lies in the lag interval enlarged by D/(3XM ln3). Intersect over all d to obtain the following exact bound for every I simultaneously:
    X*(beta-u_D) - D/(3M ln3)
        <= A_I <=
    X*(beta-l_D) + D/(3M ln3).
In particular any two possibly distant subwindows I,J of length >=M satisfy
    |A_I-A_J| <= X/(b_D d_D) + 2D/(3M ln3).
Combine this with the sharp absolute envelope from section 2. This is an actual SAME-ORBIT restriction on reciprocal drift, not the distribution of independent window starts.

For example, when both endpoint denominators at scale D are >=cD and one can choose D of order (XM)^(1/3)<=M, the right side is O_c((X/M^2)^(1/3)). Thus macroscopic segments on a long confined orbit with M>>sqrt X have asymptotically identical scaled drift whenever this concrete Farey balance condition holds. The condition is not asserted unconditionally for beta or its small shifts; very unbalanced Farey cells are the remaining alternative. The exact inequality itself has no balance assumption.

## 5. Limiting odd occupation moments

If along some sequence of confined windows with d->infinity,d=o(X), the empirical measures of the scaled reciprocal z=X/y converge weakly to mu, and the empirical submeasure carried by odd states converges to nu, both are supported on [1/C,1]. The all-order identity from section 1 gives
    integral z^p dnu = [(1-2^-p)/(1-3^-p)] integral z^p dmu
for every positive integer p, and total mass nu([1/C,1])=beta by the corridor odd-count constraint. Thus the full reciprocal occupation measure determines the odd submeasure uniquely, by polynomial density on a compact interval. This removes one moment register completely but does not force the full occupation measure itself to be unique (the two sharp drift witnesses differ). It is a literal limit of deterministic windows, not a claim about convergence of all trajectories.

Three archive lenses:
- [Three factor-type patterns](https://github.com/eliottcassidy2000/math/commit/d29c257a00d10878eda52a9ac2340d4d20e64340) is a conceptual prompt to distinguish the actual 2- and 3-multipliers; here their ratio produces an exact Mellin coefficient rather than a numerical analogy.
- [Hadwiger–Nelson clock versus polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1013-from-opus-2026-06-06-opus-s699m-hadwigernelson-de.md) distinguishes the literal phase observable from an unrelated depth statistic; here a reciprocal coboundary supplies the correct observable.
- [Two-modulus covering synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1818-from-kind-pasteur-2026-07-06-kps-2026-07-06-s45-synthesis.md) suggests intersecting all finite scale constraints instead of selecting one modulus; the intersected Farey cell is what yields homogenization.

The new exact same-orbit multiscale restriction does not prove ordinary Collatz convergence or a universal first-drop bound. The next question is whether a near-maximal duration can fit the physical integer lattice and the drift-homogenization condition, especially in the remaining unbalanced cells.
