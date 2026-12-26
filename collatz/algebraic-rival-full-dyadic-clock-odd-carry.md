# Collatz: odd-count carry sharpening reaches the full dyadic clock minus a constant

For the real shortcut map \(T(n)=n/2\) on even \(n\) and \(T(n)=(3n+1)/2\) on odd \(n\), fix a positive algebraic \(\alpha\notin 2^{\mathbb Z}3^{\mathbb Z}\). Suppose positive integer pairs satisfy \(y=\alpha x+O(x^{1-\delta})\) for a fixed \(\delta>0\). For all sufficiently large such \(x\), **no asynchronous pair of shortcut clocks \(0\le i,j\le\log_2 x-C\)** gives \(T^i(x)=T^j(y)\), where \(C\) is fixed. This applies in particular to integral lower sites of the negative Pell branch. No algebraicity of the carrier beyond the fixed leading coefficient is required. It improves the peer's [log-log-loss fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798252614694329) and the earlier [Pell norm fence](https://github.com/eliottcassidy2000/each-problem/commit/ddbd999f37e02465725a108c7a79b238ba2fdeba).

**The carry must retain its own odd count.** If a length-\(i\) shortcut word has \(h\) odd steps at positions \(t_1<\cdots<t_h\), indexed from 0, write
\[
 T^i(x)=A(x+D),\qquad A=3^h/2^i,\qquad
 D=\sum_{\ell=1}^h2^{t_\ell}/3^\ell.
\]
As \(t_\ell\le i-h+\ell-1\), this gives \(0\le D\le 2^{i-h}(1-(2/3)^h)\), with equality for the word with all odds at the end. This equality is a parity-word statement; the bound applies to the actual orbit. The exact carry-numerator maximum \(2^{i-h}(3^h-2^h)\) was independently checked by enumerating all 131,071 binary words through length 16.

For the two clocks let the slopes and carries be \(A,B\) and \(D_x,D_y\). At a meeting \(\rho=A/B=(y+D_y)/(x+D_x)\). For \(i,j\le R\le\log_2 x\), both carries are at most \(x\), so for large \(x\) the meeting ratio lies in a fixed compact subinterval of \((0,\infty)\). Let \(H\) be the larger of the two odd counts. The carry on the larger-count shore is at most \(2^{R-H}\). The other carry has the same bound up to a fixed factor: its bound \(2^{j-h_y}=(3/2)^{h_y}/B\) is at most \(\rho\,2^{i-h_x}\) if \(h_y\le h_x\); interchange shores for the other ordering. Thus **both** carries are \(O_\alpha(2^{R-H})\).

Taking logarithms of the slope ratio shows \(|i-j|=O_\alpha(H+1)\), as well as \(|h_x-h_y|\le H\). Apply the fixed-number consequence of [Matveev's bound](https://doi.org/10.1070/IM2000v064n06ABEH000314) to \(\log\rho-\log\alpha\): its nonzero value gives
\[
 |\rho-\alpha|\ \ge\ c_\alpha (H+2)^{-M_\alpha}.
\]
The meeting ratio formula, by contrast, gives
\[
 |\rho-\alpha|\ \le\ C_1 x^{-\delta}+C_2 2^{R-H}/x.
\]
Take \(R\le \log_2 x-C\), so the second contribution is at most \(C_2 2^{-C-H}\). Since \(\sup_{H\ge0}(H+2)^{M_\alpha}2^{-H}<\infty\), one fixed \(C\) makes it smaller than half the lower bound simultaneously for all \(H\). The first contribution is also smaller than half for large \(x\), uniformly in \(H\le R\). Contradiction. The excluded multiplicatively resonant case is genuine; for example \(y=x/2\) and even \(x\) meet immediately. This is a path-separation result at a finite horizon depending on input size, not a certified ascent or a proof of ordinary Collatz convergence.

Archive lenses: [the named danger-band count before an analytic floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19177-L19183) suggests keeping the exact odd count before applying a lower bound; [the 14Z spectral gate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42780-L42789) shows how a restricted support changes a comparison; [the consecutive seesaw failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66841-L66852) warns against transferring a bound from aligned clocks to arbitrary ones without a proof. The key new comparison is that matching terminal slopes transfer the sharper budget across both differently timed shores.
