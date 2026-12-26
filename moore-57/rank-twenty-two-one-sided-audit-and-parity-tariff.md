# Audit of the rank-22 one-sided Moore charge; a further parity tariff

This audits the rank-22 extension of the [rank-20 induced spectral cap](./rank-twenty-rigidity-by-induced-spectral-cap.md). Let D=B−A, C be the peeled centers, H the residual principal difference, T its nonzero rows, and q=rank H. Every changed edge not incident to C lies inside T. All graph hypotheses are conditional on genuine degree-57 Moore adjacencies.

## The charge is one-sided

Fix v∈T and consider its A-neighbors x outside T and C. Since vx is outside C and x lies outside T, A_vx=B_vx.

* If x is globally changed, D_x is supported in C. Its row sum is zero (equal degrees). A nonzero D_x therefore has a negative entry at some w∈C. That entry means A_xw=1: charge x to an A-common neighbor of the pair v,w, without any reference to B.
* If x is globally unchanged, use a pivot coordinate p with D_vp≠0. The Moore identity AD+DA+D²+D=0 implies (AD)_xp=0. In the A-neighborhood of x the nonzero term D_vp must be canceled by a row D_wp of opposite sign. Such w is in T or C. If it is in C, again it uses an A-common neighbor of v,w. If in T, it is charged to the opposite-sign budget at p, at most one per w by absence of 4-cycles.

For any center w there is at most one A-common neighbor of v,w. If w is itself an A-neighbor of v, the triangle exclusion means there are none, but the edge vw is the one inside-C neighbor to charge. Thus the union of the two types of outside charges and the inside-C edges costs at most c. This justifies **57−c−U** for the residual mean-degree lower bound; there is no accidental double charge because every center supplier uses the same graph A.

## Independent Frobenius audit

On the common 1-perp, D/15 is the difference of orthogonal projectors; its operator norm is ≤1, hence the principal H has norm ≤15 and Σ row supports = tr(H²)≤225q. For a support threshold d, if the corresponding low-support span rank is z, its z independent rows mark at most dz coordinates, and outside those marked columns the distinct-row bound counts at most 2(q−z)² patterns. Also the low-support row count itself is at most 2z². These are the rank-envelope charges, used on the actual signed rows. Summing the individual support lower quantiles independently reproduces 243263 envelopes, 1150 survivors of 57−c−U versus the two upper-degree caps, and no survivor of the Frobenius budget. Peeling repeated classes even below rank five makes the final cover c+2q²≤50 at q≤4, inside the existing size-56 threshold.

## A further parity charge (does not close rank 24)

The parity of a residual row's support equals the parity of its row sum. Its global row sum was zero, and only columns in C can account for the omitted nonzero entries. Thus **at most 114c residual rows are odd**, since each center column has at most 57 plus and 57 minus entries in D. The usual c=0 even support bound is the extreme case. At c>0, let l_1,...,l_t be the ordinary integer support lower quantiles, sorted, obtained by inverting the upper bound on the number of low-support rows. If E of these lower quantiles are odd, at least max(0,E−114c) such rows must be rounded up to the next even size. This adds that amount to the Frobenius lower bound. It removes 26 of the 4091 rank-24 envelopes surviving the previous charges, leaving 4065; it does not solve rank 24.

For reproduction, use the prior shortcut-envelope loop. For d from zero up, let z be the largest integer in [0,q] with dz+2(q−z)^2≥t; cap z by r for d≤4. Set L_d=min(t,2z²), with L_0=0. The basic sum is Σ_d (t−L_d) (only even d with factor two for c=0). At c>0 the extra count is E=Σ_(d odd)(L_d−L_(d−1)); add (E−114c)_+. Stop once L_d=t and d≥4. In the rank-22 replay the base sum already exceeds 225q for all 1150 residual envelopes. At no point is actual degree-57 existence assumed.

### Archive links
- [Compact core split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12683-L12690): split globally changed and unchanged outside vertices before reconciling their witness mechanisms.
- [Signed off-diagonal Fourier correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32900-L32908): sign is structural, not decoration; here a negative supplier moves both charges into A.
- [Eclipse overlap budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58344-L58349): the scalar surplus is paid by a hard physical capacity, here the total number of center incidences available to odd rows.
