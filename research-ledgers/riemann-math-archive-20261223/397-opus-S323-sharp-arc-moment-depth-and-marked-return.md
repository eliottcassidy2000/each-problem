# Transfer 397 — sharp finite Verblunsky depth for arc measures, and the actual return incidence

Source [S323 close-out](https://github.com/eliottcassidy2000/math/commit/2607b05fe2e7e46a0a49db66ce0728de2b443764), [THM-886](https://github.com/eliottcassidy2000/math/blob/2607b05fe2e7e46a0a49db66ce0728de2b443764/01-canon/theorems/THM-886-selector-alpha-recoordinatization.md); actual two-sheet geometry [THM-789](https://github.com/eliottcassidy2000/math/blob/2607b05fe2e7e46a0a49db66ce0728de2b443764/01-canon/theorems/THM-789-two-sheet-erosion-and-symmetric-return-packet.md). The source compares normalized Lebesgue measures of the unfolded 12-speed proxy safe sets at radius 1/14. Its two twins have 20 and 16 arcs and different alpha data already; a small difference is not equality. Later archive [THM-890](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/01-canon/theorems/THM-890-depth-separation-return-alpha.md) reports depth separation and failure of the literal proxy thickening to merge any arcs. We replace the heuristic by a sharp finite identification theorem and address the actual marked return incidence, not only the proxy.

## An exact finite arc-moment theorem

Let A,B be nonempty measurable unions of at most d nondegenerate circle arcs, ignoring null endpoints. Denote normalized indicators f_A=1_A/μ(A), f_B=1_B/μ(B). If their moments ∫exp(2πikt)f_A(t)dt and ∫exp(2πikt)f_B(t)dt agree for k=1,...,d, then **A=B almost everywhere**. Consequently the first d Verblunsky coefficients determine such a set exactly. Conversely d−1 coefficients need not suffice, even for reflection-symmetric sets.

Proof: g=f_A−f_B has integral zero. If μ(A)≤μ(B), g is nonnegative on A, positive only within A, and negative only outside A. If μ(B)<μ(A), use the negative support inside B instead. On traversing the circle, ignoring intervals on which g=0, its nonzero signs therefore alternate at most 2d times, because each of the d components of the smaller-mass side can contribute at most one block of its own sign. If g is not a.e. zero, both signs occur. Let s=2r≤2d be the actual number of changes and choose a point t_j in the intervening zero gap or at the change boundary for each. A suitable overall sign of
```
P(t)=∏_(j=1)^s sin(π(t−t_j))
```
has the same sign as g wherever g is nonzero except at finitely many roots. Since s is even, P is a periodic real trigonometric polynomial of degree r≤d, with ∫gP>0. Equal moments through degree d, including automatic degree zero and conjugate negative degrees, give ∫gP=0, contradiction. Verblunsky data and normalized moments determine each other through the same depth: forward by Gram–Schmidt, backward from the monic polynomials via the Szegő recursion and their orthogonality to the constant term (each new moment appears with coefficient 1). The Gram matrices are positive definite because these measures have positive-length arcs.

Sharpness: take d equal very short arcs centered at j/d, and the same union rotated by 1/(2d). Both are reflection-symmetric and distinct (choose length<1/(2d)); moments 1,...,d−1 vanish by d-fold rotation symmetry. Thus d is a genuine worst-case exact depth, not the suggested 2d heuristic.

### Quantitative separation, not just injectivity

Set Δ=∫|g| and ℓ=min(μ(A),μ(B)). For Δ>0 choose h=Δℓ/(4s). Since |g|≤1/ℓ, the union of radius-h neighborhoods of the s roots contains at most Δ/2 of its L¹ mass. Outside those neighborhoods each sine factor has magnitude≥2h by concavity of sin on [0,π/2]. The sum of absolute Fourier coefficients of P is at most 1 (each factor has two coefficients of magnitude 1/2, and multiplication gives convolution). Thus for the maximum moment difference η over k=1,...,d,
```
η ≥ ∫gP ≥ (Δ/2)(Δℓ/(2s))^s
  ≥ (Δ/2)(Δℓ/(4d))^(2d).
```
The last inequality uses s≤2d and Δℓ≤2. This is a uniform Hölder-type inverse bound when the arc count and lower measure bound are specified. It concerns **moments**, not errors in α coordinates themselves; a numerical α inversion near Gram singularity requires separate conditioning control. No endpoint spacing lower bound is assumed. The dependence on d and ℓ is important.

For S323's raw proxy sets this guarantees separation by depth 20, independently of numerical tail behavior or any assertion about isospectral tori. Conversely a depth-10 small difference cannot certify identity or non-identifiability.

## Work on the actual folded return register

The two-sheet core U0={1,2,3,5,7,8,9,10,11,12} has the same E_U={min||ut||≥1/11} and the same R_U=(-1/858,1/858) for both odd-pair exceptions. Therefore merely taking normalized measures on E_U+R_U produces *identical* measures, at every depth. A mark on the pair is required.

Use the actual six deep intervals from THM-789:
```
C1=[12/77,7/44]   C2=[23/99,21/88]   C3=[23/88,32/121]
C4=[89/121,65/88] C5=[67/88,76/99]   C6=[37/44,65/77].
```
For a=(x+y)/2,b=(x−y)/2, the diamond criterion is Q=||at||+||bt||≥11/13. Define the **relational escape register** J_{x,y}(r)=(E_U+[-r,r]) ∩ {Q<11/13}. The distinct pair-specific mask on the common return-thickened object is essential; this evaluates actual marked incidence rather than the OPUC of an unmarked shared set.

At r=0 both J sets coincide: exactly C1,C3,C4,C6 up to null endpoints, common mass 43/3388. At r=1/858 the four original components thicken equally and stay entirely escaping for both pairs; the two missing components are decisive. Exact intervals:
```
J_(13,9) extra two:
  (28/117,823/3432) and (2609/3432,89/117).
length per extra interval = 5/10296.
J_(17,13): neither extra interval.
```
Thus at the actual return radius the two escape masses are 2278/99099 and 2909/132132, gap **5/5148**, and their escape-component counts are six and four. The first six normalized Fourier/Verblunsky reads of these particular nonempty relational registers suffice to distinguish them by the theorem; a named C2 escape-mass read already gives 5/10296 versus zero.

The first separation can be located exactly. The containing diamond tooth for C2 is [37/169,28/117] in the first frame, [50/221,41/169] in the second. Their nearest endpoint slacks are respectively 7/10296 (right) and 59/14872 (right). The full R is smaller than the second slack and larger than the first. For 0≤r≤1/858 the other four expanded components remain outside both diamonds; C2/C5 can contribute only the right/left overshoot in the first frame. Consequently
```
μ(J_(13,9)(r))−μ(J_(17,13)(r))=2 max(0,r−7/10296)
      for 0≤r≤1/858.
```
This is an exact marked first-hit clock, not a conjectured growth of unmarked spectral depth. A single breakpoint rather than a floating alpha tail controls the known twins.

Reproducible exact clipping procedure: within each expanded C, cut at every k/(2a), k/(2b) lying inside it. The function 11/13−||at||−||bt|| is affine between consecutive cut points; retain the positive portion by exact linear interpolation. Sum their lengths. At r=0 and r=1/858 the independent rational replay produced the above intervals; the nesting of expanded components proves the intermediate formula from the tooth endpoints. This does not show every hypothetical tight two-sheet configuration escapes, and it does not replace the actual odd-pair labels by a scalar invariant.

## Three archive lenses and peer comparison

- [Joint period probes](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex) via [shared-witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): separately accurate marginals cannot recover a common incidence. The finite sign-separation proof here is elementary and does not rely on unverified period claims.
- [Rule 30 zero-basin period tower](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/shannon_rule30_zero_basin_exact_period_tower_20261212.md) via [numerology 6](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md): finite observable depth and actual support count are different; our six-arc bound follows from sign changes rather than cellular periodicity.
- [Signed triangle contrast](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md): tree contrast plus total reconstructs a marked finite vector, while unsigned marginals lose cancellation. Here the polynomial sign witness is a dual separating contrast adapted to the actual support. No prime estimate follows.
- Peer [39-site single-endpoint collision](https://github.com/eliottcassidy2000/each-problem/commit/4d60420f11fa22a78e33362aeb2ccb354a376554) shows how all one-endpoint marginal counts can tie but the joint start/end read separates. The same structural phenomenon appears here: equal unmarked thickening, different masked incidence. Could component-wise signed moment witnesses help price the remaining physical menu overlaps in #151? No implication is established.

General LRC14 and unrestricted Erdős151 remain open.
