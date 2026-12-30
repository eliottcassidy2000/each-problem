# The coherent SO counterexample is a binary matroid critical-exponent problem

Source intake prompted by Eliott's December 30 message on Grothendieck–Teichmüller, Coleman, strong resolution, anabelianity, effective Zilber–Pink and exceptional weak reciprocity. [DXRG Paper XLVII, pinned source](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex) reports the following distinct formal targets:
- GT `Final.all`: continuous marked action and bijection onto a GT subset with action/cyclotomic compatibilities, not simply one ordinary direct-product homomorphism.
- Coleman/Mumford–Tate `AbelianUniformBounds.leaves`: 20 fields including an endomorphism-order implication with named hypotheses; separate finite-set Coleman query.
- Hironaka `strongResolutionOfSingularitiesCharZeroRelDim_holds`: one compatible rule on the specified reduced quasi-compact locally finite-type schemes in characteristic zero.
- Siegel effective `SiegelEffective.rest`: reported unconditional point-count bound, while `effective_complexity_bound` retains the G7/G9 inputs.
- Serre: `abcBound` with exponent a≥133, large-image constant b≥141 with precise non-CM and prime conditions, and combined threshold. These must not be conflated with the modular-subvariety corollary without checking its actual bridge.
The paper reports three kernel verification runs on five extracted cones; those are its reported results, not our own independent rebuild. The exact pro-p anabelian/motivic independence and effective modular-subvariety bridge targets remain separate intake tasks. The [G₂ section of XLVII](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex) retains the unitary cuspidal GL₇, exterior-cube pole and almost-everywhere G₂-compatible Satake hypotheses for Hundley–Liu; it explicitly distinguishes invariant dimension from global pole order. We have not yet matched the subsequently announced GL₃₅ pole and noncancellation argument to its complete formal declaration chain. Do not treat all the source-reported results as one unconditional classical theorem.

For a separate verified mathematical extension, read the pinned [bare-kernel LarsenPairD3.lean](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/lean_bundle/con_ron_31bit_tannakian_and_exceptional_langlands/LarsenPairD3.lean) in full. It proves pointwise versus simultaneous Weyl conjugacy in the explicit four-torsion D₃ torus model. XLVII already gives polarized Pfaffian separation in that example. The new extension identifies the exact distinct-site budget of this observer in *all binary ranks* and turns its successful probe count into an ordinary characteristic polynomial.

## General finite abelian orientation obstruction

Let H=(Z/4)^r. Choose a multiset of characters χ_i:H→μ₄ of exact order 4, with associated nonzero parity characters c_i∈(F₂)^r, χ_i(h)²=(-1)^(c_i·(h mod2)). In an orthogonal direct sum of two-dimensional hyperbolic planes (or real rotation planes) put
```
ρ(h)=⊕_i diag(χ_i(h),χ_i(h)^−1)
```
in a hyperbolic basis. Let ρ′=RρR^−1, with a single plane reflection R of determinant −1. All ordinary GL traces of all words agree exactly, as do all ordinary spectra; there is an explicit simultaneous GL conjugator. Yet there cannot be a simultaneous SO conjugator. Indeed the orthogonal centralizer of a finite abelian representation with no self-dual characters has determinant +1: on each pair of inverse isotypic spaces an invertible matrix A is paired with its dual inverse, giving total determinant 1. Repeated or inverse characters cause no exception. Any simultaneous orthogonal intertwiner from ρ to ρ′ is R times such a centralizer element.

At a single h the O-class splits into two SO-classes iff there is no ±1 eigenvalue: if ±1 occurs, a reflection on the corresponding nondegenerate eigenspace centralizes ρ(h); otherwise the inverse-eigenspace argument above applies. Thus ρ,ρ′ are pointwise SO-conjugate exactly when every v∈F₂^r has c·v=0 for some c in the **set** C of distinct parity characters. Equivalently the simultaneous equations c·v=1 (all c∈C) are inconsistent; ordinary binary elimination shows this happens precisely when there is an odd-size subset of distinct c∈C summing to zero. This gives a literal XOR circuit witness for the pointwise/global obstruction. In D₃, C={10,01,11} is the smallest such odd circuit. This is the actual relation between the SO example and the binary triangle/Fano register, not an analogy about the number three.

## The coherent probe count is an arrangement characteristic polynomial

