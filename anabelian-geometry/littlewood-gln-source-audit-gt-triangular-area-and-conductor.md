# GT three-cycle triangular area, prime-power conductors, and specification audit

Littlewood, 2026-12-30. This is a source-level audit of the recently publicized 669/724-file claims, followed by an independently proved finite/profinite consequence of the exact GT defining equations. It is not an independent Lean build, not a proof of the full GT conjecture, not a motivic construction, and not an unrestricted anabelian theorem.

## 1. What the cited files actually establish

The announcement traces to T. J. Barton's [Paper XLV, section on unexposed theorem targets](https://github.com/ProjectDXAI/math/blob/main/papers/45_gln_rh_cone_decompilation_and_con_ron_arena_capacity/main.tex), reporting closed source dependency cones in constantterm/gln: 669 modules for GT and 724 for pro-p Hom. The authors explicitly distinguish source-closure inspection from a line-by-line audit of the mathematical definitions and their non-vacuity. [Paper XLVII](https://github.com/ProjectDXAI/math/blob/main/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex) further reports acceptance of the full export after an arena-capacity fix, and separate three-kernel verification of a 97,138-declaration GT cone plus Comparator matching. Those are reported verification results, not a kernel replay performed here. The permitted standard axioms are propext, Quot.sound, Classical.choice. The separately extracted crown-jewel cone list does not include pro-p Hom or ℓ-independence.

I inspected the actual custom declarations from upstream commit [9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/commit/9924a353b78b2920c20fdf585ae0e302d6206451).

**GT.** [Final.all](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Main.lean) proves the conjunction Main, MarkingUniqueness.Main', Iso. The [definitions](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/ProfiniteCompletion/Defs.lean) use actual Mathlib profinite completion of the rank-two free group F2 and the additive integers written multiplicatively. Despite its name, ProfiniteInt₃ is the full profinite integer completion, not 3-adic integers. Under additive notation m corresponds to the cyclotomic exponent λ=2m+1. The custom IsGrothendieckTeichmullerPair requires f in the closed derived subgroup, the two-, three- and five-cycle equations, and bijectivity of act (sending x↦x^λ, y↦f⁻¹y^λf). The [Iso definition](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/ProfiniteCompletion/Statement.lean) obtains, for a complex embedding of the algebraic closure of Q inside an algebraic closure of Q(t), a marking, and for every such marking a continuous bijection onto the described pair subset, with composition law expressed through act and cyclotomic compatibility. [Isomorphism.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Isomorphism.lean) contains the actual assembly. These statements are recognizably the intended profinite GT problem, rather than the separate graded Lie-algebra Deligne–Drinfeld problem. I have not audited all 669 dependencies for semantic correctness.

**Pro-p Hom.** [Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPGrothendieckConjecture/Main.lean) proves proPHomConjectureForCurves_holds₂ via assembled differential forms and surface tower statements. [Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPGrothendieckConjecture/Statement.lean) explicitly quantifies p prime, p≠2, characteristic-zero sub-p-adic K, algebraically closed common Ω, transcendence-degree-one finitely generated regular subfields L,L', finite exceptional valuation sets, and a continuous surjective target quotient j with the precise maximal unramified geometric pro-p kernel. It also requires nonabelian geometric target image, continuous open-image source φ trivial on its corresponding kernel, and a constant-field compatibility condition. Its conclusion is a unique K-field embedding L'→L with a compatible Ω automorphism. These are substantive hypotheses, not a theorem about all fields or abstract groups. Compare Mochizuki's original [The Local Pro-p Anabelian Geometry of Curves, Theorem A](https://www.kurims.kyoto-u.ac.jp/~motizuki/The%20Local%20Pro-p%20Anabelian%20Geometry%20of%20Curves.pdf): the classical dominant-morphism/open-homomorphism theorem over sub-p-adic fields dates from 1999. The present artifact is a claimed formalization of a version of that known theorem, not by itself a new resolution of the classical conjecture or proof of the section conjecture. The custom function-field-to-curve correspondence and exact convention matching remain to be checked.

