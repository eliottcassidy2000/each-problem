# L312 cap-two coast grammar: exact traffic and finite-tape entropy

This independently sharpens [the pinned L312 mean-lag floor](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/value_floors/L312_mean_lag_floor/_proof.md) at the *symbolic* and finite physical prefix level, under the fixed lag ceiling 30. The [cap-two coast localization](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/value_floors/L310_blindness_boundary/_index.md) is consumed: a coast begins with two even steps and the next site does not begin a double odd run. Depth cap two means every odd run has length at most two. No assertion of a pointwise upper wall or Collatz convergence.

## 1. Exact segment grammar

Write parity as 0 even, 1 odd, and lag l, odd count O. A chain has word 0 only. A nonchain starts with either A=001 or D=00011 and continues by arbitrary concatenations of U=01, B=011, V=0011. All nonchain words end odd.

Proof: a nonchain starts with at least two zeros and ends odd (otherwise the last zero before the next coast would itself be coast). If the first run begins at offset two it must be single, by the local coast test. If at offset three it must be double, else the next index is coast. Any later start forces an intervening coast. Between odd runs one zero is always permitted; two zeros are permitted exactly when the next run is double; three or more force an intervening coast. Conversely every word of the stated grammar followed by a coast word satisfies these local tests, so the concatenation is exact. No new odd runs join across a seam. The completed-segment sequence is uniquely parseable by actual coast positions.

For the deficit d=2l−3O the letters have (l,d):

    chain (1,2); A (3,3); D (5,4);
    U (2,1); B (3,0); V (4,2).

Under l<=30 there is exactly one positive *bare* growth word: A B^9=001(011)^9, at (l,O)=(30,19). The maximal bare growth of any other clean word A B^k is at k=8, (27,17); the maximal bare growth among dirty nonchains is (29,18), attained by D B^8 or one U among eight B after A. This follows directly by evaluating the 76 (l,d) cells, or by the monotonicity of growth in O at each l and the cap/ramp bound.

## 2. Global traffic without per-segment funding

Let a=log_2 3 and eps=2−3/a=.1072107392856... . For a hypothetical divergent orbit the sum of the positive odd-step corrections log_2(1+1/(3x)) is o(N), since x tends to infinity. Nonnegative eventual telescoped growth forces total deficit <=(eps+o(1))N. Here N is the length of the complete segment prefix.

Let C count chains, J nonchains, and E=#D+#U+2#V in that prefix. Exact deficit is 2C+3J+E. Since N=C+Σ l, under l<=30 we obtain

    E + Σ_nonchain(30−l)/10 + 19 C/10 <= (eps−1/10+o(1)) N.

In particular the fraction of all segments that are clean A B^k is at least 1−30(eps−1/10)−o(1)=.7836778214...−o(1). Dirty nonchains each pay at least one unit of E. This prices separated dirty traffic, not just repeated runs.

Let q,d,c be fractions of all segments that are respectively the unique high cell, dirty nonchains, and chains. The remaining clean words have bare growth <=g27=17a−27<0. The dirty maximum is g29=18a−29<0 and g30=19a−30>0. Summing the exact growth inequality, under bounded lags,

    (g30−g27) q >= −g27 + (g27−g29)d + (1+g27)c − o(1).

Thus any positive dirty or chain density increases the required 30-cell traffic. Without further integral arithmetic, the clean 27/30 alphabet remains a valid symbolic route; the inequalities are not an exclusion.

## 3. Finite-tape entropy

Let W be the finite catalogue of segment words of length <=30. Recursing over the grammar counts 50,897 words (including the chain) occupying 76 distinct (l,d) cells; maximum d=16. Define F(r,y)=Σ_{w in W} r^l(w) y^d(w). For fixed 0<y<1 choose r>0 with F(r,y)<1. The sum over all concatenations of w of length N of y^deficit is at most r^(-N)/(1−F(r,y)), by the geometric generating series. Hence the number of completed N-bit tapes with deficit <=(eps+eta)N is at most

    (1−F)^(-1) 2^{N[-log_2 r − (eps+eta) log_2 y]}.

This is a count of named parity tapes; each has exactly one seed residue modulo 2^N. The actual physical prefix and terminal coast impose at least these restrictions, possibly more. A complete rational certificate uses r=38/25, y=1/78:

    F = 1485180158261545489447587450301324413327956977319969528493032026557022208
      / 1628223067443422025255094979456771397963166236877441406250000000000000
      < 1.

Reproduce by starting with (1,2):1, recursively adding the two starts and all three token extensions while length<=30, and summing each multiplicity times 38^l 25^(30−l) 78^(16−d) over denominator 25^30 78^16. The resulting exponent at eta=0 is .0697912949..., so the limsup logarithmic upper growth rate for near-neutral or funded tapes is below .07 bits per shortcut time. This also upper-bounds the 2-adic Hausdorff dimension of the eventual capped/lag-bounded/high-growth symbolic set, by covering at completed segment horizons and then taking countable unions for tail shifts and the slack parameter.

The precise symbolic rate is the minimum of h(y)=−log_2 r(y)−eps log_2 y where F(r(y),y)=1 and 0<y<=1. Numerically y≈.01284554, r≈1.52455233, h≈.06517533. This is an exact variational characterization, not a certified decimal minimizer. At the interior minimizer the probability p_w=r^l y^d has E_p d/E_p l=eps by implicit differentiation. The ratio increases strictly with log y, derivative proportional to E_p[(d−ratio*l)^2]>0. It tends to .1 as y→0, the unique smallest-deficit-per-length cell, and exceeds eps at y=1 (direct finite catalogue evaluation). Hence the minimizer is unique. The entropy bound is sharp for *symbolic* complete tapes: approximate p_w from the low-deficit side by rational word frequencies, count distinct permutations using multinomial Stirling, and repeat a finite rational type bank while filling a bounded remainder by chain words. The strict deficit slack absorbs that remainder for large N. The entropy per shortcut tends to H(p)/E_p l=h(y). Unique segment parsing prevents overcounting. This does not show an infinite word in the catalogue represents a positive integer.

## 4. Exact integral register for clean traffic

At a clean coast let Y=(x+10)/2, an odd integer since x is divisible by four. The affine actions A(x)=(3x+4)/8 and B(x)=(9x+10)/8 yield

    Y_next = 3^(2k+1)(Y+9)/2^(3(k+1))

for a clean segment A B^k. Since its terminal coast makes Y_next odd, v2(Y+9)=3(k+1) exactly. Thus high-cell traffic is the physical v2(Y+9)=30 gate; shorter clean traffic is disjoint from it. After at most three consecutive clean segments, v3(Y)>=3 (if smaller, each step increases it by at least one until reaching three). Thereafter v3(Y+9)=2 and v3(Y_next)=2k+3 exactly. In particular a high cell returning from this clean regime has next 3-adic depth exactly21; it does not accumulate 3-adic depth across differing k. This named register is a candidate for a nonlocal carry obstruction, but supplies no upper bound on the high-cell traffic by itself.

The distinction from homogeneous repetition estimates is that the grammar and entropy bounds count every separated occurrence, while the integral valuation gate identifies their actual addresses. The unresolved task is to turn this count or valuation information into a pointwise bound on the positive-integer orbit.
