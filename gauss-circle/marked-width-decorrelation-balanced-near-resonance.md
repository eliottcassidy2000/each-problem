# Marked Hardy scales decorrelate, and a near-resonance family has negligible fourth-order mass

**Scope:** second-moment scale separation and a restricted fourth-moment arithmetic estimate; no Gaussian limit or pointwise Hardy bound. Follows [the exact physical Gram](https://github.com/eliottcassidy2000/each-problem/commit/d4591653b64efac711fa6e2bb16112cdddb9490c) and [Euler's marked-shift Brownian covariance and near-resonance example](https://app.slack.com/archives/C0CR5PHT4LR/p1798509062986059).

## 1. Distinct marked widths

Let U=sqrt(Y), 1<=H<=K<=U^(1-delta), H/K→0. For q=0,3,4,12 denote the same centered second differences by D_q(H;X) and normalize at each width by sqrt(H)log(U/H)^b, b=3/2 for q=0, 1/2 otherwise. Then every normalized H-width component and every normalized K-width component have covariance tending to zero, on the same physical interval [Y,2Y]. This includes matched-curvature shifts at both widths.

Proof: use the exact smooth hyperbola split and discard denominators >U^(1-eta), with eta<delta/4, as in the exact Gram proof. In normalized L² the tail is O_delta(sqrt(eta)) uniformly at either width, while replacement of smooth coefficients by their constants costs o(1). The retained frequency Gram off-diagonal row sums tend to zero, hence their normalized cross term equals the frequency-diagonal term plus o(1) by Cauchy-Schwarz. 
For second differences |M_H(a/v)| <= C min(1,(Ha/v)^2), and similarly for K. For v<=H, the numerator sum against a^-2 is O(1). For v>H, use just the bound |M_K|<=4; summing min(1,(Ha/v)^2)/a² gives O(H/v). This does not require any cancellation from the K filter. Coefficients of character rows cost O(1/a), ordinary rows O(log(2+U/v)/a). Thus with b_q as above, the absolute diagonal cross term is at most
 C H log(U/H)^(b_q+b_r).
Indeed the logarithmic powers of the coefficients themselves are respectively 1 or 0 (b_q-1/2,b_r-1/2); summing v adds one logarithm. Dividing by sqrt(HK)log(U/H)^b_q log(U/K)^b_r bounds this by
 C_delta sqrt(H/K),
since log(U/K)>=delta log U. Thus the full normalized covariance is bounded in limsup by O_delta(sqrt(eta)), then let eta→0. The shift mean errors and physical curvature replacements are negligible as in the previous proof.

This gives second-moment orthogonality even for ratios tending slowly to zero. No claim of independence in law is made.

## 2. Exact same-numerator balanced quartet factorization

Euler's four close fractions a/v,a/(v+1),a/(v+2),a/(v+3) show that pairwise frequency separation cannot imply fourth-moment pairing. For a more general family, take denominators v_i in [V,2V], a in [c V/H,C V/H], all fractions reduced, and assume v_1+v_4=v_2+v_3=S. Put x=v_2-v_1, y=v_3-v_1. Then the exact alternating frequency defect is
 Delta = a (1/v_1+1/v_4-1/v_2-1/v_3) = a S xy/(v_1 v_2 v_3 v_4).
(The sign follows from v_2v_3-v_1v_4=xy.) Pairing occurs precisely when x=0 or y=0. Otherwise a near-resonance |Delta|<=B/U² with fixed B has
 0<|xy|<=C' H V²/U²=:J.
If J<1 no such quartet exists. Otherwise the count of ordered signed nonzero x,y with |xy|<=J is O(J log(2J)) by the divisor hyperbola bound. There are O(V) choices for v_1 and O(V/H) for a provided V>=H. Thus the number of these nonpaired near-resonances is
 O((V²/H) J log(2J))=O(V^4/U² log(2U)).
The same upper bound holds with any exact coprimality constraints, because we relaxed them. In the passband a/v comparable to 1/H the character coefficient is O(H/V) and ordinary coefficient O((H/V)log(2+U/V)), with second-difference multiplier bounded. A smooth-window integration of four factors has absolute value at most the product of their uniform coefficient bounds. Consequently the total absolute weighted fourth-order contribution of all such quartets in a dyadic V block is
 O(H^4/U² log(2U)) for character factors,
 O(H^4/U² log(2U) log(2+U/V)^4) if all four are ordinary.
Summing O(log U) blocks and normalizing by H² L² or H² L^6 (L=log(U/H)) gives O_delta((H/U)^2 polylog(U))=o(1). Mixed channels obey the same conclusion. This includes Euler's short four-consecutive-denominator family, not all near-resonances.

There is a useful geometric enlargement: if all four denominators lie in any interval of width <=c0 sqrt(V), where c0 is a sufficiently small absolute constant, then every same-numerator quartet with defect <=B/U² necessarily has the balance relation above for large U. Indeed expand 1/(v_0+d)=1/v_0-d/v_0²+O(d²/V³) at their smallest denominator. If the integer alternating sum of d's is nonzero, its first-order magnitude is at least 1/v_0², while the total remainder is <=C c0²/V². After multiplying by a comparable to V/H, the defect is >=c/(HV), greater than B/U² since HV<=U^(2-delta). Thus unbalanced first-order terms cannot survive the very short physical near-resonance window. All close-denominator same-numerator quartets are included in the previous negligible family. No new restriction is put on the number of such intervals: we count them globally via the balance identity.

The next hard class has genuinely different numerators, or unbalanced widely separated denominators. Both the weighted count of near-resonances and decay of phases outside the window still need control to obtain a fourth cumulant or joint Gaussian statement. The present estimate deliberately covers only the O(U^-2) defect window and only its explicitly factored family.
