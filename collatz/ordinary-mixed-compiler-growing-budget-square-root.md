# Mixed Collatz compiler remains exact for D=o(sqrt(h)) on the dilute square-root scale

2026-12-25. Strengthens [the fixed-D generic mixed theorem](https://github.com/eliottcassidy2000/each-problem/commit/ce4fe0a5c739c75349dda695cc0787efaa8bba0d) and Euler's [simultaneous D=o(h^(1/8)) guard](https://app.slack.com/archives/C0CR5PHT4LR/p1798160088209589). The earlier polynomial loss used the global surplus budget for the width of every possible short pair. Exact complete segments have an independent real-ratio bound; the only incomplete segment is at the root end, where a different normalized carry has a linear-in-budget span. Combining these gives an exact compiler valid with high probability for ANY D(h)=o(sqrt(h)) in the regime e~a sqrt(h), 0<a<sqrt(ln3).

If D(h) also tends to infinity, this is a simultaneous growing-budget coverage theorem:

    P(a strict mixed rival with 1<=d<=D(h)) -> Haar(B_inf),
    0.50910955... <= Haar(B_inf) < 0.5352.

Probability here is uniform word in the fixed-even-count stratum, and natural-density ternary phase independent of its power-of-two word cylinder. It is not a convergence/nonconvergence theorem for individual positive integers.

## 1. Exact complete segments pay for their own target count

Write alpha=log_2(3/2), beta=log_3 2, gamma=log_(3/2) 3, R=floor(alpha D) and C_t=floor(log_3(2^t-1)). For a proposed compatible mixed rival, truncate its exponent list above k, and partition at exact rational zero returns as in the preceding note.

Consider a complete segment with m targets, r rivals, prior q>=-1 and ending q+r-m<=R. Greatest denominator valuation forces its largest rival exponent to be c_last + m-q-r. Relative to the LAST target term, the sum of all rival terms is at most

    (2^r-1)/3^(q+r-m).

The full target sum is at least one times its last term. Consequently exact equality requires

    r < gamma*(m-q) <= gamma*(m+1),
    q+r < gamma*(m+1).

The inequality for q+r follows by writing q+r < m+beta*r. Hence the maximum denominator index (after shifting common start by min(q,0)) can be bounded using only m. Set

    T_m=ceil(gamma*(m+1))+2,
    L_E(m)=(m+ceil(gamma*(m+1)))*C_(T_m).

The valuation bound of the earlier primitive argument yields exponent span <=L_E(m)=O(m²) for such a complete segment. In particular a two-target complete segment has gap <=L_E(2) (66 is a safe bound), INDEPENDENT OF R. This removes the global short-pair width R² from the nearby-pair collision calculation.

The bridge charge with C_(m+R+1) and threshold m+R+1 from the original mixed guard remains an alternative for any large segment ending <=R.

## 2. A terminal incomplete segment has span O((m+1)(m+R+2))

This is the needed different bound when the terminal segment does NOT vanish exactly. Suppose it starts q>=-1, has m>=1 targets, r rival terms, q+r<=m+R, and its nonzero sum is zero modulo 3^k. Let A be its first exponent, B its current final exponent, i its starting target index, t,u the targets and rivals already consumed. Define

    Z = 2^(B+i+q+u-1) / 3^B * (partial signed sum).

Since all actual exponents in the retained list are <k, 3-integrality at each group is necessary. The denominator of Z divides 2^(m+1): the highest target index is <=i+m-1 and the current normalizing index is >=i-2, while every already-consumed rival index is <=i+q+u-1.

The segment is primitive, so every intermediate Z is nonzero. For a positive gap g between exponent groups, compatibility implies v_3(Z)>=g. Thus Z_g=(2/3)^g Z has magnitude at least 2^(g-m-1). If the new group contains a in {0,1} (or more equal-exponent targets; see below) and b rival terms, the rival-normalized update for one target is

    Z' = 2^b Z_g + a*2^(q+u+b-1-t) - (2^b-1).

When several equal-exponent targets occur, treat them as separate a=1 insertions at the same group before adding the rivals. Equivalently the group coefficient is a sum over the consumed target indices. This costs at most the same logarithmic allowance per target, since each coefficient before the 2^b factor is <=2^(m+R).

More directly for each actual positive-gap group with a>=0 targets and b rivals, the triangle inequality and |Z_g|>=2^(g-m-1) give

    log2 |Z'| <= log2 |Z| - alpha*g + b + (m+1)
                  + a*(m+R+1).

For a=0 this follows from 1+1/|Z_g|<=2^(m+1). For a>=1 use the sum of a target coefficients +1, bounded by a*2^(m+R)+1, and 1/|Z_g|<=2^m; the displayed bound follows since the a=1 case has factor <=2^(2m+R+2), and the bound only gets looser as a increases.

The first group has |Z_1|<=2^(b_1+m+R+1) if it contains <=1 target; in general the sum of all its target coefficients is a geometric power-of-two sum <=2^(m+R+1), so the safe upper bound is 2^(b_1+m+R+2). There are at most m+r groups. Summing all later bounds, using r<=m+R+1, gives

    log2 |Z_final|
      <= 5(m+1)(m+R+2) - alpha*(B_final-A).

(The first-group extra 1 is absorbed in this generous bound.) On the other hand v_3(Z_final)>=k-B_final, so
    log2|Z_final| >= (k-B_final) log2 3 - (m+1).

Hence

    alpha*(B_final-A) + (k-B_final)log2 3
       <= 6(m+1)(m+R+2),

and in particular

    k-A <= L_T(m,R) := ceil(6(m+1)(m+R+2)/alpha).       (T)

This costs linear in R for m=1,2, not quadratic. For m>=3 the bound is on the FINAL m-target block only; it is not charged to every possible block of that size.

## 3. Linear negative-exponent window in the compiler itself

The earlier [integer negative carry recursion](https://github.com/eliottcassidy2000/each-problem/commit/3d7b5cc755c95a6c04010bb9000d9ab6462fe268) also yields a linear window. Let l negative extra exponents have internal gaps Delta, total gap S, last exponent -a. Its carry sequence has B_1=1 and

    B_(i+1)=1+2*(2/3)^Delta B_i,  Delta<=v_3(B_i).

Since (2/3)^Delta B_i>=1, this is <=3*(2/3)^Delta B_i. Thus B_l<=3^(l-1)(2/3)^S. Integrality requires B_l>=3^a. Combining,

    a ln3 + S ln(3/2) <= (l-1)ln3,
    a+S <= gamma*(l-1).

So every integral extra-term tuple of p terms automatically has least relative exponent >=-gamma*(p-1) if any exponent is negative. The older quadratic negative window was unnecessary. The same source bank B_D is enumerated; only its necessary span bound changes.

## 4. Deterministic hybrid guard

Fix a size threshold M_0 to be chosen probabilistically. Use the following guard in place of the fixed-D theorem's one global spacing parameter:

* Initial odd run >L_T(2,R)+ceil(gamma*R)+2; this ensures terminal m=1,2 is impossible and permits every compiler tuple.
* No two short target gaps of length <=G=L_E(2) have indices within distance three, and none of the last three gaps is short.
* For 3<=m<M_0, no m-target block anywhere has span <=L_E(m), and additionally the FINAL m-target block does not have span <=L_T(m,R).
* For m>=M_0, use the previous bridge-charge guard: sum over internal gaps max(0,floor((g-1)/C_(m+R+1))) > m+R+1.

Then every compatible complete segment starting q>=-1 and ending <=R contains at most two targets by section 1 or the large bridge rule. A terminal incomplete segment with targets ending <=R is impossible by section 2, the initial margin for m<=2, the final block guard for m<M_0, or the large bridge rule. Target-free terminal terms are allowed.

The remaining deterministic mixed proof is IDENTICAL to the preceding generic theorem. Complete negative endings only arise from q=0 collapsing a pair of equal exponents, leaving -1. A return from q>R to <=R would require a target shortage in a singleton/pair with positive prior surplus, impossible. A singleton entered with positive q is impossible; one entered with -1 exits positive. Thus an interior modified pair cannot have two following singleton segments, and an interior singleton split would need adjacent pairs. The now CONSTANT short-pair guard excludes either. All target terms match or the final singleton alone splits. The linear negative exponent window guarantees sufficiency for the same compiler under the new initial-run margin. So exact B_D membership holds with the same positivity bound for large positive n.

## 5. Probability at D=o(sqrt(h))

Assume e~a sqrt(h), 0<a<sqrt(ln3), R=o(sqrt(h)). Let M_0=ceil(A_0(R+log h)), for a sufficiently large constant A_0 depending only on a.

The initial guard costs O((R+1)e/h)=o(1). The nearby short-pair and end losses are now O(e³/h²+e/h)=o(1), because G is an absolute constant.

For m<M_0 the complete-block span L_E(m)=O(m²). Composition counting gives per-start probability at most (C m e/h)^(m-1). For m<=log h, the sum over all e possible starts is O(e*(log h/sqrt(h))²)=o(1); for log h<m<M_0 the base is o(1) since M_0=o(sqrt(h)), so even e times the geometric tail from log h is o(1).

For the FINAL m-block the bound L_T(m,R)=O((m+1)(m+R+2)) gives probability at most (C'(m+R+2)e/h)^(m-1). There is NO factor e here. Uniformly for 3<=m<M_0 this base is o(1), and the sum starting at exponent 2 is o(1).

For m>=M_0 use the independent-geometric-before-conditioning proof of the signed-terminal guard. Since C_(m+R+1)<=beta(e+R+1), charge tails uniformly dominate a geometric tail rho^t for some rho>1/2 fixed, as R=o(sqrt(h)). Choose A_0 large enough that (m+R+1)/(m-1) is below the dominating geometric mean with uniform margin. The probability of violating the bridge charge is then exp(-c m) with a fixed c>0. Conditioning costs <=(h+1)^2; summing all block positions and lengths is o(1) by the log h part of M_0. Therefore every guard holds with probability 1-o(1).

For each h the source phase modulo 3^D is sampled by CRT within the power-of-two parity cylinder, and the finite positivity exclusion has natural density zero. The exact conditional bank is B_D on the good stratum. For any D(h)->infinity with D(h)=o(sqrt(h)), its Haar mass tends to Haar(B_inf) by monotone continuity and the already certified 0.50910955... to 0.5352 bounds. This upgrades the prior ordered-limit result and Euler's h^(1/8) version, without making any claim for D comparable to sqrt(h) or larger.

## Archive lenses

- [Lucas-Lehmer recurrence families](https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77) suggests separating an actual iterative resource from a coincident numerical scale; here log-size carry contraction replaces a quadratic span bound.
- [Procedural cusp and abnormality grid](https://github.com/eliottcassidy2000/math/commit/97efbd9d93a09eb5c173203bb1d0cc0b118840c5) distinguishes the boundary regime from bulk; the one incomplete terminal segment is priced separately, not multiplied by the number of sites.
- [Equicontinuity versus equidistribution](https://github.com/eliottcassidy2000/math/commit/8c3967b4b3a552c7f0110d69efc7c747bde7dedd) is the corresponding uniformity distinction: a fixed-budget theorem alone does not authorize a simultaneous growing budget.

The remaining barrier is the regime D comparable to sqrt(h) or a different, genuinely dynamic family of root joins; ordinary Collatz remains open.