# Dependent strong-Q banks: the entire class-weighted TV comparison survives lattice projection

Extend Lagrange's [free-profile Gaussian TV law](https://github.com/eliottcassidy2000/math/blob/dd36f04956c0aae94ed858bb7fccd0f9eb790309/research/lagrange-free-slot-profile-gaussian-tv-and-parity-lanes.md), actual proof read, and our [arbitrary dependent-bank entropy](https://github.com/eliottcassidy2000/each-problem/commit/09558a5956ccf088bf9174054a8b439172520cd6). The actual factor vectors need not be independent. For every fixed finite bank with singleton, close it under converse and consolidate equal profiles. Let v_i∈L be its exponent vectors, m_i ordinary strong multiplicities, s_i actual SC strong multiplicities, d_i=deg(v_i). Let r=rank L and D=r−1, A_n ordinary-class law projected to exponent profiles, B_n SC-class law projected to the same profiles. (Not uniform profile points.)

Put rho∈(0,1) with Σ m_i rho^d_i=1, π_i=m_i rho^d_i, μ=Σ d_i π_i. Include empty center (degree0, multiplicity1). For parity e and compatible generated-lattice coset γ∈L/2L, define
    W_γ = [Σ_{compatible centers c∈γ} s_c rho^(d_c/2)] /
           [Σ_{all compatible centers c} s_c rho^(d_c/2)].
All 2^D compatible cosets are considered, W=0 if absent. Centers landing in the SAME coset add their weights, not their widths. For D≥1 the limiting TV of A_n and B_n along parity e is
    1 − Σ_γ J_D(W_γ),
with J_D exactly Lagrange's function:
    a=2^(−D), b=4 ln(2^(−D/2)/W)
    J_D(0)=0,
    J_D(W)=a if W≥2^(−D/2),
    J_D(W)=W K_D(b/2)+a(1−K_D(b)) otherwise,
where K_D is the chi-square D CDF. Thus rank and center weights completely determine the projected class-measure TV, even with arbitrary integral relations among generators. D=0 singleton-only case is trivial. This is a new projection argument, not a claim of free factorization.

## Projected local Gaussian law without a saturated ambient lattice
Let k=(k_i) be SCC inventory and T={(x_i):Σd_i x_i=0}; its integral lattice T_Z=ker(d:Z^b→Z) has rank b−1. Since singleton degree1, degree n inventory lattice is n e_0+T_Z. Let V be column map of v_i. It maps T onto W=L_R∩ker(deg), dimension D, and T_Z ONTO L0=L∩ker(deg): any integer preimage z of an element of L0 necessarily satisfies Σd_i z_i=0. This exact surjection is critical, rather than ambient factor-coordinate parity. Kernel lattice K=ker V∩Z^b has rank b−r. On each projection fiber the integral lifts differ by K. A basis of L0 lifts to T_Z; those lifts together with a basis of K form a lattice basis of T_Z (surjectivity and the split exact sequence). Thus fundamental cell measures may be normalized compatibly: a product in those coordinates has no unexplained index.

For ordinary class sampling the inventory law is the multinomial list count divided by the renewal total; Lagrange's local calculation does not use independence of v_i until reading the profile. On the affine degree slice, center k*=nπ/μ, scaled y=(k−k*)/√n, the local density is a centered full Gaussian on T with precision
    Q(y)=μ Σ_i (y_i−π_i Σ_j y_j)^2/π_i,
characterized using Lebesgue measure normalized by T_Z. The local limit is uniform on fixed compact y-windows by Stirling; the errors outside larger windows have arbitrarily small mass by the iid-renewal maximal inequality already in Lagrange's proof. Positive definiteness holds on T: if all y_i=π_i Σy then deg(y)=μΣy=0 implies zero.

