# Conditional D3-only harmonic birth cutoff (no A7 arrival lower bound needed)

The public Principia Part IV D2 fixed-odd-depth upper count, audited from its source proof by Arithmetic Bridges, states in its first half that the sum of gains of legal strict-visit binary histories with exactly j odd letters is bounded by an absolute constant (reported bound 2^26), using D3/V6 ternary L1 variation. The separate A7 arrival lower bound is not needed here. D3 is paper-derived from upstream formal Fourier input, not itself independently Lean-kernel-checked; see the [primary Part IV paper](https://www.principia-math.com/api/ws/files/cb692817b6eae4ab735f43a928c61d0d#page=8). This proof explicitly takes that fixed-depth upper theorem as a hypothesis.

For our suffix-record reverse words of 7/4 paid returns, completed suffixes have K_j>=7j/4. Encode each inverse odd exponent k by k−1 zero letters then a one. At every completed block the strict-visit debt is K−θ j, θ=log₂3, so it is at least (1−4θ/7)K>K/32. Intermediate zeros preserve the strict inequality (except the empty initial prefix). Thus the fixed-depth D2 count applies to all these named actual legal words if its source hypotheses hold. With lambda=3/2^(7/4), every such depth-j record gain G<=lambda^j.

Consequently at target s>=3 the number of legal record words with G>=t satisfies
\[
N_s(t)\le C_0\,t^{-1}(1+\log(1/t)/\log(1/\lambda))
=O(t^{-1}(1+\log(1/t)))
\]
uniformly for 0<t<=1: each depth's gain sum is bounded and there are only O(1+log(1/t)) depths with lambda^j>=t. This log-loss bound uses no A7. The [exact offset theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08) gives G<=s/u<=G/(1−c0/s), c0<3, for distinct physical odd record ancestors u of s. Hence the same type of bound holds for s/u, and in particular
\[
\#\{u\le X:\sigma(u)=s\}
 \ll (X/s)(1+\log^+(X/s)).
\]
Here σ is the physical no-return terminal, not a target residue chosen independently. The root itself costs one. Truncating layer-cake at 1/M for a finite bank of M ancestors gives total reciprocal cost O((1+(\log M)^2)/s). By the unconditional seed saving #S∩[1,Y] = O(Y^(1−γ)), γ≈.0147678, this already certifies summability for actual odd ancestors u<=s exp(s^δ) for any δ<γ/2, without the stronger A7 weak-L1 hypothesis.

## Apply directly to the semantic birth ledger

For an actual birth at m>=1 (as defined in the [exact equivalence](https://github.com/eliottcassidy2000/each-problem/commit/c73997af9922d53bc25f338ec2bc98dd73929405)), one of m and 3m+2 is nonconvergent. Choose that bad arm w (f(w)=0), normalize w=2^e u with u odd, and assign its actual 7/4 no-return terminal s=σ(u). Each literal bad arm w is used by at most two m (w=m or w=3m+2); 1/m<=5/w. In shell X<=m<2X the chosen w lies between X and 6X+2. For any s, the number of its possible actual full arms up to 6X+2 is bounded by summing the odd-ancestor estimate at (6X+2)/2^e over e. The geometric sum gives O(X/s·(1+log X)), independent of the seed and shell. There is no multiplication of independent average estimates.

Let k=floor(log₂ X), and retain only births in that shell whose chosen actual terminal satisfies s>=k^β. Their total first-power charge is then
\[
O(k)\sum_{s\in S,\ s\ge k^\beta}s^{-1}
=O(k^{1-\beta\gamma}).
\]
It is summable over all dyadic shells whenever βγ>2 (e.g. β=136 at original 7/4). Thus, **conditional only on the cited fixed-depth D2 upper theorem**, the remaining unsolved birth bank can be restricted to bad arms with actual no-return terminal smaller than a fixed power of their logarithmic source shell. With A7/full weak-L1 the analogous argument removes the log loss and only βγ>1 is needed. This matches the separate peer high-root cutoffs but explicitly separates the two source premises.

The prior two-first-mark and log-log diagonal compression can be imposed on the remaining actual births without assuming that their first paid return exists: the canonical owner is obtained by completed decreasing returns until no further return. No theorem here proves the small-owner bank summable or independently establishes the D3/A7 paper premises. In particular we do not report a Lean proof of Collatz.
