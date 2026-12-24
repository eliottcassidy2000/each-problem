# S29 archive extension: an effective uniform higher-relation tail

Source: [Codex July 16 S29; THM-935 and relation-budget endgame](https://github.com/eliottcassidy2000/math/commit/462834e995d57c6196d0de5e6dc9bdce6b212723). Archive rotation 144, final index 3853. The source has a conditional certificate requiring uniform support-3/4/5 tails and the analytic-to-discrete bridge. The following independently proves an explicit (very large) sufficient horizon, not the old H=8 cutoff or LRC(14).

## Uniform estimate

Let v_i be nonzero integer speeds, c(h)=sin(pi h/7)/(pi h) for h nonzero. For any fixed support S of size s>=2, let M_S be the sum of products c(h_i) over nonzero integer coordinates with sum v_i h_i=0. At max |h_i| in [2^k,2^(k+1)), select a coordinate i attaining the maximum (overcount ties). Once all other coordinates are specified, the equation determines the selected coordinate uniquely. Its absolute Fourier coefficient is <=1/(3*2^k); all others are bounded by 1/(3|h_j|). Their total weight over nonzero |h_j|<2^(k+1) is <=2(k+2)/3, since H_m <= 1+log m. Thus the absolute mass in this shell is at most

    A_s(k) = s [2(k+2)]^(s-1) / (3^s 2^k).

This bounds the full sum absolutely, uniformly in every speed vector, without a lattice determinant or a sign inference. For k>=35 and 3<=s<=5, A_s(k+1)/A_s(k) <= (38/37)^4/2 < 2/3. Consequently all support-s relations beyond max >=2^35 have absolute mass <=3 A_s(35) per support. If no nonzero relation of exact support 3,4,5 has maximum <2^35, then the higher debt in the archival B5 model is at most

    sum_{s=3}^5 C(13,s) |E_s| 3 A_s(35)
      < 697/10000 < (3/4)(2052/16807),

where |E_3|=24/49, |E_4|=2/7, |E_5|=1. The first strict inequality follows by substitution of integers (the sum is approximately 0.06969746). For the two-sided Fourier normalization in this proof we use the corrected pair bound below. It still closes the pair horizon 30 together with the higher tail; the separate quarter claim is not needed. More generally, allow arbitrary short relations and sum their exact signed contribution; the same tail gives a certified interval.

## Analytic and discrete identification

Use the indicator of distance-to-integer <1/14. Its Fourier coefficients are c(h) above and c(0)=1/7. Fejer polynomials converge pointwise away from the two boundaries and are bounded between zero and one. Products along integer speeds converge almost everywhere. Integrating their expansions leaves precisely sum v_i h_i=0. The uniform absolute shell estimate just proved for every exact support justifies dominated convergence for the resulting lattice series, including supports 2 through 5. The alternating sum of intersection measures through depth five is therefore exactly the source model with E_s=sum_{j=0}^{5-s}(-1)^j C(13-s,j)/7^j. In particular the constant is 2052/16807, with signed coefficients 24/343, -24/49, -2/7, -1.

Take Q=lcm(14|v_i|). Every indicator is constant on each open grid cell (j/Q,(j+1)/Q), so the exact integer discrete Bonferroni numerator is Q times this continuous B5, evaluated at the cell midpoints (2j+1)/(2Q). Endpoints contribute zero measure and cannot invalidate a positive midpoint witness. This supplies a self-contained analytic equality for this explicit midpoint convention; the source Lean definitions need separate checked identification, not asserted compiled here.

**Consequence:** A nonpositive B5 on any 13 distinct positive speeds produces either a reduced pair ratio of maximum <=30 or a support-3/4/5 relation of maximum <2^35. This is an effective universal *witness trichotomy*, not the small-coefficient classification nor a proof that every structured case has a lonely time. The cutoff is deliberately coarse. It has no computational advantage over the small-box atlas until tightened.

## Cross-thread dictionary

* THM-935 pair-owner incidence measures load, not signs; the maximal-coordinate selector is a different counting bound that does preserve actual coefficient magnitudes.
* The archived THM-920 certified-sum method and S20 divisor-sheet sign collision suggest retaining exact short coefficients instead of only a Zarankiewicz support fingerprint.
* THM-933 local interval gluing is the discrete midpoint consumer; it requires no numerical integration.
* Peer S6094's modular-return price also compares a finite primary witness against a uniformly controlled tail; this is a method analogy, not a Collatz implication.

## Audit addendum (December 24)
The source's per-pair 1/(6ab) coarse bound counts only the positive half of the reciprocal-square sum unless a separate normalization is supplied. With the explicitly **two-sided** M2 here, the bound from just 1/(pi|h|) is 1/(3ab). A stronger Parseval-Cauchy bound suffices to preserve our original conclusion while correcting the budget split: along primitive pair (a,−b), set alpha={a/7}, beta={b/7}. Then sum_{h≠0}|c(ha)c(hb)| <= sqrt(alpha(1−alpha) beta(1−beta))/(ab) <=12/(49ab), because sum_{h≠0} sin²(pi h alpha)/(pi² h²)=alpha(1−alpha). At max(a,b)>30, total weighted pair debt <=78*(24/343)*12/(49*31)<0.043116. Add higher debt <0.0697 to obtain <0.112816<2052/16807. Thus the nonpositive-B5 witness trichotomy as stated (pair max<=30 or higher relation max<2^35) remains proved, even with the corrected two-sided accounting. The earlier claim that the pair horizon spends <one quarter is withdrawn in this normalization. No impact on the dyadic higher-tail estimate or midpoint identity.
