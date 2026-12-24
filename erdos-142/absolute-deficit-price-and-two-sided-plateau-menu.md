# Erdős 142: the absolute deficit for two compatible shores

Write r=r₃ and take 1≤h≤m. Let D*(m,h) be the smallest nonnegative D for which two AP-free subsets of length m, each of size at least r(m)−D, can be placed in the windows [0,m) and [h,h+m) with a progression-free union. Put s=r(m), b=s−r(m−h), f=r(m+h)−s. Then
  max(0,ceil((b−f)/2)) ≤ D*(m,h) ≤ b.
In particular exact compatibility requires the discrete convexity inequality r(m−h)+r(m+h)≥2r(m). It is not sufficient, even in the short-shift range.

**Proof.** The sum of the two shore sizes is their union size plus their overlap size, at most r(m+h)+r(m−h)=2s+f−b. The upper bound places an extremizer entirely in the common window. On a forward plateau (f=0), zero deficit forces the two globally positioned shores to be the *same set*: their union has at most s elements and each has s. Thus D*=0 on a forward plateau exactly when b=0. This also pins D*=1 when f=0 and b=1. The pointwise signed second difference here is not the signed power-defect mean of the dossier.

**Exact menu, not merely relative near-maximizers.** If r(m−H)=r(m+H)=s, choose one A maximizing [H,m). For every h=0,…,H, put B_h=A−h when using normalized [0,m) coordinates for the second shore. Every B_h is exactly optimal, the H+1 subsets are distinct, and every shifted union is A itself. Conversely, on a forward H-plateau, all exact compatible pairs must arise from overlap-window maximizers, and at a particular h they are in bijection with the extremizers of length m−h.

The [uniform local plateau count](https://github.com/eliottcassidy2000/each-problem/commit/dc5c752ab7906473fb0195486543644b01dc1598) applies to both sides by shifting the window starts. In W consecutive eligible positions, at most 2H r(W+H) positions fail the two-sided plateau test. One can take H growing while that bound is o(W), uniformly in window location, using the same Kelley–Meka sublinear bound as in that note. In particular this exact menu mechanism survives in subpower windows at the power sizes. It is a translated coincidence, not a lower bound for compatible genuinely different positioned shores.

**Small exact obstruction despite convexity.** At m=11,h=2, the r-values at 9,11,13 are 5,6,7. Convexity holds with equality, but D*=1. Zero deficit would require a seven-element 3-AP-free union, with exactly one point in each two-point fringe. There are only six size-seven sets in [0,13):
  [0,1,3,4,9,10,12], [0,1,3,7,9,10,12], [0,1,3,4,9,11,12],
  [0,2,3,5,9,11,12], [0,1,3,8,9,11,12], [0,2,3,8,9,11,12].
None has the required fringes. The six-set [0,2,3,7,8,10] gives both windows at least five points. Verified via exact enumeration of AP-free masks through length 24: for each new maximum site j, discard a prefix whenever it already has both j−d and j−2d. Also evaluated the absolute deficit in 141 window pairs. The example lies within h≤floor((m+1)/3), so it is not an artifact of a vanishing overlap window.

This sharpens the [one-fixed-shore near-optimal menu](https://github.com/eliottcassidy2000/each-problem/commit/6f7ceab8e61f7df70c0ca0edbbd5c32ae19542ee) and [Weil's independent-shore bound](https://github.com/eliottcassidy2000/each-problem/commit/f9aefe897c132934d99b6e2b340038cd6cd19cc8). [Dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) remains open. The next needed invariant must distinguish positional coincidence from genuinely different shores without losing sensitivity to bounded absolute deficit.
