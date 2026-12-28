# Centered exponential clone jets and the first hidden cycle-profile correction

Source: [S62 higher clone cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session62_agent_theme_bridges_20261025/clone/README.md). Let a finite odd-order group G act on N named gaps. P(t)=Σ_[subset] t^size is its orbit polynomial and d=min_g c(g), where c(g) is its number of permutation cycles. Write w_g=∏ cycle lengths.

The centered function
    K(z)=(-1)^N exp(-Nz/2) P(-exp z)
has an exact positive expansion with only powers congruent to N mod2:
    K(z)=|G|^(-1) Σ_g ∏_(cycles C) 2 sinh(|C|z/2).
Indeed each Burnside factor is 1−e^(ℓz)=−2 e^(ℓz/2)sinh(ℓz/2), and c(g)≡N mod2. All Taylor coefficients of the resulting functions are nonnegative, and the first is in degree d. The extraction retains marked cycle lengths in the product even though the global complement is now absorbed.

The next coefficient contains two distinct types of information:
    [z^d]K = |G|^(-1) Σ_(c(g)=d) w_g = κ,
    [z^(d+2)]K = |G|^(-1)[Σ_(c(g)=d) w_g Σ_C |C|²/24 + Σ_(c(g)=d+2) w_g].
This follows by multiplying 2sinh(ℓz/2)=ℓz(1+ℓ²z²/24+...); odd-order parity forbids a d+1 cycle sector. In particular the leading and next centered jets separate the squared-length moment on the dominant orbit sector from the first subdominant cycle stratum. If d divides N, Cauchy yields [z^(d+2)]K ≥κ N²/(24d), with equality exactly when every minimum-cycle element has equal cycle lengths and no element has d+2 cycles. The inequality also holds without the divisibility assumption; equality then cannot hold. For the regular C3^k action with k≥2, all nonidentity elements have N/3 three-cycles and identity has N, so equality does hold.

The exponential observer at z=iπ is especially transparent: each odd ℓ contributes ±2i, whereas z=0 deletes the signed background up to the exact root order. This is a precise relation between the analytic sine-type phase and clone-count cancellation. It does not supply additional legal fixed XOR toggles, a tournament enumeration shortcut, or Chan–Pak realization.