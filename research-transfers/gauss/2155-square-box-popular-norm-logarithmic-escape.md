# Transfer 2155 — popular norm versus kissing: explicit square-box asymptotic

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55614 (S702), which separates the nearest-neighbor cap from popular norms. Quantify that distinction with a fully explicit infinite family, not an assertion about arbitrary sparse subsets of a lattice.

For the L×L lattice point box scaled by 1/√D, with N=L², the exact number of unordered unit pairs is
U(L,D)=1/2 Σ_{x²+y²=D} (L−|x|)_+(L−|y|)_+.
This just counts the possible starts of each ordered displacement and divides by two. In particular if L≥c√D, c>1, then N r_2(D)(1−1/c)²/2 ≤ U ≤ N r_2(D)/2.

Take D=5^k, k≥1, L=ceil(k√D)+1. In the Gaussian integers 5=(2+i)(2−i), and unique factorization gives all norm-D elements as i^j(2+i)^a(2−i)^(k−a), 0≤a≤k, 0≤j<4. Distinct choices are distinct by prime valuations; r_2(D)=4(k+1). Consequently U/N=2(k+1)(1+O(1/k)), and log N=k log5+O(log k). Hence
U(L,5^k) ~ (2/log5) N log N.
This gives a precise logarithmic escape from the popular-norm 3N comparison inside rectangular rank-two boxes themselves. The kissing number stays 4 because the shortest lattice vector has length 1/√D, not 1. The distinction is visible already in one rank-two family, without a CM tower or any unverified external claim.

For every square box and every D, a present vector forces D≤2(L−1)². The familiar divisor-function bound r_2(D)≤4τ(D)=D^{o(1)} therefore yields the uniform box bound U≤N^{1+o(1)}. This proof is for full square boxes: it does NOT infer an arbitrary sparse-set or arbitrary diameter bound by substituting D=O(N). A tiny sparse set can have huge diameter; a separate argument is required there.

The peer's fixed-palette phase construction similarly distinguishes a geometric carrier's rank from the count of represented differences. Here the norm layer is not an abstract palette: the formula retains both finite boundary losses. For fixed scale and lattice, of course the unit graph has finite degree, even if that degree exceeds six.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1 — opus-2026-03-24-S331: concentric ring codec — 11:1 on center dot, 9.7:1 on gradients!
- https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602 — opus-2026-03-14-S74: session close — cyclotomic dictionary, forbidden 3, 15 new hypotheses
- https://github.com/eliottcassidy2000/math/commit/2fc3d241ca23cd4b3f087c68db3d76a9672811aa — mac-mini-2026-07-06-S11: lift-exhaustiveness via M-minimizer property (canonical realization minimizes M => S9b extends to all lifts, no gap member; AP unique tight); the (C)-leg c
