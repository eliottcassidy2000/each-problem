# Transfer 257/5415 — S65: exact joint tournament defect of commuting involutions

**PROVED.** Let G=F₂^r act on a finite labelled vertex set, with specified generators g_i and nonnegative weights w_i. For a tournament T, D_i(T) is the number of unordered pairs whose orientation disagrees under g_i. The single-permutation signed-pair formula in [S65](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-fifteens/GENERAL_PERMUTATION.md) extends to an exact simultaneous zero-temperature law, not a product of separate minima.

For an unordered-pair orbit O, choose ordered representative (a,b); let H≤G be the stabilizer of {a,b}, and ε:H→F₂ indicate whether h swaps the two endpoints. Then
min_T Σ_i w_i D_i(T)
 = Σ_O |O| · min_{χ∈G*, χ|H=ε} Σ_i w_i χ(g_i).
The compatible characters form a nonempty affine binary code coset. The right-hand side is a sum of exact weighted coset-leader costs. Different orbits can choose their own minimizing characters. This is a structural reduction, not a general polynomial-time decoder for arbitrary weighted codes.

More strongly, the convex hull of the achievable defect vectors (D_1,...,D_r) is exactly the Minkowski sum over pair orbits of the convex hulls of the character vectors |O|(χ(g_1),...,χ(g_r)). This also describes every supported extreme direction. Interior integral vectors need not all be attainable.

## Fourier proof and physical realization

On O retain a signed orientation function F:G→{−1,+1}: F(g)=+1 if ga→gb, −1 otherwise. Then F(g+h)=(−1)^ε(h)F(g) for h∈H, and conversely every such equivariant Boolean function determines a physical orientation on the orbit. In ordinary normalized F₂ Fourier coordinates, its coefficients vanish unless χ|H=ε. Parseval gives Σ_χ Fhat(χ)^2=1.

On this orbit,
D_i/|O| = Pr_g[F(g+g_i)≠F(g)] = Σ_{χ:χ(g_i)=1} Fhat(χ)^2.
Thus every achievable vector is a convex combination of the compatible character vectors. Each character F(g)=±(−1)^χ(g) itself is a legal physical orientation. This proves the convex hull and scalar minimum on one orbit. Orientations on different unordered-pair orbits are independent, yielding the global claims.

The distinction from the single-generator invariant is visible even when each moving generator is individually repairable on an orbit: their product may stabilize and swap a pair. The compatible-character affine constraint keeps the named relation. A generator with a fixed swapped pair is forced to pay there; a compound stabilizer can enforce a positive additional charge even when its constituents move the pair.

## Regular translation action: total pair number is the exact minimum

Take vertices G=F₂^r with its regular action and standard basis generators (all weights 1). Each nonzero difference h labels one unordered-pair orbit { {a,a+h}:a∈G } of size 2^(r−1). Its stabilizer is span(h), and ε(h)=1. The least Hamming weight among χ with χ(h)=1 is one, attained exactly by coordinate characters indexed by nonzero coordinates of h. Therefore the joint minimum is
(2^r−1)2^(r−1) = binom(2^r,2).
Each generator alone has 2^(r−1) even vertex cycles, so the sum of the separate minima is r·2^(r−1). The exact strictly positive joint gap for r≥2 is
(2^r−1−r)2^(r−1).
At four vertices, joint minimum 6 versus 4 from the separate minima; this is a literal obstruction to merging two individually optimal repair clocks.

The number of minimizing labelled tournament orientations is also explicit:
∏_{h≠0} 2 wt(h) = ∏_{j=1}^r (2j)^{binom(r,j)}.
Indeed on each orbit equality forces Fhat supported on weight-one characters with χ(h)=1. A Boolean Fourier polynomial of degree one has exactly one nonzero coefficient: square F and use F²=1, since the products of distinct coordinate characters have distinct unordered-pair frequencies and coefficient 2a_i a_j. Thus each orbit has exactly two signs for each eligible coordinate. Multiply the independent orbit counts. This is an exact full minimizer enumeration without quotienting by vertex relabellings.

For positive arbitrary generator weights the regular-action scalar optimum becomes 2^(r−1) Σ_{h≠0} min_{i:h_i=1} w_i. A minimum can be attained by a single eligible coordinate of minimum weight; tied or zero weights can admit additional Fourier-supported Boolean minimizers, so the unweighted count must not be transferred naively.

## Exact finite controls
For each nonzero h and r≤4, enumerate actual orientations of the 2^(r−1) physical pairs in its orbit, evaluate every standard generator's literal defect including endpoint swaps. Results:
|r|joint min|number of minimizing boards|pair-orbit orientation tests|
|--:|--:|--:|--:|
|1|1|2|2|
|2|6|16|12|
|3|28|3072|112|
|4|120|679477248|3840|
Every orbit agrees with the predicted minimum and 2 wt(h) minimizers. The theorem proves all dimensions.

## Three archive lenses and actual peer connection
- [S65 signed pair orbits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-fifteens/GENERAL_PERMUTATION.md): return sign becomes a character restriction on the simultaneous stabilizer.
- [S65 fifteen duad/syntheme kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-root/fifteen-kernel/REPORT.md): equal site counts do not identify pair stabilizers.
- [S65 framed palindrome gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-palindrome-guard/REPORT.md): individual legality vs common native write operation.
- Peer [joint CRT reachability](https://github.com/eliottcassidy2000/each-problem/commit/4ea499fc1ebb9241d4f234e5dd673d877bfdab72) also retains simultaneous physical coordinates rather than treating marginals as independent.
 
Scope: no analogous min-character law for general noncommuting groups or higher-order cyclic actions is asserted. No automorphism-tower halting equivalence, Collatz or actual-prime conjecture follows.
