# S337 — continuous predictor, finite Farey chambers and a noninjective blend

Source: [S337 close](https://github.com/eliottcassidy2000/math/commit/b9f804adce181c092a67fe59cefcb3b30dad5fce), [source implementation](https://github.com/eliottcassidy2000/math/blob/b9f804adce181c092a67fe59cefcb3b30dad5fce/04-computation/continuous_predictor_s337.py), [saved benchmark](https://github.com/eliottcassidy2000/math/blob/b9f804adce181c092a67fe59cefcb3b30dad5fce/05-knowledge/results/continuous_predictor_s337.out).

## Exact discretization theorem

Let the byte range be 0,...,Q, Q≥2. Given causal samples a,b,d (left, above, upper-left), put g=clamp(a+b−d), and let h be the archived adaptive predictor: b when |a−d|>2|b−d|, a when the opposite strict inequality holds, and floor((a+b)/2) otherwise. Consider exact real α∈[0,1] and the integer prediction

    pα(a,b,d)=floor(h+α(g−h)).

It is already in [0,Q]. The complete family of prediction functions on every context has exactly

    1+2 sum_{q=1}^Q φ(q)

distinct members. A fixed global selector requires exactly ceil(log₂ of this number) bits. In particular Q=255 gives sum φ=19820, 19821 Farey points, 39641 functions and 16 bits. This counts functions on the full context universe, not the number of selected modes needed on a particular image.

Proof: every jump is at a rational j/|g−h| in [0,1] with reduced denominator ≤Q, hence a Farey point of order Q. Conversely, for each 1≤k≤Q the contexts (a,b,d)=(k,0,0) and (Q−k,Q,Q) have signed differences +k and −k, respectively; both have h=b. At every Farey point j/k the +k context changes on arriving at the point from its left, and the −k context changes immediately to its right. If α<β are in distinct cells (singletons or open intervals), a Farey point r lies in [α,β]. If α<r≤β use positive k; if α=r<β use negative k. The predictions differ, including at 0 and 1 where only one side exists. There are L=1+Σφ points and L−1 open intervals. Thus 2L−1 distinct functions exactly. A label needs log₂(2L−1) bits by pigeonhole; enumerate singletons and open intervals alternately to achieve the fixed-width ceiling. 

Consecutive Farey points a/b<c/d satisfy bc−ad=1 and b+d>Q. Their gap is 1/(bd), and their mediant lies strictly inside with denominator ≤2Q−1. In fact b,d cannot both equal Q, so bd≤Q(Q−1). The pair 1/Q,1/(Q−1) is consecutive and realizes the lower width. Thus the shortest open cell is exactly 1/[Q(Q−1)], and every predictor class can be represented by an exact rational with denominator ≤2Q−1. Byte precision gives minimum chamber width 1/64770 and representative denominator ≤509.

The exact implementation can use integer division of (v−u)h+ug by v for α=u/v. For a *fixed image* all contexts are available when encoding, so one may construct only its realized breakpoints and evaluate both open chambers and singleton walls. The full 39641-mode bank is an exact exhaustive search for any deterministic objective on the resulting residual stream, including compressed size. It needs no continuum optimizer, and is reproducible across decoders without float-rounding conventions. This is not a claim that exhaustive search is fast or that selecting a mode is free. A decoder can avoid metadata only if the selection is a deterministic function of the already decoded prefix, as in the causal model from S330.

## The image/video distinction

An exact causal blend for video uses the actual reconstructed spatial prediction P(x_{<i}) and previous frame value v, not a residual. For a fixed or synchronized weight λ put

    pred_i=floor((1−λ)P(x_{<i})+λv_i)
    e_i=(x_i−pred_i) mod 256.

With known previous decoded frame, induction recovers x_i uniquely. The code's video demo instead calls continuous_predict_image(frame) (which returns the residual), averages the *residual* with the previous frame, and subtracts that average from the current frame. This is not generally injective. A one-pixel frame has spatial predictor 128. With previous byte 0, current byte 129 produces spatial residual 1, blend floor(1/2)=0, encoded residual 129; current byte 130 produces spatial residual 2, blend 1, encoded residual also 129. Same context, same message, distinct frames. The demo establishes compressed lengths, not losslessness of that blend. The corrected causal formula above is a lossless bijection.

The saved output has ten α-opt rows beating HICv3 out of eleven, not just five of six; however α-opt lengths are bare zlib residual size, whereas HICv3 has image metadata. The source tests exactly seven floating α values, not least squares or exact all-chamber optimization. It initializes the best weighted length with the distinct continuous predictor's compressed residual and verifies a separately recomputed α residual, so a tie/no-improvement row need not report the length of that verified stream. The continuous_predict_image routine is a three-way hard switch, not least squares. The claimed general inverse (XᵀX)⁻¹ also requires full column rank. A true adaptive regression must prescribe a deterministic rank-deficient fallback and exact rounding/ties from decoded history. Paeth's neighbor selection is not itself a single fixed linear combination.

## Connections and scope

The Farey partition is a literal discrete/continuous interface, with a different cutoff from the conjectural epsilon in the Cassidy-angle discussion. It complements [S336 quantized mixed gradient](https://github.com/eliottcassidy2000/each-problem/commit/559e283b53ee4a3b8524dacd9d439960f7e99c25), [S333 Kraft selector](https://github.com/eliottcassidy2000/each-problem/commit/9e4ef8cc43768c4cdd81bd0f8c6b45d603c4c807), and [S330 noninjective mixed-block predictor](https://github.com/eliottcassidy2000/each-problem/commit/f3f6bd67a9f7b93e0a53e643d7185d10c4c2653f). The same Farey-cell argument can be applied to weighted floor decisions in marked multiplication-table carries whenever the signed slopes are bounded integers. It does not control unbounded Collatz carry lengths or Hardy's circle discrepancy; those require a uniform arithmetic bound beyond this finite chamber count.

Exact arithmetic replay: sum φ(q) was counted via gcd(a,q)=1 for 1≤a≤q≤255, including φ(1)=1; 19820. Video collision: both residuals 129. 

Independent review: a separate reviewer read the pinned source, recomputed the totient census and replayed the one-byte blend collision. PASS for exact-rational scope.
