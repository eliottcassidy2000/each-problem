# S175 audit: actual topology of the staircase-reflection double cover

2026-12-25 — chronological pass 104, reconciled index 905. Read [S175 two_sheeted_deep_s175.py L1–523](https://github.com/eliottcassidy2000/math/blob/3e6397780eea1406409fb94a60a0810ed2c7483b/04-computation/two_sheeted_deep_s175.py), especially its Riemann–Hurwitz and master-equation sections, with the earlier S164 staircase definition. The valid central-binomial fraction for a *marked arc flip* does not imply that score space is a two-sheeted surface cover. We construct the literal reflection quotient and compute its actual branch geometry.

## Exact coordinate model
For the binary staircase δ_{2m−1} (n=2m+1 in the archived reduced-grid convention), the number of cells is M=m(2m−1), with d=m diagonal cells under (i,j)↔(j,i), and r=m(m−1) swapped pairs. A grid-symmetric tiling chooses one bit per coordinate orbit; exactly 2^(d+r)=2^(m²) fixed binary vertices. This proves the numerical reflection count, without identifying evacuation tableaux or the entire score quotient.

Pass to the continuum X=[0,1]^M, with the same coordinate involution σ. For each swapped pair, its mean and difference split the linear action into +1 and −1. Thus the fixed subspace has dimension d+r=m²; the negated subspace has dimension r. Near any interior fixed point, the quotient is exactly
  R^(m²) × (R^r/{±1}) = R^(m²) × Cone(RP^(r−1)).
For m=1 the action is trivial. For m=2, r=2 and the normal quotient is the ordinary complex squaring local model, but the ambient dimension is six, not two. For m≥3, r≥6 and the normal link RP^(r−1) has nontrivial first homology Z/2 and many mod-two homology groups; it is not a sphere. In fact the local homology at a fixed interior point of the full quotient is obtained by suspending RP^(r−1) m² times, so it is not that of any manifold of dimension M. Thus the proposed genus formula has no literal topological interpretation for this natural realization.

## Global cover and its true invariant
Equivariant straight-line contraction to the cube center makes both X and X/σ contractible. The fixed locus is a contractible cube of dimension m², not a discrete collection of isolated branch points. Remove it. The complement X\Fix(σ) deformation retracts equivariantly onto a small round sphere in the negated subspace: in centered coordinates first shrink the positive-subspace component to zero (the pair-coordinate average stays in the cube); then radially normalize the nonzero negative component to a small radius within the cube. The same construction works on the closed cube including boundary because the line segments remain in the convex cube. Thus
  X\Fix ≃ S^(r−1),   (X\Fix)/σ ≃ RP^(r−1),
and the free double cover over the complement is the antipodal cover. For r=2 the fundamental group is Z with monodromy reduction mod2; for r≥3 it is Z/2 with its universal double cover. This is a genuine two-sheeted structure and a meaningful marked topological distinction. A closed score simplex is not the base of this cover.

In particular for m≥2, since the full quotient is contractible, the relative homology of (X/σ,(X\Fix)/σ) is the reduced homology of RP^(r−1) shifted by one. Over F₂ it has one generator in each degree 2,...,r, and none elsewhere. That is a branch-complement observable, not genus. For m=2 it is one relative H₂ class; at m=3 it has five classes. Over Z the torsion-bearing odd degrees of RP reappear in their shifted degrees.

## Exact face register
The ordinary cubical face polynomial is (2+t)^M (a coordinate is 0,1, or free). A face fixed *setwise* by σ contributes (2+t)^d(2+t²)^r: each swapped pair has both coordinates 0, both 1, or both free. Burnside gives the face-orbit polynomial
  [(2+t)^M+(2+t)^d(2+t²)^r]/2.
Do not treat these orbit counts as the individual cell numbers of a quotient CW structure: a setwise-fixed square has an internal diagonal as its pointwise fixed locus, of a different dimension. The fixed-locus cube has its own face polynomial (2+t)^(d+r). At t=0 the formula returns the familiar binary tiling orbit count (2^M+2^(m²))/2, retaining the branch mark exactly.

This explains how the archived square-root coefficient and reflection bit can be mathematically meaningful without implying Riemann–Hurwitz on a score simplex. The source's further identity "gap·f²·n→1/π" with gap=2/n is algebraically false (it equals 2f²→0), while the separate asserted τ f² limit merely uses the assigned time normalization. No new mixing-time or Hamilton extremal theorem is inferred.
