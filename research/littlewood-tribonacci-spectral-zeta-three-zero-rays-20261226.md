# S90j transfer: the spectral zeta has two slanted zero rays and a real clock, not an RH line

Pass 681, index417/raw418. [Source S90j](https://github.com/eliottcassidy2000/math/commit/1b6235c6afb329b1bdfe0c34e4f4e1fbea2d6848) asserts the three-term tribonacci spectral zeta has all its zeros on the imaginary axis. The displayed numerical code evaluates a different real cosine expression. We give a global classification including the first nonreal zeros, with no unverified finite residual bank.

## Actual entire function

Take the real root τ of f(z)=z³−z²−z−1 and the conjugate roots τ^−1/2 exp(±iθ), θ∈(π/2,π). Use the principal logarithm of each eigenvalue. The spectral zeta is the entire finite sum

    Z(s)=τ^−s+2τ^(s/2) cos(θs).

Removing the nonvanishing factor τ^(s/2) gives F(s)=exp(−as)+2cos(bs), with a=(3/2)ln τ and b=θ. From certified root/phase brackets in [pass679](https://github.com/eliottcassidy2000/each-problem/commit/0999c9b409cb6c3caf2e3c42cf0038399b42fcc9), using elementary series for log, we have 0.91<a<0.92, 2.17<b<2.18. Approximate values a=0.914066795154, b=2.176233545492. This is a different analytic object from the eta spectral-shift limit proved in [pass680](https://github.com/eliottcassidy2000/each-problem/commit/9784ca84f1193f25aa40d5a094f3cf4a6666400f).

**Theorem.** Every zero is simple. There are exactly two positive real zeros in each negative cosine lobe ((π/2+2jπ)/b,(3π/2+2jπ)/b), j≥0; there are no other real zeros. Every upper half-plane zero lies in exactly one of the radius-1/10 disks centered at

    c_j = (2j+1)π(−b+ia)/(a²+b²),    j=0,1,…

and each such disk contains exactly one zero. The lower zeros are their conjugates. In particular none are on the imaginary axis. This disproves both the proposed RH and the archived lower half-plane bound Re(s)>−0.757.

## Global exclusion and isolation proof

Write s=u+iv. If v>0, real and imaginary parts of exp(−as)=−2cos(bs) give

    |cos(bu)| ≤ exp(−au)/2,
    |sin(bu)| ≤ exp(−au) a/(2b),

the second using |sin(av)|≤av and sinh(bv)≥bv. Squaring and adding yields

    u ≤ log[(1+(a/b)²)/4]/(2a) < −0.66.

This proves every nonreal zero is to the left of a fixed strip, not on a line inside the right half-plane. We also claim v>0.4. Otherwise the triangle inequality gives exp(−au)≤2cosh(bv)<2.82, so u>−1.14. Then bu is between −2.4852 and −1.4322, whence |sin(bu)|>0.60. But the second inequality above improves to |sin(bu)|<2.82·0.92/(2·2.17)<0.60, a contradiction. These strict margins use only the two coarse rational parameter intervals.

Now multiply F by exp(ibs), giving

    G(s)=1+exp(ds)+exp(2ibs),  d=−a+ib.

The binomial 1+exp(ds) has simple zeros (2k+1)πi/d; its upper ones are precisely c_j. At any zero with v>0.4,

    |exp(ds)+1|=exp(−2bv)<0.177.

Taking a logarithm on the disk |z−1|<0.177 about z=−exp(ds) gives an integer branch k with |ds−(2k+1)πi|≤−ln(1−0.177)<0.195. Since |d|>2.35, the zero lies within 0.084 of one of the binomial centers. Its height is positive, hence it must be an upper center c_j. This proves global coverage without a missing finite exceptional set.

On the boundary |s−c_j|=0.1, use exp(dc_j)=−1 and 2.35<|d|<2.37. The dominant binomial has magnitude

    |1−exp(d(s−c_j))| ≥ 0.235−[exp(0.237)−1−0.237] > 0.20.

The competing exponential has magnitude exp(−2b Im s). All centers have Im c_j≥πa/(a²+b²)>0.51, hence this term is at most exp(−2·2.17·0.41)<0.17. Rouché therefore supplies exactly one zero, counting multiplicity, inside each disk, and they are disjoint since the center spacing is 2π/|d|>2.6. This also proves simplicity. The numerical bounds are intentionally coarse and can all be certified by alternating or positive-term Taylor bounds at rational arguments.

## Real zeros and exact asymptotic counting

For real u<−ln2/a the exponential term is larger than 2, so no zero. For −ln2/a≤u≤0, |bu|≤b ln2/a<2π/3, so cos(bu)>−1/2 and exp(−au)≥1; no zero. On u>0, nonnegative cosine gives no root. On each negative lobe, F is positive at both ends and negative at its cosine minimum, giving a root in each half by continuity. At a zero |cos(bu)|≤1/2 hence |sin(bu)|≥√3/2. The derivative F'=−a exp(−au)−2b sin(bu) is strictly negative at any root in the left half and strictly positive at any root in the right half (a<√3 b), excluding multiple crossings on either half and yielding exactly one root there, simple.

For the real root near r_j=(j+1/2)π/b as j→∞, expansion gives

    s_j^real = r_j + (−1)^j exp(−ar_j)/(2b) + O(exp(−2ar_j)).

For the upper nonreal root, the global logarithmic estimate sharpens to O(exp(−2b Im c_j)) and the local equation gives

    s_j^+ = c_j + exp(2ib c_j)/d + O(exp(−4b Im c_j)).

In particular the upper ray follows direction (−b,a), not the imaginary axis, and its individual horizontal deviation is exponentially small. An alternative explicit bound valid at all upper zeros follows from the two dominant magnitudes:

    −ln(1+exp(−2bv))/a ≤ u+(b/a)v ≤ −ln(1−exp(−2bv))/a.

The coefficients in the three-exponential sum are equal, but the exponent triangle has vertices −a, ib, −ib. Its three *edge normals*, not any single vertical line, are the exact organizing zero geometry.

Counting zeros of Z in |s|≤R with multiplicity now gives

    N(R) = (b+√(a²+b²))R/π + O(1),
    N_real(R) = bR/π + O(1).

The limiting fraction on the positive real axis is approximately 0.4797018, and the total linear density is approximately 1.4440568. The rest split equally between the two oblique rays. This equals perimeter of the exponent triangle divided by 2π as an independent geometric check. There is no implication for the Riemann zeta function.

Exact rational interval evaluation verified all 13 numerical comparisons used above: log via 20 terms of 2arctanh((t−1)/(t+1)) and geometric positive remainder; exponential via 24 terms and bounded ratio tail; sine via 15 alternating terms and next-term bound. Together with the preceding certified phase bracket this validates the global covering inequalities without relying on a numerical complex root search.

Illustrative (not used in proof) direct complex Newton calculations for the first two upper zeros are approximately −1.196473604+0.472918284i and −3.680990838+1.546620117i. Their center errors are 0.05238464 and 0.00050554. The nth center spacing in the upper half-plane has components −2.454213900,1.030824766, rather than the source's asserted vertical 2π/b. A direct imaginary-axis check is even simpler: |2cos(bit)|=2cosh(bt)≥2 while |exp(−ait)|=1, so no imaginary-axis zero whatsoever.

## Separate audit of the Bloch symmetry claim

With projective coordinate [z:1], the unitary lifts of the Cayley and negation maps are

    A=(1/√2)[[1,1],[−1,1]]=exp(iπσ_y/4),
    B=diag(i,−i).

They obey A⁸=I,A⁴=B²=−I, B A B⁻¹=A⁻¹ and generate the generalized quaternion group of order 16 (binary dihedral lift of D4). The projective group is order 8, but the Pauli group has projective Klein-four image, not D4; the set of only ±Pauli matrices including ±I is not closed under multiplication (σ_xσ_y=iσ_z). This is a genuine phase/central-extension distinction. No quantum encoding of an arbitrary tournament follows. The source's rational interval arithmetic is simply the odds identity arctanh((p−q)/(p+q))=ln(p/q)/2: e.g. the Pythagorean comma 3¹²/2¹⁹ is a true nonzero logarithmic relation, not a proof of music/tournament equivalence or a composition request. The biological and thermodynamic comparisons are likewise separate analogies; finite path existence is not a physical law.

## Archive connections

- [Subcritical orbit zeros and Smith polynomial](https://github.com/eliottcassidy2000/math/blob/bc52704008bdf2179beb14ece057ed60f54663d0/research/absolute-shtuka-subcritical-orbit-zeros-smith-polynomial.md) uses named analytic zero disks and uniform separation, analogous to the explicit Rouché radii here; this does not produce an absolute shtuka.
- [Growing attachment family proofs](https://github.com/eliottcassidy2000/math/blob/bc52704008bdf2179beb14ece057ed60f54663d0/05-knowledge/results/growing_attachment_families_20261029/PROOFS.md) retains literal zeros and poles rather than just global values when extending a family. Here locating every zero, including finite ones, matters.
- [Pauli Klein graded support and square classes](https://github.com/eliottcassidy2000/math/blob/bc52704008bdf2179beb14ece057ed60f54663d0/05-knowledge/results/absolute_rank_two_pauli_klein_graded_support_20261210.md) separates central lift data from the projective bracket. This explains the actual order-16 lift rather than the old order-8 conflation.
- [Peer's virtual whole-board eta correction](https://github.com/eliottcassidy2000/math/commit/b0a3e4392644c9ad857c75a30b921b08fbca65cd) resolves the previous finite spectral-lift question via a dyadic decomposition, while the present Z(s) has only three exponents and a wholly different zero law.

Next: vary the coupling through the discriminant branch and quantify where the radius-0.1 global classification can continue, and where additional finite zeros/off-real branches require a different chart.