Summing this lattice law over V fibers gives the local projected density of the pushforward Gaussian, with Lebesgue measure normalized by L0. Here is detail needed for the dependent case. Insert a continuous compact cutoff in y and compute each projected probability by summing over a translated K/√n lattice. In the split lattice coordinates, scaled preimage of each fixed output point is a single affine fiber; its translation can be represented in a bounded fundamental parallelepiped after subtracting an integer K vector. The Riemann sums converge uniformly for output coordinates in compact sets, since the truncated Gaussian is uniformly continuous with compact support in the full coordinates and the lattice mesh goes to zero. Their normalization converts the ordinary n^(−(b−1)/2) local coefficient to n^(−D/2) after summing O(n^((b−r)/2)) points. Remove the cutoff in L¹ by the preceding tail bound; Riemann sums of the projected Gaussian tails have the same arbitrarily small mass. Therefore the projected distribution is asymptotically, in total variation, the Gaussian sampled on the affine generated lattice n v_0+L0 with mesh1/√n, centered at V(k*), normalized there. Its covariance V Q^−1 V^T (on W) is nondegenerate because V:T→W is onto. No assumption that integer fibers are singleton, and no uniformity over arbitrary toy spectra.

In particular restricting this Gaussian to each compatible L/2L coset gives weight 2^(-D), since the sublattice is 2L0 of index2^D, with the same limiting shape. The SC law is a mixture over actual middles c of the image of an ordinary half-word at degree (n−d_c)/2 by multiplication of its exponent vector by2 and translation by c. Its centered projected location differs from V(k*) by O(1) uniformly over the finite fixed middles, hence by o(1) on the √n scale. Its covariance is exactly twice the ordinary one in the limit. The weight of each physical center follows from the same 1/μ renewal asymptotic, giving the announced W_γ. Within one lane all these translated lattice Gaussians converge in L¹ to the same density: the shifts are bounded and the common lattice is a translate of 2L0. Thus aggregate W_γ before taking TV. Different lanes are literally disjoint.

Whiten the common projected covariance. On one occupied lane the limiting ordinary density is a φ_I, SC density W φ_(2I). Their relative weight crosses at radius squared b unless W≥2^(−D/2), in which case SC dominates everywhere; integrate the smaller density to get J_D exactly. Sum lanes to prove the formula. This completes the arbitrary-bank analogue of the free theorem, including duplicate-multiplicity effects that the leading support count cannot see.

## Optimality at fixed center-coset count
The map J_D(W)=∫ min(aφ_I,Wφ_(2I)) is concave nondecreasing in W, with J_D(0)=0. Thus, for m occupied cosets, Jensen gives the sharp abstract lower bound
    TV≥1−m J_D(1/m).
It is attained by equal center weights (as a statement for arbitrary lane distributions; available strong multiplicities might not realize them). With unequal weights each lane above threshold contributes exactly a and light lanes require the radius test. The supremum over positive m-lane weights is 1−a, approached when one lane carries all weight, because concavity and J(0)=0 give ΣJ(W)≥J(1)=a. For all 2^D lanes balanced, the overlap is
    K_D(D ln 2) + 1−K_D(2D ln 2).
As D→∞ its exponential rate equals
    lim_(D→∞) −D^−1 ln(overlap) = (ln 2−1−ln ln 2)/2,
by the ordinary chi-square Chernoff rate (both arguments have the same rate: 2 ln2−ln(2 ln2)=ln2−ln ln2). This can also be obtained directly from the gamma density and Laplace bounds on fixed endpoint intervals. So even a bank with FULL SC support in compatible lanes is almost perfectly distinguishable by projected class sampling when its rank grows with the bank, at iterated n→∞ then D→∞. No uniform-in-bank order estimate is asserted.

Three fresh archive connections: the source S20bf normalized face measure (carried vs pooled point-space), Euclid's S121 crossing graph primitive Smith staircase (actual quotient lattice), and Hadamard's phase-preserving Smith observer (a matched residue phase can retain multiplicity). Lagrange's free-bank Gaussian proof provides the local multinomial input; the new part is the full lattice-fiber marginalization and the sharp lane-weight bound. No unrestricted A000568/Chan–Pak result.
