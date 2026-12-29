# Corpus 73: cyclic switching registers, entropy spectrum, and the equivariant basis

Source: convo.md, passage 73, lines 39449–40036, SHA256 b4fe046a9d5f5eee5766ff7fc82fecee99cc11979f2e00e95fc33bd1be57644d. The passage discusses the 32×32 pentagon/pentagram board, reflection rails of the square-sum graph at 15, metagraph colors, and the conductor-11 quintic field. Here we extend the literal switching board; this is not a proof of Chan–Pak, factorial-triangular exhaustion, or an elliptic-curve rank claim.

## 1. Exact entropy for an arbitrary edge split
Let G be a connected simple graph on n vertices; choose a fixed orientation, use binary edge vectors recording reversals, and let C=im δ be its cut space, δf on uv=f(u)+f(v). The state of one switching coset with Fourier character χ of C is
`|z,χ> = |C|^(-1/2) Σ_{c∈C} χ(c)|z+c>`.
For a partition E=A⊔B, put c_A,c_B equal to the numbers of components of (V,A),(V,B), including isolates. **Every such state has a flat Schmidt spectrum of rank 2^(n+1−c_A−c_B).** The same exponent is its entropy in bits, at every Rényi order.

Proof: C_A=C∩F₂^A has dimension c_B−1, since δf vanishes on B iff f is constant on each B-component. Dually dim C_B=c_A−1. The cosets of C_A⊕C_B in C index the Schmidt blocks. In each block the two supports are Cartesian products; χ is multiplicative and hence factors into a product of local signs. Distinct blocks have disjoint A supports AND disjoint B supports: if two cuts agree on A modulo the A-only subspace, their difference belongs to C_A+C_B. Thus the normalized block vectors are orthogonal on both sides and each block has equal norm. Translation z just changes local coordinates. This is the standard linear-code Schmidt argument, here applied to the actual edge carriers.

Consequently maximal entropy n−1 holds precisely when both parts connect; neither mere size nor edge count is sufficient. Any collection of edge pieces reveals the full switching potential relative to a known base board iff its union is connected, with exactly 2^(c−1) indistinguishable potentials otherwise.

## 2. The complete cyclic entropy spectrum
For odd n=2m+1, label sites by Z/n. Edges split into m distance layers E_j={ {x,x+j} : x∈Z/n}, j=1,...,m. An unordered nontrivial rotation-invariant bipartition is uniquely represented by its nonempty set D of layers **not containing 1**. The other shore is connected. The D shore has gcd(n,D) components, since its reachable differences form the generated subgroup. Therefore
`S(D)=n−gcd(n,D)`.
The possible entropies are n−d for each proper divisor d>1 of n, and n−1 whenever at least one admissible D has gcd one (n≥5, choose D={2}). For d>1, the number of partitions of entropy n−d is
`N_d = Σ_{e|n/d} μ(e)(2^((n/(de)−1)/2)−1)`.
Indeed all nonempty sets whose steps are multiples of d are subsets of (n/d−1)/2 layers; Möbius inversion gives the exact gcd. The maximal-entropy count is `2^(m−1)−1−Σ_{1<d<n,d|n}N_d`. For prime n all nontrivial cyclic splits attain the maximum. Conversely for composite odd n some layer j=d>1 is disconnected, so not all splits are maximal. At n=5 the single unordered split is the pentagon/pentagram; at n=9 six are maximal and one has entropy 6; at n=15 the counts are 59 at entropy 14, 3 at 12, and 1 at 10. This gives an exact composite-size defect, with no numerical approximation.