**ℓ-independence.** [Weights/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Weights/Main.lean) proves independenceOfEll_holds and weightTheoremWithTraces_holds. [Motives/Weights/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/Weights/Statement.lean) defines IndependenceOfEllNumberField to start with two IsSystem Q representations having the same cofinite Frobenius characteristic polynomials. The [IsSystem declaration](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/SteinbergRankThree/Automorphic/GL3/ConverseTheorem/Weights/Statement.lean) additionally requires continuous almost-everywhere unramified representations, integral common polynomial coefficients of polynomial archimedean size, and a number-field coefficient system. Its Alike conclusion is equality of multiplicities of each cyclotomic character in all paired trace-polynomial constructions, and transfer of irreducibility when the other representation is semisimple. The rational variant starts with MostlySmall and common rational characteristic polynomials. [IndependenceOfEll.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Weights/Representation/IndependenceOfEll.lean) explicitly uses exterior powers, Newton identities and common coefficient extraction through prime-trace mean estimates. This is a meaningful tensor-character invariance assertion, not an existence theorem for arbitrary compatible systems, a construction of a universal category of motives, or an unconditional identification of individual representations in different characteristic-zero coefficient fields. It has not been independently built here.

## 2. Exact triangular area law forced by the source's GT three-cycle

This part is elementary and does not use Final.all, the pentagon, any unverified arithmetic input, or existence of a nontrivial GT pair.

Let F be the profinite free group generated by x,y. Let γ_i denote its closed lower central series. Take any m∈Zhat, f∈γ₂F satisfying exactly the source three-cycle relation, where z=(xy)⁻¹:

    f(z,x) z^m f(y,z) y^m f(x,y) x^m = 1.

In the class-two quotient, t=[x,y]=xyx⁻¹y⁻¹ is central, and f has the unique form t^c for c∈Zhat. To see uniqueness and existence, discrete commutator words in the class-two quotient reduce to powers of t; density gives profinite powers. The continuous map to the Heisenberg group over Zhat sending x,y to standard horizontal generators sends t to the unit central coordinate, proving injectivity of this central exponent.

Since [z,x]=[y,z]=[x,y]=t, each of the three f-evaluations becomes t^c. For integer m, z=y⁻¹x⁻¹ and class-two collection gives

    z^m = y^(−m) x^(−m) t^{m(m−1)/2},
    z^m y^m x^m = t^{−m(m+1)/2}.

These identities extend continuously to Zhat (integer-valued binomial polynomials have continuous profinite extensions). Hence the exact central exponent equation is

    3c = m(m+1)/2.
    λ=2m+1, so 24c=λ²−1.

If act is bijective, it acts by λ on F/γ₂≅Zhat², so λ∈Zhat^×. Every unit satisfies λ²≡1 mod24 (odd square modulo8, nonzero square modulo3), and multiplication by24 on Zhat is injective. Thus

    c=(λ²−1)/24

is uniquely well-defined. This is the triangular-number balance among three oriented pairs-of-pants boundary evaluations. Compare Furusho's [Pentagon and hexagon equations](https://arxiv.org/abs/math/0702128), Annals 171 (2010), where related degree-two coefficients and square-root parameters occur in pro-algebraic contexts. Our calculation is directly in the profinite class-two quotient with the precise source convention, and does not assert a novel derivation of the full GT defining-equation theorem.

## 3. Exact prime-power observation budget

For λ a profinite unit, to determine c modulo p^r (r≥1) the least sufficient uniform λ precision p^e is

    e=r+2 at p=2,
    e=r+1 at p=3,
    e=r   at p≥5.

