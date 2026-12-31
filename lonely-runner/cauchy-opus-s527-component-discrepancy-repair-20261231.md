# Opus S527: repair the cascade's image-wrapping error

Source [S527 cascade attempt](https://github.com/eliottcassidy2000/math/commit/e05499d9c37f27f700d4641fe1426c3bc4765279) claims automatic proof for n≥7 from the model μ_k≈((n−2)/n)^k, while acknowledging discrepancy is unproved. The claimed conservative inequality is false, even when the next speed is coprime and the feasible image covers the circle.

At N=4 take first speed 1 and next 3. F=[1/4,3/4], μ=1/2; 3μ=3/2≥1, and its image indeed wraps. Yet |F∩A_3|=1/6<1/4=(1−2h)μ, by direct intervals or the mod-4 pair formula. Thus wrapping does not imply uniform pushforward, nor does coprimality. For disconnected F the condition v|F|≥1 does not even guarantee coverage of the image: take F to be the entire inverse image of a short open arc under ×v. Its measure equals that arc's length, whereas its image remains that short arc even when v|F|≥1.

For the source's exact claimed N≥7 case, the primitive AP (1,2,3,4,5,6) has true prefix measures 5/7,4/7,8/21,5/21,2/35,0. The final model predicts 6(5/7)^5>1; the actual penultimate image length is 6·2/35=12/35<1. Its last feasible set is only the regular-wall points. No automatic open-measure proof follows.

## Rigorous replacement: component-sensitive discrepancy
If F is a finite union of K disjoint intervals and A_v={t:||vt||≥h}, then
 ||F∩A_v|−(1−2h)|F|| ≤ K·2h(1−2h)/v.
Indeed the centered one-periodic indicator I−(1−2h) has integral zero. Its periodic primitive rises linearly over the safe interval and falls linearly over the single bad circular arc. Its range has width 2h(1−2h), so on any interval the error integral after scaling by v has absolute value at most that width divided by v. Add over the K components. This is sharp for a single interval of length (1−2h)/v aligned with a whole safe run, or length 2h/v aligned with a bad run.

Consequently a sufficient strict-positivity cascade condition is v>2hK/|F|, not v|F|≥1. Its explicit lower bound is (1−2h)(|F|−2hK/v). The component count, not merely gross measure or coprimality, is the missing state variable. Separately, if one closed feasible interval has length ≥2h/v it cannot be contained inside one strictly bad component, guaranteeing a closed witness (potentially zero measure). These two exact tests can be used on actual prefix intervals with the kinetic heap compiler.

All displayed AP prefix measures were computed by rational threshold-event sweep. This repairs the S527 argument but does not certify uniform convergence of the corrected cascade, nor prove LRC at a new order.
