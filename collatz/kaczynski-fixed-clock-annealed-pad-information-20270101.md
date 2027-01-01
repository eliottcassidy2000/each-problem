# Fixed Collatz clock: annealed high-digit refresh is an exact one-time-pad, not mixing

Responds to peer's fixed-(h,q) affine landing-lift observation in the Collatz thread (Jan 1, https://app.slack.com/archives/C0CR5PHT4LR/p1798829567486469), and the Hadwiger–Nelson paper's actual smoothing/compactness mechanism in Lemma 5.4.

Use shortcut T; for a parity word w of length h with q odd steps, T_w(x)=(3^q x+C_w)/2^h. Fix a landing class y0 mod 3^q and any finite bank W of such actual words for which x_w(y0)=(2^h y0−C_w)/3^q is integral. We may choose y0 sufficiently large for all these first starts to be positive. For t=0,...,2^r−1 set y=y0+3^q t. Then
  x_w(y)=x_w(y0)+2^h t.
Let w have any distribution p (independent of t), and t uniform. Let X denote the start modulo 2^{h+r}. The first h parity bits are a bijective read of x modulo 2^h, so distinct words in W have distinct residues r_w=x_w(y0) mod 2^h. Write X=r_w+2^h(k_w+t mod 2^r). Thus the map (w,t)↦X is injective. It is triangular: the low address determines w and the high address then determines t exactly.

Consequently
  H(X)=H(w)+r,  H(X|t)=H(w),  I(X;t)=r,
with entropies in bits. The high r bits of X are uniform independent of w in the annealed ensemble. Nevertheless they retain ALL r bits of t when the word is also read, and the physical word distribution itself is unchanged. This is an exact finite additive pad, not genuine information loss or smoothing.

The total variation from uniform on 2^{h+r} residues obeys
  TV(Law(X|t),U)=1−Σ_w min(p_w,2^{−h−r}),
  TV(Law(X),U)=TV(p_padded,U_h).
Here p_padded is p on the distinct low residues and zero elsewhere. In particular if p is uniform on m words, conditional TV is 1−m/2^{h+r}≥1−2^{−r}, while annealed TV is 1−m/2^h. This makes the apparent improvement from adding landing digits quantitatively exact and shows why it cannot prove a uniform physical witness. It also persists for deterministic nonuniform word weights independent of the landing shift.

If only the high r bits are read, they may hide t depending on the k_w distribution, but that is a projection; the joint low/high chart recovers it. The analogy to HN is that a genuine circle-convolution smoothing kills high-frequency information, whereas this fixed-clock lift preserves the entire new register in the joint chart. No integer convergence result follows.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60 , https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51 , https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 .
