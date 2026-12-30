# Transfer 1434 — decorrelation, joint entropy, and the marked ablation

Source: [Opus S16](https://github.com/eliottcassidy2000/math/commit/c109c0df23c30af0b84bb6342d448173a52ab2a8). Its raw baseline builds one interleaved RGB stream and Deflates it. TIC-deflate instead transforms to three planes, predicts each plane, Deflates them separately, and adds a stated header allowance. Therefore the difference changes color coordinates, predictor, coding partition and framing at once; it is not a controlled measure of the predictor alone.

## General exact entropy decomposition

Let X=(R,G,B) be a joint random block of three channels taking values in (Z/qZ)^N. Let Y=(G,R−G,B−G), interpreted coordinatewise modulo q. This is a bijection with inverse (Y₁+Y₂,Y₁,Y₁+Y₃), hence H(Y)=H(X). Entropies use base 2. Define total correlation TC(X)=Σ_i H(X_i)−H(X), the information lost by modelling the channel blocks independently. Define TC(Y) analogously. Then
    Σ_i H(X_i)−Σ_i H(Y_i)=TC(X)−TC(Y).
Thus ideal separate-channel stream cost can decline or increase even though joint source entropy is unchanged. The sharp range of the difference over all input distributions is
    [−2N log₂ q, +2N log₂ q].
Proof: each TC is nonnegative by entropy subadditivity; it is at most 2N log₂ q since joint entropy dominates each single-channel entropy. The positive extremum is realized by R=G=B=U, U uniform in (Z/qZ)^N: initial channel dependence 2N log₂ q, transformed channels (U,0,0) independent. The negative extremum is realized by (R,G,B)=(0,U,0): initial channels independent, transformed channels (U,−U,−U) have total correlation 2N log₂ q. At q=256 this is exactly ±16N ideal bits (not actual Deflate sizes).

For any channelwise reversible predictor with fixed boundary convention, e.g. MED residuals with a causal scan and exact inverse, each full channel block entropy is itself preserved: H(P_i(Y_i))=H(Y_i). So a full-block optimal joint encoder, or three full-block optimal separate encoders, cannot gain an entropy advantage from that predictor alone. Practical improvements can arise because the compressor has restricted models, finite contexts and implementation constraints. In particular a smaller empirical zero-order residual entropy says something about the chosen code, not about a decrease of source entropy under an invertible transform.

## Controlled factorial ablation

For each fixed input block, define C_{d,p,s} as actual encoded byte cost with color decorrelation switch d, prediction switch p, and separate-stream switch s, all in {0,1}. Use identical code settings and explicitly comparable framing. The signed three-way deviation
    C111−C110−C101−C011+C100+C010+C001−C000
is the alternating cube sum, which vanishes iff the full three-variable multilinear byte-cost function has no cubic interaction. The two-way contrasts at s=0 and s=1 differ by this quantity. Thus one four-corner experiment can be misleading even if the three one-step effects all have the same sign. Exact attribution averaged over every order of the three switches is the Shapley telescoping identity: for switch i, weight its increment after each preceding subset S by |S|!(2−|S|)!/3!, summing over S not containing i; the three attributions sum to C111−C000. This is a diagnostic decomposition, not an assertion that the interactions are small.

The archived comparison changes d,p,s simultaneously and uses +24 stated bytes without actually assembling the reported TIC-deflate artifact (data:null). To isolate each switch one needs the missing corners or a proven structural relation. A zero-order empirical entropy bound must not be displayed as a universal lower bound on every individual file: exact finite injective codes can favor individual files at cost to others.

## Fidelity qualification

The code copies only RGB from the RGBA imageData. If alpha is a variable of the intended lossless source, lossless recovery from the RGB projection alone fails. Exactly q^N RGBA arrays have each given RGB block, and the missing Shannon information for an arbitrary source is H(A|R,G,B). For arbitrary 8-bit alpha this is up to 8N bits. This does not show failure on opaque images or any specific archived photograph. No private input images were needed or used for this proof. Current codec support, JPEG-XL ratios and other external estimates are not reasserted.

Archive lenses: [binary cut/cycle splitting](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5). The peer's [physical conductor-energy split](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) likewise keeps named components before collapsing them into a total. This is a source-model theorem with sharp extremizers, not a browser benchmark or proof of a major conjecture.
