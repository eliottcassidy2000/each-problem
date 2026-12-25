# Erdős #142 ranked gaps: one separator gives a quadratic dual bound

In the [finite-horizon cycle-mean construction](https://github.com/eliottcassidy2000/each-problem/commit/edb3c6e921814b96452e440494dd5711d129a102), let \(R\) be the maximum tested half-length, \(K=R(R+1)+1\) the wildcard price, and \(\mu_R=p/q\) the exact rational cycle minimum in lowest terms. The graph is exponential in \(R\), but a convenient shortest-path dual has scaled oscillation at most \(R(R+1)-\mu_R\), independent of the state count and of \(q\).

## One separator

Let \(w\) be any legal word in the relaxed alphabet, of length \(m\) and total weight \(W\). Repeat \(w*\) on a periodic circle of length a multiple of \(m+1\) greater than \(2R\). A tested window crossing the seam sees a star, so all fully determined windows are valid. Replace stars one at a time. There are at most \(R(R+1)\) newly determined windows at a site and each forbids at most one integer, so a value at most \(R(R+1)\) always works. The old stars inside \(w\) need not increase their cost; the inserted seam star now costs at most \(K-1\). The repaired periodic word gives
\[
 W\ge (m+1)\mu_R-(K-1).
\]
This also applies to clipped words of graph edges, regardless of the graph's initial memory. For the ordinary ranked minima it gives \(L_m\ge(m+1)\mu_R-(K-1)\). Consequently the [literal separated-point transfer](https://github.com/0thernes/erdos-142-frontier-dossier/blob/f3efc06f6585cb3b85fdb561535009dcada9163b/lab/orbit_transfer/Packing.tex) proves
\[
 r_3\big(mn+\lceil(m+1)\mu_R-(K-1)\rceil\big)\le m\,r_3(n)
\]
whenever the length is positive. The rounding uses integrality of \(L_m\); the argument gives no estimate of how rapidly \(\mu_R\) approaches the all-width \(\sigma\).

## A short dual color bank

Use edge weights \(q\,w(e)-p\) and shortest-path distances \(P\) from a zero-cost auxiliary source. The separator inequality on every path implies \(P\ge-q(K-1-\mu_R)\), and the auxiliary source gives \(P\le0\). On a string of \(Q-1\) tight edges of an actual word, cumulative gaps obey \(X_j-\mu_Rj=(P(v_j)-P(v_0))/q\) for \(0\le j<Q\). Partition the potential interval after scaling into half-open bins of width \(1/2\); at most
\[
 h=\lfloor2(K-1-\mu_R)\rfloor+1
\]
bins are needed. Three equally spaced ranks in the same bin have an integral second difference of magnitude strictly less than one, so it vanishes. This recreates the forbidden additive square without requiring *exactly equal* potentials.

Choose any \(Q\) with \(h r_3(Q)<Q\). At any later cutoff \(S\ge\max(R,\lfloor(Q-1)/2\rfloor)\), every \(Q-1\) consecutive edges of an actual valid path pay at least one integer slack, and \(\mu_S\ge\mu_R+1/(q(Q-1))\) by telescoping. The number of defect colors is now quadratic, though the inverse \(r_3\) threshold itself may still be very large. Neither signed mean nor the fixed-length asymptotic follows.
