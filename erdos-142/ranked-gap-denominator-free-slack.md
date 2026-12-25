# Erdős #142: denominator-free payment for the ranked-gap dual

This continues the [one-separator bound](https://github.com/eliottcassidy2000/each-problem/commit/a5aad86f3e01dfe62ead56b84ca4653fdc6b215d). The earlier lower bound required one integer slack unit and hence paid an inverse cycle-mean denominator. Instead, charge accumulated **real** slack even when no edge is tight.

Let \(P\) be the shortest-path potential in actual gap units on the horizon-\(R\) clipping graph, let \(B=\max P-\min P\), and let \(\mu_R\) be its minimum cycle mean. One may use the bound \(B\le R(R+1)-\mu_R\). If \(S\ge R\) and \(3\le Q\le 2S+2\), put
\[
 D_Q=\left(\frac{\lceil Q/r_3(Q)\rceil-1}{2}-B\right)_+ .
\]
Every \(S\)-legal continuation of \(Q-1\) steps along the \(R\)-graph pays at least \(D_Q\). Consequently,
\[
 \mu_S\ \ge\ \mu_R+\max_{3\le Q\le 2S+2}\frac{D_Q}{Q-1}.
\]
In particular, as soon as \(Q>(\lceil 2B\rceil+1)r_3(Q)\), the payment is at least \(1/2\), not \(1/q\) for a denominator \(q\). No common denominator of the potentials is needed. The same proof works for any dual-feasible slope \(\lambda\) and bounded real potential \(P\); the conclusion then has \(\lambda\) in place of \(\mu_R\) on the right.

**Proof.** For the actual gap \(g_i\) between states \(v_{i-1},v_i\), the real reduced cost is \(s_i=g_i-\mu_R+P(v_{i-1})-P(v_i)\ge0\); clipping only reduces the gap weight used to construct the potential. Write \(X_j=\sum_{i=1}^j g_i\) and \(A_j=\sum_{i=1}^j s_i\). For \(0\le j<Q\),
\[
 Y_j=X_j-\mu_R j=P(v_j)-P(v_0)+A_j .
\]
As \(A_j\) increases from zero to \(D=\sum_{i=1}^{Q-1}s_i\), the \(Y_j\) fit in an interval of length \(B+D\). Partition it into \(\lfloor 2(B+D)\rfloor+1\) half-open bins of width \(1/2\), starting at its lower endpoint. Each bin's ranks are 3-AP-free: three equally spaced ranks in a bin would have \(|Y_i-2Y_{i+d}+Y_{i+2d}|<1\). The linear term cancels, so this is an integer and must be zero. The corresponding half-length is at most \(\lfloor(Q-1)/2\rfloor\le S\), a contradiction. Thus \(Q\le r_3(Q)(\lfloor2(B+D)\rfloor+1)\), giving the asserted per-window cost. Sum over consecutive blocks on a periodically rooted \(S\)-minimizer, or average a single window over all phases. The potential telescopes in the mean.

If there is no supplied starting graph state, discard the first \(2R-1\) gaps as memory. For any unrestricted additive-square-free word of \(m\ge 2R-1\) gaps this also gives the literal bound
\[
 L_m\ge\mu_R(m-2R+1)-B+
 \left\lfloor\frac{m-2R+1}{Q-1}\right\rfloor D_Q .
\]
It can be combined by maximum with the one-separator bound; the improvement is useful for sufficiently long rank. The [separated-point transfer](https://github.com/0thernes/erdos-142-frontier-dossier/blob/f3efc06f6585cb3b85fdb561535009dcada9163b/lab/orbit_transfer/Packing.tex) carries the rounded bound into a physical packing window. This is not a signed-mean bound or the fixed-length asymptotic.

Archive comparisons: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) motivates cancelling the linear drift at three named ranks; [cellwise Farey decomposition](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) suggests a bin calculation before summation; [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) separates the support used by a certificate from its aggregate weight. In contrast to the [reflection fiber argument](https://github.com/eliottcassidy2000/each-problem/commit/45e1e9309e97848b67a90f92b9def7099472dcf5), the AP-free sets in this bound live on the rank axis, not in a compressed physical bin.
