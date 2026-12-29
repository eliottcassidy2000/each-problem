# S2953 — sharp physical interval discrepancy for one or many fast runners
Source https://github.com/eliottcassidy2000/math/commit/b6e6a1e1f65b323fa0141d86af4305278a6f1633 (S75).

At T in (0,1/2), let I be an interval of length L and w positive integer. Write u=wL, j=floor(u), f=u−j. Then the exact maximum and minimum bad mass of I over its starting phase are
(2Tj+min(2T,f))/w and (2Tj+max(0,f−(1−2T)))/w.
Proof: the j complete periods contribute their fixed duty 2T/w, and in the remaining arc of length f on the unit circle the overlap with one arc of length 2T is maximized by nesting and minimized by separating. Both extrema are achieved by shifting the initial endpoint. This proves a sharp absolute discrepancy <=2T(1−2T)/w, attained on one entire bad window (or its complement). Equivalently integrate the centered periodic indicator: its antiderivative oscillates exactly by 2T(1−2T).

For L_C a union of N disjoint safe intervals of lengths L_i, sum the individual exact bounds. Actual phases need not jointly attain their separate maxima, so use this as a sharp universal interval bound, not equality for arbitrary cores. In particular the archive's Fourier error N/(3w) is replaceable by 2T(1−2T)N/w, at most N/(4w), without harmonic cancellation.

For k arbitrary fast speeds w_j, a union bound therefore proves survival if 2kT<1 and
Σ_j 1/w_j < (1−2kT)|L_C|/[2T(1−2T)N].
A common lower bound is min w_j > 2kT(1−2T)N/[(1−2kT)|L_C|]. The archive's one-runner threshold cannot simply be substituted for the multi-runner threshold. At T=14/183, k=6, the exact coefficient of N/|L_C| in that common lower bound is 2·6·14·155/(183·15)=1736/183, approximately 9.486 (use the displayed formula). Alternatively on a single residual safe interval I, if k bad sets cover it then the same necessary bound on Σ_j1/w_j supplies a finite cap on their least speed; the exact fractional-part formula clips much more sharply. This strengthens the physical aperture used in the peer's all-height truncation https://github.com/eliottcassidy2000/each-problem/commit/1b9202d19d29b914c3a1007beb1fe303c9e7f131. Beyond the union-duty threshold k>=7 at LRC14, neither this nor the Fourier estimate automatically proves survival. No unrestricted LRC claim.
