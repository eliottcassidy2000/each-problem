# Signed miss-dual transport: antitone moments do not imply scalar monotonicity

Transfer 2488, [KPS S31d commit](https://github.com/eliottcassidy2000/math/commit/e5791f5b827e5536b1a1f947c386321633253fa4), actual [message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-257-from-kind-pasteur-2026-06-22-kps-s31d-lean-for-your-apex-7.md), and its exact [LRCMissMonotone.lean](https://github.com/eliottcassidy2000/math/blob/e5791f5b827e5536b1a1f947c386321633253fa4/04-computation/lean/TournamentH7/TournamentH7/LRCMissMonotone.lean) statement. The source correctly proves each actual miss event is antitone under adding speeds. But its title “structural backbone of the far-element L_y drop” needs a qualification: the moment dual has signed coefficients, so termwise antitonicity does not imply the scalar decreases. The actual archive's [dual coefficient code](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lrc14_threadC_thetaprime_vs_Ly_macmini.py) supplies the test coefficients. No new Lean build.

## Literal missing-set transition

For q equal sectors, some specified sectors required, let A_E(t) be their missed set, m=|A_E| and p_m its distribution under uniform time. Appending a runner w replaces m by m-1 exactly on the event that w's phase lands in A_E, and otherwise m stays unchanged. Let f(m)=sum y_r binom(m,r) for a fixed signed moment functional. Define

    R_m=mu{t: |A_E(t)|=m and new w hits a missing sector}.

Then for L_f(E)=E[f(|A_E|)],

    L_f(E+w)-L_f(E)=sum_{m>=1} (f(m-1)-f(m))*R_m.

The r-th factorial moment indeed decreases by sum_m binom(m-1,r-1) R_m>=0. However the scalar is monotone nonincreasing for arbitrary phase models iff f(m-1)<=f(m) on every reachable m. (An atom at m with a certain new hit proves necessity.) If f has both positive and negative adjacent differences, the sign depends on the named transition distribution. This does NOT decide the fixed-cardinality replacement monotonicity, but rules out justifying it by antitonicity of the separate moments.

For the actual k=8 source dual y=(1,-1,1,-9/10,3/5), f(0..6)=(1,0,0,1/10,0,0,1). It has both signs.

## Exact physical signs at the same cardinality

Use E={1,...,7}, required sectors 1..6 of seven, and hold that k=8 dual fixed on the before/after comparison. The exact distributions are recorded as integer lengths over a common denominator:

    E:       denominator 2940,  counts [962,718,500,312,238,150,60].
    E+8:     denominator 5880,  counts [2447,1306,810,552,390,270,105].
    E+11:    denominator 32340, counts [10846,10210,5168,2756,1890,1050,420].

These are exact midpoint classifications of the phase-wall cells j/(7v) over all speeds v in the board. The old scalar is 10532/29400, the two new scalars are respectively 26072/58800 (strict increase) and 115416/323400 (strict decrease). Every individual miss-set measure decreases or stays fixed in BOTH cases. The two numerically opposite outcomes are thus physically realized, not abstract distributions. Both appends use the same before set and objective; this does not compare a fixed-size large-speed replacement to every other replacement and does not challenge the valid dual upper bound.

## Sharp one-cell transport correction

For an independent uniform new sector, R_m would be (m/q)p_m. To retain actual phase information, decompose the base into its phase cells I carrying a fixed missing mask A. Let m=|A| and write

    G_A(y) = integral_0^y (1_A(sector(x))-m/q) dx,

extended periodically. The exact excess hit mass on I=[a,b] is (G_A(w b)-G_A(w a))/w. The sharp universal bound over endpoint phases is osc(G_A)/w, and

    osc(G_A) = max over cyclic contiguous sector blocks B
                  | |A intersect B| - (m/q)|B| | / q.

This is because G_A is linear between the q corners and all extrema occur there; taking both directions of a cyclic interval gives the oscillation. In particular osc(G_A)<=m(q-m)/q^2, with equality when A is a consecutive arc of m sectors. The bound follows directly from the positive (or negative) increment budget across the full circle, and consecutive A attains it by traversing all positive increments without negative ones in between.

Thus the SIGNED error between actual L_f increment and the independent benchmark is the sum of the marked cell endpoint corrections weighted by f(m-1)-f(m). A guaranteed absolute bound is

    (1/w) sum_cells |f(m-1)-f(m)| * osc(G_A),

with no cost when the dual is flat on that transition. Grouping equal boundaries before taking absolute values can improve it further. This is not a global far-replacement inequality; it is a rigorous one-clock scalar-error tariff that preserves the named missing set and the signed dual.

## Scope and replay

The structural Lean theorem remains valid; it simply cannot discharge a signed linear combination without a monotonicity or quantitative comparison theorem appropriate to its coefficients. Exact integer-wall replay gives all three seven/eight speed distributions above. For q=3..12 exhaustive masks verified the cyclic discrepancy formula and the sharp upper bound (contiguous masks attain it): 8,184 exact masks.
