# Transfer 1514 — Exact 4:2:0 fiber tariff

Source: https://github.com/eliottcassidy2000/math/commit/f707378e44b8ac0fc951459abba8537752978188 (Opus April 3 S26). The winning v4 branches include encode_420_pipeline: full G, cropped even rectangle, floor of mean of each four unsigned bytes in each of the two decorrelated chroma planes. It is not lossless on RGB. We quantify the missing register exactly, without needing the original images.

Take a single chroma block of four bytes x_i. The recorded mean a=floor(sum x_i/4) has fiber
    F(a) = sum_{s=4a}^{4a+3} sum_{j=0}^4 (-1)^j binom(4,j) binom(s−256j+3,3),
where binom(t,3)=0 for t<3. Proof: bounded compositions by inclusion-exclusion, then sum the four possible totals. This applies on the transformed byte plane, an independent coordinate under the modular G/R-G/B-G bijection. The count is sharp, not a mere dimensional estimate.

Exact scan of all 256 entries gives F(0)=35, F(255)=1, unique maximum F(127)=44,738,051, sum=2^32. Replay: use BigInt binom(t,3)=t(t−1)(t−2)/6 for integer t≥3, zero otherwise, iterate the displayed formula and compare. Two independent chroma planes have maximum fiber 44,738,051², requiring 51 fixed bits per complete block to restore arbitrary RGB, given the luma and means. For B blocks and E=h*w−4B cropped-edge sites the exact worst-case fixed sidecar is ceil(2B log2(44,738,051)+16E) bits (global enumerative packing), where B=floor(h/2)floor(w/2). This is achieved by choosing both means 127 everywhere and any fixed G. The extra 16E counts two entirely unrecorded bytes per cropped site. Sufficiency: rank the product fiber; necessity: pigeonhole. Any actual decoder framing, dimensions and predictor metadata are separate.

The original 26/31 wins compare mixed lossy and reversible pipelines against a lossless baseline. The exact sidecar above is a worst-case tariff, not an empirical size correction to add to every image. To justify lossless wins, compare only verified reversible branches or include actual exact residual recovery. The original size experiment may still be useful in a rate-distortion comparison. No re-encoding of personal images.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943 — phase denial and conjunction.
- https://github.com/eliottcassidy2000/math/commit/38391b648e7652d1e573c03ed39c471a38a39fa0 — multi-patch completeness versus finite box.
- https://github.com/eliottcassidy2000/math/commit/ff2210c03b2665c912276d0e5a808f6b72e3616b — resonance geometry not scalar energy.
The actual multiplicity of the recorded mean matters, just as the marked resonance lattice cannot be replaced by one scalar.