Work in real rotation planes for clarity. Let A(h)=ρ(h)−ρ(h)^T, skew, with each block equal to ±2 times the standard skew unit if c_i·v=1 and zero otherwise. For k chosen elements h_j, consider the polynomial
```
P(t)=Pf(Σ_j t_j A(h_j)).
```
Its product over the planes has a nonzero polynomial factor for plane i exactly when some c_i·v_j=1. Consequently P is nonzero iff the common annihilator W^⊥ of W=span_F2(v_1,…,v_k) contains no point of C. If nonzero, a single explicit mixed evaluation works: take t_j=3^(j−1); the largest nonzero signed power exceeds the sum of all smaller ones, so every factor is nonzero. For ρ′ this Pfaffian changes sign by det R. Every ordinary word trace still agrees. This is a finite simultaneous orientation read, not the individual conjugacy of a new group element.

The minimum number of DISTINCT group sites needed for a nonzero mixed Pfaffian is therefore exactly the least dimension k of a subspace W with W^⊥∩C empty. This equals the standard binary matroid critical exponent relative to the specified ambient space. Equivalently pick an r→k binary linear map nonzero on each c∈C (rows are the probes).

The number of ordered k-tuples of parity addresses giving a nonzero polynomial (and hence the displayed evaluation) is exactly
```
χ_C(2^k),   χ_C(T)=Σ_{S⊆C} (−1)^|S| T^(r−rank_F2(S)).
```
Proof: inclusion-exclusion over failure to hit each character. For S simultaneous failure, all k rows lie in its orthogonal complement of dimension r−rank(S), giving 2^{k(r−rank(S))} choices. This is the characteristic polynomial of the representable central hyperplane arrangement, allowing ambient dimension larger than the matroid rank. Each tuple of parity addresses lifts to exactly 2^(rk) tuples of original group sites. Pointwise invisibility is exactly χ_C(2)=0; once the characteristic polynomial is positive at 2^k the common orientation can be decoded. It is not enough to take more evaluations at one group element.

For the source D₃ example, χ_C(T)=(T−1)(T−2), so two distinct sites suffice and one cannot work. There are six ordered parity-address pairs and 96 ordered actual pairs. The existing degree-three polarization need not use three distinct sites. For the complete set of all 2^r−1 nonzero parity characters, χ_C(T)=∏_{j=0}^{r−1}(T−2^j), because the map must be injective on F₂^r. The minimum is r, attained by a basis. At r=3 the seven Fano rows produce exactly 168 minimal ordered parity probes, the actual GL₃(F₂) order. At every r≥2 the complete set gives a pointwise SO-indistinguishable but globally SO-distinct pair, and needs r distinct coherent sites in this Pfaffian register. This says nothing about optimality among *all possible* nonlinear representation codes.

## Replay and separate arithmetic scope

Enumerated every nonempty parity-character set C for r=1,2,3,4 (32,902 sets), and every linear subspace in the corresponding ambient vector spaces. Independently compared the odd-relation augmented binary-rank check with absence of a common all-one address and the least hitting-subspace dimension. Critical-exponent histograms for r=1 to 4 are:
```
r1: 1:1
r2: 1:6, 2:1
r3: 1:63, 2:63, 3:1
r4: 1:2880, 2:26838, 3:3048, 4:1
```
These are finite checks of the proved equivalences. In the all-character case one may take characters with coefficient vectors 0/1 in the Z/4 character group; the resulting representation even is faithful. For a general nonspanning C the arrangement polynomial remains correct with redundant ambient coordinates.

Three archive lenses: [binary finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Fano folded-cycle XOR packing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/chan-pak-folded-odd-cycle-xor-packing-and-mod-sixteen.md), [literal characteristic overlap via chromatic coefficients](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). Gauss's [SO spectral one-bit completion](https://github.com/eliottcassidy2000/each-problem/commit/6eae7e2e67ca3a8e86818c58ce12dbb210b33baa) reads a single element's orientation; here the obstruction is precisely that every element has a real eigenvalue but the common centralizer has no reflection. The matroid polynomial prices how many actual sites must be coupled to reveal it. The next automorphic task is to establish the existence and coherence of the required tensor contractions on the same actual occurrence, not merely a spectral distribution. Nothing here proves unconditional exceptional reciprocity, global arithmetic Langlands, GT, Coleman, or Zilber–Pink.