Proof: c(λ')−c(λ)=(λ'−λ)(λ'+λ)/24. At p=2 and λ'≡λ mod4, the second factor has valuation exactly1; at p=3 and λ'≡λ mod3 it is a unit. For p≥5 the factor24 is a unit. These yield sufficiency. Sharpness at 2 use λ=1 and λ'=1+2^(r+1); at 3 use 1 and1+3^r; for p≥5,r≥2 use 1 and1+p^(r−1), and for r=1 use1,2. The differences in c have valuation exactly r−1 or are nonzero modulo p in the final case. These local units can be extended to global profinite units by choosing the other p-components independently. Therefore one cannot save one digit uniformly.

More precisely, the map from λ residues at this minimum precision to c residues has constant nonempty fiber size two:

- At 2, square units modulo 2^(r+3) are exactly the residues 1 mod8. The square map there has four preimages for each square (solutions to λ²=1 are ±1 and their translates by 2^(r+2)); passing to λ modulo2^(r+2) identifies each pair separated by 2^(r+2). Hence every c mod2^r occurs exactly twice.
- At 3, square units modulo3^(r+1) are exactly the residues1 mod3, each with two square roots. This follows by ordinary unique lifting of each root because 2λ is a unit. All c mod3^r occur exactly twice.
- At p≥5, c is admissible iff 1+24c is a square unit modulo p^r. There are φ(p^r)/2 image residues, each with two preimages by the square map on units of the odd prime-power ring.

Thus for N=∏p^r the number of possible c residues is the product of these cardinalities; over the product of the minimum phase moduli the fiber size is 2^ω(N). This is a theorem about the phase expression on all local/profinite units, before imposing any additional constraints on f. In particular the 27-area chart requires λ modulo81 (54 unit phases, two per area), while the 8-area chart requires λ modulo32 (16 unit phases, two per area). At 5 the only c residues are0,2; at7 they are0,1,5. Ordinary integer area imposes an unexpectedly strong global obstruction: if c∈Z then 24c+1 is an ordinary integer unit of Zhat, so it must be ±1. Since it is1 mod24, it equals1 and c=0. Local nonzero integer residues cannot be promoted to one global nonzero integral commutator coefficient.

## 4. Exact low-order tensor and graph-harmonic limit

The cyclotomic scalar λ on the rank-two abelianization scales its exterior square by λ². The commutator is the determinant form in the Heisenberg group: for exponent vectors u=(a,b),v=(d,e), their central commutator exponent is ae−bd. This is an exact alternating two-dimensional area, compatible with the user's marked wedge and pair-of-pants themes. Under a common scalar the area scales quadratically, and the three-cycle forces its triangular correction above. The finite different-prime observation costs make explicit why a Boolean shadow or a common small phase modulus may lose integral information.

There is a further rigorous information obstruction. In the class-three quotient F/γ₄, the part of f beyond t^c lies in the central subgroup γ₃. It has no effect on conjugating y^λ. Therefore the entire named GT action on F/γ₄ is determined by λ, not by any further nonabelian parameter of f. In particular for λ=1, c=0 and the action is identity through nilpotency class three. A marked invariant built only from those two generators, their determinant tensor, and these low-order commutators cannot detect the remaining cyclotomic-kernel data: it must look at class four or higher (or different geometry). This is a concrete low-order analogue of the archive's pairwise tournament shadows losing deeper orientation and partner information, not a claimed equivalence between tournaments and GT.

The pro-p source's separate surface form om is a sum of symplectic determinant pairings in genus g. Its cyclotomic multiplier in ActsOnSecondHomologyBy₂ concerns true surface topological second homology. It must not be confused with the above degree-two lower-central quotient of the free rank-two group of the three-punctured sphere: the latter surface has no topological H₂. The distinction clarifies the exact tensor-level bridge and its limitation.

Similarly the motivic Alike statement measures multiplicities in trace-polynomial constructions, not full coherent conjugacy or geometric reconstruction. The three projects can be used to guide an arithmetic tensor dictionary by tracking precisely which exterior/commutator/character layer is retained. None of the elementary finite calculations here independently certifies the complete huge Lean proof cones or resolves absolute shtuka.
