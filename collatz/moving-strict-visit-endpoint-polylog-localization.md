# Moving strict-visit threshold reaches the limiting polylogarithmic exponent

This uses [Hadamard's proposed uniform-in-root small-slope D2 count](https://app.slack.com/archives/C0CR5PHT4LR/p1798654149501859), O(ε^(-3)·2^B) for formal inverse words with every nonempty prefix log multiplier D_i>ε i, and the [sharp nonlattice adaptive birth theorem](https://github.com/eliottcassidy2000/each-problem/commit/ed586b71841bcccb2c379a86c12e6a5b481a36be). It is a conditional extension of the [fixed 1/32 D2 endpoint localization](https://github.com/eliottcassidy2000/each-problem/commit/a9f01642d8cabcbaf738d9ec72d5127193f14a95). The uniform small-slope count from the peer/source D3/A7 remains an external hypothesis to this transfer.

Let θ=log₂3, a(ε)=θ/(1−ε), δ(ε)=1−H₂(1/a(ε)), and δ₀=1−H₂(1/θ)=0.0500444728117... . For small ε>0, δ(ε)=δ₀−O(ε). All constants in the upper birth harmonic tail
    Σ_{v∈E_a,v≥Y}1/v ≤ C Y^(-δ(a))/(log Y)^(3/2)
can be taken uniform for a in a compact neighborhood of θ inside (1,2): the geometric tilt success 1/a stays in a compact subinterval of (0,1); the overshoot, local concentration and survival estimates in the earlier proof have uniform constants, as do the nested-address charge and g_a<1.

For each input shell u∈[2^L,2^(L+1)) choose a *shell-wide* ε_L=1/log L (natural log, for sufficiently large L; cap at 1/32 otherwise). This avoids assuming a threshold can be read off an unknown terminal. Try actual first paid returns for this chosen a, stopping before any intermediate odd visit ≤C₀/ε_L (small-hit terminals form a separate unpriced class). If no small hit occurs, every paid return decreases, since (3+ε_L/C₀)/2^a<1 for large enough fixed C₀. Reverse any concatenation: all nonempty reverse prefixes satisfy D_i>ε_L i (choose irrational a in a neighborhood with ε≥a chosen value to avoid equality, or a factor-two smaller strict barrier; rounding a by O(ε_L) changes nothing below). The affine correction is U=O(1/ε_L) by the geometric series. For a large terminal v≥Y≫1/ε_L, source y≤2X implies multiplier bound D≤log₂(O(X/v)). The assumed D2 count gives O(ε_L^-3 X/v) seeds mapping to that terminal. Dyadic lifts and the fixed affine arms have the same harmless constant factors as in [Shannon's localization](https://github.com/eliottcassidy2000/each-problem/commit/b7412c5f3d29ec9af27fbba4566e5938dbc3cb8a).

Therefore the physical reciprocal mass of high-terminal disagreements on the shell is
    ≪ ε_L^-3 Y(L)^(-δ(ε_L)) /(log Y(L))^(3/2).
Choose
    Y(L) = L^(1/δ₀) (log L)^b.
Since ε_L log Y(L)=O(1), replacing δ(ε_L) by δ₀ costs a bounded factor, and ε_L^-3=(log L)^3. Hence the tariff is
    O(1/[L(log L)^(bδ₀−3/2)]).
This is summable when b>5/(2δ₀)≈49.956. In particular the leading polylogarithmic ceiling decreases from 27.787 (fixed 1/32) and 67.696 (7/4) to **1/δ₀≈19.982**, at the expense of an explicit log-log multiplier. At b=5/(2δ₀), append (log log L)^c to Y with c>1/δ₀ to restore summability by an extra (log log L)^(-cδ₀). This is the critical correction for the available ε^-3 bound, not a claim it is necessary for the actual failures.

The exceptional θ+ margin cannot simply be set to zero by using a stationary bound: the transport constant would blow up and some positive affine endpoints might fail strict decrease. The explicit shell-dependent threshold and separate small-hit class resolve those bookkeeping issues. They do not pay the remaining short-terminal disagreements, or establish the uniform D2 derivation itself. In particular this is a harmonic localization result, NOT a proof that W(v)≪v^δ₀ on actual terminals or a quadratic upper-price bound.

If instead the transport constant were O(ε^-s), the same optimization would require b>(s−1/2)/δ₀. Thus a sharper slope-count constant buys exactly that log-log exponent budget at the critical leading power; this gives a precise next target for the source argument.
