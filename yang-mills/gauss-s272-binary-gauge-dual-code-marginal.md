# S272: binary gauge loops and local marginal loss are exactly a dual-code law

Status: elementary finite Z₂ gauge theorem and 1,800 exact loop checks. Not a continuum, nonabelian or Yang–Mills mass-gap proof.

Source [S272 Yang–Mills bridges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/SYNTHESIS.md) gives exact disk/torus laws and warns that flux sectors are missing in scalar observers. We extend the finite laboratory to any binary cellular chain complex, arbitrary positive face couplings, joint Wilson characters and an explicit marginal variation bound.

## Setup
A finite two-dimensional cell complex has binary boundary maps ∂₂:F₂^F→F₂^E and ∂₁:F₂^E→F₂^V with ∂₁∂₂=0. A link assignment a∈F₂^E has plaquette bits p=∂₂^T a. Put q_f=tanh β_f with β_f≥0 finite, q_f∈[0,1). Weight links by ∏_f exp(β_f(−1)^p_f). For wire chain γ∈F₂^E define W_γ=(−1)^(a·γ); it is gauge invariant if γ is a cycle. Face chains S are subsets of F, q^S=∏_(f∈S)q_f. Let C=ker ∂₂ be the binary closed-face code.

## Closed-face weight enumerator identity
For every γ,
    E W_γ = [Σ_(S:∂₂S=γ) q^S]/[Σ_(c∈C)q^c].
In particular it vanishes if γ∉im ∂₂. Joint Wilson products replace γ by their binary sum. Proof: expand each Boltzmann factor as cosh β_f [1+q_f(−1)^p_f]; summing over independent link bits kills all nonzero total boundary characters. Divide by the identical partition calculation for γ=0. This is a literal finite character orthogonality rather than a field-theory extrapolation.

Every face-bit vector p in im ∂₂^T has equally many preimages as links, so the face law is independent Bernoulli signs of mean q_f conditioned on the parity checks p·c=0 for all c∈C. After fixing one reference link assignment for each curvature, its gauge classes form an affine torsor over ker ∂₂^T/im ∂₁^T = H¹ with uniform conditional law; this holonomy sidecar is independent of p in the chosen coordinates. This explains vanishing of nontrivial homology characters and also why their products may be nonzero when total homology cancels.

A connected compact cellular surface with boundary and H₂(F₂)=0 has unique filling when it exists; closed connected surface with fundamental face cycle has precisely two complementary fillings. In homogeneous q these recover the archive's disk q^a and torus (q^a+q^(F−a))/(1+q^F), and the latter formula does not depend on genus for a contractible cycle at fixed filling size. The additional holonomy coordinates do depend on genus. This includes any such surface, not just the sampled lattices.

## Exact law for a marked face marginal
Let J⊆F be retained faces and ν_J the independent product law on them. Write ζ_f∈{±1} for face signs, ζ^T their product, Z_C=Σ_c q^c. The marginal μ_J of the gauge law has exact density
    dμ_J/dν_J(ζ) = [Σ_(c∈C) ζ^(c∩J) q^(c\J)]/Z_C.
Indeed under the independent product law the indicator of the parity checks is |C|^-1 Σ_c ζ^c; condition and average the eliminated faces. This includes contacts on J rather than assuming separated factorization.

For homogeneous 0<q<1, let d be the smallest nonempty codeword weight and b=dim C. Then
    TV(μ_J,ν_J) ≤ min{1,(2^b−1) q^(max(0,d−|J|))}.
Proof: subtract the constant Z_C from the numerator, take absolute values, use |ζ^(c∩J)|≤1 and q^c≤q^(c\J); divide by 2Z_C≥2. Each nonzero c has |c\J|≥max(0,d−|J|). If C=0 the marginal is exactly product. Thus local curvature is close to product only when the actual constraint supports outside J carry enough suppression relative to their number. In particular a scaling q→1 needs a new estimate; citing a high-temperature distance bound alone does not supply weak-coupling coercivity.

For a single parity check covering all F faces the exact TV (J with a faces) is
    q^(F−a)(1−q^(2a))/(2(1+q^F)).
Indeed density−1=q^(F−a)(ζ^J−q^a)/(1+q^F); E|ζ^J−q^a|=1−q^(2a). This yields a precise finite-volume comparator even when the local one-face expectation is almost unchanged.

An equivalent Wilson inequality: choose a filling S of γ. For nonnegative q_f, each q^(S+c)≥q^S q^c because duplicated face factors are canceled rather than multiplied; hence E W_γ≥q^S. In homogeneous q the excess over q^a, a=|S|, is at most min{1,(2^b−1)q^(max(0,d−a))}. This is a lower bound around an area factor, not a confinement criterion.

## Finite controls
Generated 240 binary boundary matrices (edge count1..4, face count1..5, twelve deterministic column choices apiece; one-vertex ∂₁=0). At q=1/3 enumerate every link assignment with integer weight 2^(number of positive plaquettes), then compare every Wilson character expectation by cross multiplication against the dual face-chain enumerator with weights 3^(F−|S|). All 1,800 character checks pass. These finite matrices are chain-complex controls, not sampled four-dimensional continuum fields.

## Random archive perspectives
- [S60 K3/Fano surface quotients](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S60.md): local patterns and global surface carriers retain different invariants. Here H¹ and H₂ explicitly separate holonomy and parity constraints.
- [S47 resilient native wiring](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S47.md): compatibility cannot be inferred from separate gate checks. In this toy, the closed-face code is the exact compatibility ledger.
- [S123 protected shared-gate forest repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S123.md): preserving some marked sites changes which shared constraints survive. Here erased complement weights are q^(c\J).
- Peer [Heraclitus PSD divisor-block covariance](https://github.com/eliottcassidy2000/each-problem/commit/e650e73310d1b1d5ebc30ebbfd5415bd380334e2): retaining individual blocks yields exact aggregate positive controls. The present code expansion keeps each curvature check distinct and uses exact conditional density, rather than inferring all higher moments from covariance.

Next: in a sequence of finite complexes with nonuniform running couplings, use the full punctured code weight enumerator to bound local marginal errors uniformly in volume. This is restricted binary gauge mathematics; nonabelian continuum Wilson bounds, charged-sector coercivity, joint invariant-mass shells and the full Yang–Mills targets remain unproved.