## 3. Full rotation-equivariant Fourier basis, not merely equal counts
For K_n with n odd, use a rotation-invariant reference tournament (e.g. orient x→x+j for 1≤j≤m). Let ∂ be the vertex parity boundary on edge vectors, Z=ker ∂, U={f: Σf=0}⊂F₂^n. Then ∂δf=f on U (n odd). Hence F₂^E=Z⊕δU, canonically and equivariantly for the coordinate permutations under consideration. Each switching coset has a unique even-graph representative z∈Z. The characters are labeled by k∈U via χ_k(δf)=(-1)^(k·f); the dot product on U is nondegenerate because n is odd. The Fourier states
`2^(-(n−1)/2) Σ_{f∈U} (-1)^(k·f)|z+δf>`
form an orthonormal basis, and rotation sends labels (z,k) to their literal rotated labels without phases. The bijection (z,k)→z+δk is therefore rotation equivariant, unlike a generic comparison of equal cardinalities.

If a rotation has order h|n, it acts freely on vertices and edges: an edge could only be stabilized by a translation exchanging its endpoints, impossible for odd h. Its fixed edge space has dimension E/h and its fixed U has dimension n/h−1 (each orbit has odd size). The direct sum shows that the number of fixed switching cosets is
`F(h)=2^(n(n−1)/(2h)−n/h+1)`.
The number of fixed Fourier basis labels is exactly 2^(E/h), agreeing with the ordinary labeled tournament register. For exact rotation orbit length q|n, the number of switching coset orbits is `(1/q) Σ_{a|q} μ(q/a)F(n/a)`; the same formula with F(h)=2^(E/h) counts Fourier state orbits. This uses the actual equivariant section, not a fabricated identification with the critical-group representation. At n=5: four fixed cosets and twelve five-orbits; four fixed Fourier basis states and 204 five-orbits. Only the four rotation-invariant tournaments themselves are the canonical coset representatives fixed by full rotation. For the conductor-11 quintic Galois action of passage 73, Frobenius g and g³ both act as order-five rotations, so their fixed sets agree although the permutations of nonfixed labels differ. This cannot distinguish Chan–Pak's 13 and 41 roots by fixed-set counts alone.

## Archive roots and cross-thread comparison
- [S128c109 star quotient](https://github.com/eliottcassidy2000/math/commit/6b6c7e43cee4043169624bd9fd5257d06c31839c) distinguishes the marked base-path-relative star action from the isomorphism quotient; here we use the unrestricted cut space, not the restricted chord-action quotient.
- [S131 graphic-matroid shattering](https://github.com/eliottcassidy2000/math/commit/a71f5277b2bd7e1090b998e70cd3833fcd1096aa) identifies independent forest reads. The exact entropy now measures the overlap of two full read banks, including component losses beyond a spanning tree.
- [S83 hidden cyclic Galois orbit](https://github.com/eliottcassidy2000/math/commit/0b46ffc39f098eaf9009e3b1f2182a97fb6941b5) emphasizes generating named witnesses by a literal rotation; here the rotation action and all fixed strata are proved, without transferring the LRC conjecture.
- Gauss's [rooted Cayley obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1f5108ff3d744ba81f6dd83bb11ebaf370b947f0) and peer [critical-group fixed split](https://github.com/eliottcassidy2000/each-problem/commit/77ef7e2ba7fe99e7848988df825ac10cbc813588) warn that equal cardinality is not equivariance. Our odd-order binary cut/cycle complement gives an explicit equivariant map; it is neither an equivariant tree bijection nor a replacement for p-primary critical-module data.

## Replay
Independent BFS on every nonempty cyclic layer bank excluding layer 1 for odd n=3,...,21: 1013 cases, gcd and entropy component formula verified. Enumerated all 1024 edge vectors at n=5, selected 64 with parity boundary zero, and combined with 16 even vertex labels; exactly four fixed pairs under the vertex rotation. These tests illustrate the proofs, not an assumption of an all-order enumeration.

Next: the n-even cut/cycle radical obstructs the canonical section. Determine whether a rotation-invariant encoded basis can recover equivariance by adding a minimal marked register, and compare its fixed-state obstruction with the integral critical module. No claim about unrestricted Hamilton counts.
