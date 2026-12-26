# Quantitative shrinking double-protection mixing from continued-fraction return density

Extends the [sharp fixed width>1 theorem](https://github.com/eliottcassidy2000/each-problem/commit/e49e3c66c47bebe0eef8315d4f56f5e750b6b15e), [Ramanujan thin independent-swap formula](https://github.com/eliottcassidy2000/math/commit/25ca6ed5f3882940ddf261c21e1b6136df261cf2), and Hadamard's exact Smith diagnostic of the shrinking bank. In the thin regime independent switch bits are already available; therefore one can get a much better moving-width rate than the fixed-chunk proof's exponentially small per-bridge constant.

Let λ=log₂3, u_j={λj}. In the thin independent-swap carrier δ=1+u_k, 0<ε=u_k<2−λ, the free indices j<k are exactly those with u_j<=ε, with normalized numerator switch vector w_j=(-Z_j/2,Z_j^-1) over m coprime6, Z_j=2^floor(λj)/3^j. This uses the verified thin-word formula; no assertion for arbitrary wider strips is needed here. Each free bit is independent fair under the uniform thin carrier.

Choose consecutive continued-fraction convergents a_i/r_i of λ with r_i>=2 and |λr_i−a_i|<ε/12, i=1,2. Also choose a convergent A/Q with Qε>=24 (Q may be one of those denominators or a later one). Suppose

**k>=2Q+2 max(r_1,r_2)+4.**

Then at all moduli m coprime6, the joint numerator law on this genuinely shrinking-width carrier satisfies pointwise discrepancy

**<= exp(-c ε k/m²)**

for an absolute c>0. This is useful whenever ε k≫m², subject to the explicit actual return-scale condition above. It does not require a uniform irrationality-measure estimate on λ. Record-low singleton carriers violate the return-scale requirement, as they must.

Proof. Let I=[ε/3,2ε/3]. For any j with u_j∈I and j+r_i<k, both j and j+r_i are eligible. Their phase difference stays in [0,ε] without wrap, so the ratio of the two named Z values is exactly 2^{a_i}/3^{r_i}. The determinant of the two switch vectors is a unit times 2^{2a_i}−3^{2r_i}. Consecutive convergents have unimodular exponent determinant and hence these two integer determinants are coprime (as in the fixed-width proof). Thus for every nonzero character modulo m, one of the two return types i has this property: at *every* eligible pair (j,j+r_i) with u_j∈I, at least one projected switch is nonzero. No independence of the Z_j phases is required.

Now every block of Q consecutive indices has at least εQ/3−3 >=εQ/6 starts in I. Indeed replace the rotation by the rational A/Q within that block, using its error <1/Q², so every actual point is within 1/Q of a translated equally spaced Q-grid. A grid point in the interval shrunk by 1/Q at each end remains inside the actual interval. Count the full Q-blocks among 1<=j<=k−1−max(r_i); the stated k condition gives at least c0 εk such starts. For the selected return type i, each projected switch index belongs to at most two of these pairs (as first or second endpoint). Hence at least c1 εk distinct switch bits have nonzero projection.

The exact independent-bit Fourier product gives |characteristic|<=cos(pi/m)^(c1 εk)<=exp(-c εk/m²). Finite Fourier inversion establishes the pointwise bound, uniform in the target. This also proves the earlier Smith generated-subgroup criterion g=1 under the return-scale condition.

The theorem retains actual irrational return times, rather than replacing them by generic equidistribution. Since ε=u_k may shrink, the continued-fraction denominators needed for the two safe returns need not fit below k. This is the precise unresolved transition: characterize the eligible indices on those shorter prefixes. No ordinary cycle, least-cycle height or full exponential-denominator conclusion follows.
