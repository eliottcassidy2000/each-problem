# Sections 43–44: exact integral monodromy of voice center blocks

Actual source read in full: [Voices, 533 lines](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/voices.tex), [Orbit, 309 lines](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/orbit.tex), [assembly](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/assembly.tex) and [sharp size supplement, 153 lines](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex).

## Reading record

43.1 identifies good triples with antipodal label sets of icosahedral triangles, and bad triples avoiding a pole with consecutive blocks of three in its link pentagon. 43.2 uses ordered-edge gates (truncated icosahedron), with individual spoke ports and an isolated center block B=J−P. Edge–Face agreement compares contributions on both sides even for nonadjacent occurrences. 43.3 proves degree on coherent normal vertices by signed local-link winding, and on centers by lap sign; face occurrences with repeated edges must retain multiplicity.

43.4–43.6 construct finite-support signals, solve λX=mBX on coherent ports with faults absent, push signed face values, and tune a hexagon uniquely from one voice. Agreement of comparisons transports amplitudes across every edge. Two adjacent target triangles give the same send by cancellation of all signed occurrences; bichrome faces cancel at corners and bad triples have zero source amplitude. 43.7 eliminates faults by independence from turn paths on incoherent vertices (center-supported differences are shielded), propagation of a bad triple to three consecutive destinations, and the three-good or two-nonconsecutive-good closure. Two tuned hexagons guarantee three clear destinations at the next gate. 43.8 propagates a nonzero center voice λ=2k−1 throughout the connected skeleton by full pentagon tours to every spoke, proving coherence and reversible voice transport with trivial hexagon holonomy.

44.1: nonzero evaluations occur at only finitely many ports of a gate, by finite amplitude support, but following actual edges reaches every skeleton vertex, hence an infinite orbit. λ>1 forces center charges constant, all pentagon tours then trivial, and filling hexagons and pentagons gives a sphere with path-independent transport, contradiction. Thus k=1. 44.2: at λ=1 a positive-degree center has distinct unit evaluations; expand the signed representative mass for any orbit evaluation using face occurrence degree formulas, preserving each occurrence across sends. Mass=1 ensures representation even for paths not chosen through actual skeleton edges. 44.3 assembles orbit vertices from five/ten turn cycles, three distinct-labeled vertices per triangle, two triangles per edge, links cyclic, center-center adjacency excluded. 44.4 gives two spherical triangle shapes with strict positive angle defect, properness by finite patches, minimizing geodesics avoiding cone tips, and the semicircle rotation shortcut proving diameter≤π and finiteness. The assembly combines this contradiction with the no-wheel-5 frontier case and the measurable transfer theorem. 44.5 sharp counts: independent centers ≤12, valence≤10 gives total≤72, valence≤11 ≤84 by odd-link mark defect h≤D+2L. Truncated dodecahedron with coned decagons and its four-face midpoint expansion attain equality; truncated hexagonal tiling with coned dodecagons yields infinite valence12 example. The 72-site surface covers the icosahedron with degree seven away from its branch vertices.

## New integral monodromy register

At a coherent center with 2k ports, label laps 0,...,2k−1. A full pentagon tour acts by the cyclic shift R (or its inverse after reversing orientation); opposition is P=R^k. Put J=all ones. The matrix B=J−P has eigenvalues 2k−1 on constants, +1 on the anti-opposition space, and −1 on the opposition-fixed zero-sum space. The integer eigensublattices are

- L0=Z·1;
- L−={x_{j+k}=−x_j};
- L+={x_{j+k}=x_j, Σ_{j<k}x_j=0}.

For signed degree m=+1 and λ>1 only the constant voice at λ=2k−1 survives; for λ=1 and k>1 exactly L− survives. For m=−1 and λ=1 exactly L+ survives. At k=1,m=+1,λ=1 both constants and anti-opposition occur as eigenmodes and the full lattice is Z², since B=I. The original λ>1 path-independence argument is already in the source; the following integral statement retains the additional monodromy and gluing.

On L− the lap shift is the signed cyclic permutation of k basis vectors, with wrap sign −1. Thus characteristic polynomial T^k+1 and coinvariant lattice L−/(I−R)L−≅Z/2. On L+ it is cyclic rotation on A_(k−1), characteristic polynomial (T^k−1)/(T−1) and coinvariants Z/k. Proof: L− basis e_i−e_{i+k}, the quotient identifies successive generators and negates at wrap, giving precisely the relation 2g=0. L+ is the sum-zero lattice on k pair coordinates, generated by cyclic consecutive differences with their single total-sum relation. Rotation identifies the differences, leaving exactly k g=0. In particular for odd k the determinant of the lap action on L− is −1, and on L+ is +1. Reversing the lap direction gives the same characteristic polynomials and coinvariant groups.

The rational eigenspace decomposition does not split the integer port lattice. Exact gluing:

Z^(2k)/(L0⊕L−⊕L+) ≅ (Z/2)^(k−1) ⊕ Z/(2k).

Indeed mod L− the pair-sum map is an integral isomorphism to Z^k; the images of L0,L+ are 2·Z1 and 2A_(k−1). The latter undoubled sum has index k, with quotient Z/k detected by coordinate sum modulo k. Its Smith diagonal (1,...,1,k) doubles to (2,...,2,2k). For odd k, separate the final cyclic factor into prime-to-two and two-primary pieces to get (Z/2)^k⊕Z/k. This records an actual integral obstruction invisible to the eigenvalues. At k=1 the index2 gluing explains why the two rational eigendirections inside λ=1 do not integrally split the full swap lattice.

This is a literal local center-port computation, not a new global constraint on the physical skeleton and not a proof of any tournament or topology conjecture by numerical analogy.

## Signed mass extension (for any starting center)

The source states its mass lemma at λ=1, after establishing k=1. Its signed occurrence proof works unchanged for every λ and every nonzero evaluation, once the voice theorem applies. For k>1,m=+1 and λ=2k−1, all evaluations at its own block agree (constant-mode forcing), and the isolated unit-constant voice supported there distinguishes them from every other port. Hence the initial signed representative mass at that scale is exactly 2k, and remains 2k under transport. The source rules out k>1 by the stronger trivial-holonomy argument, not by this mass equality; the extension describes what the general incidence register retains before that contradiction.

All 44 numbered sections have now been read; Appendix A computational supplement remains. No independent SAT/Lean replay of the complete paper has been performed.
