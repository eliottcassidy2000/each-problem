# Remove the multiplicity-dependent sector aperture by a finite slope-cluster ladder

This strengthens [Lagrange's sector matrix bound](https://github.com/eliottcassidy2000/each-problem/commit/0464fec9212968c212ad01f1e61ec6e8e5d18990) and [the scalar quarter-sector tariff](https://github.com/eliottcassidy2000/each-problem/commit/145fc029dd8ec5b930c1e239b1baf32e8ade775e). It is a finite analytic matrix theorem with stated quantitative inputs, not a proof that the actual signed synthetic IV pivots satisfy those inputs.

**Theorem.** Let W(z) be a d×d holomorphic matrix on |z|<R, with entries bounded by M. Suppose ρ(W(z))≤1 on the sector |arg z|<θ, 0<|z|<R, with π/4<θ≤π/2, and ρ(W(a))≤1−η at a real 0<a≤R/2. Let m≥1 be the algebraic multiplicity of eigenvalue 1 at z=0, and supply a positive lower bound δ≤1 for the distance to 1 of all other static eigenvalues (δ=1 if none). Then the determinant's first nonzero coefficient is of order m and has an explicit positive primitive-recursive lower bound given rational conservative bounds on these inputs and any rational β with max(1,π/(2θ))≤β<2, taking strict inequality at the angular boundary if needed. In particular the aperture threshold π/4 suffices regardless of multiplicity and possible Jordan blocks. No uniform eigenvalue labeling on the full disk is assumed.

## 1. Quantitative eigenvalue gap and central cluster

Use the peer's matrix Blaschke product lemma: writing κ=π/(2θ), at 0<r≤a,
```
1−ρ(W(r)) ≥ (η/(4d))(r/a)^κ ≥ (η/(4d))(r/a)^2.
```
The second inequality uses κ<2; it gives rational inputs at rational r and does not lose the later sector exponent from Harnack.

Use a bounded characteristic-polynomial Rouché test on |λ−1|=δ/2 to choose r0>0, r0≤min(a,R/2), such that the central m eigenvalues stay inside this circle on |z|≤r0, isolated from the remaining d−m. For example the conservative polynomial sup bound B0=d!(M+3)^d on the λ-circle, plus Cauchy, gives a choice r0≤R(δ/2)^d/(8B0). If m=d the same separation argument simply keeps all static branches near 1. The cluster characteristic coefficients are holomorphic by symmetric contour functional calculus, even when its internal roots collide.

Write h_i(z)=1−λ_i(z) for these branches and G(z,u)=∏(u−h_i(z)). Sector stability plus the Puiseux conjugate argument forces every h_i to have positive integer leading order: nonintegral leading powers have rotated conjugate leading terms, one violating the half-plane sign on a ray. The real-ray lower gap with exponent κ<2 excludes integer order ≥2. Therefore all h_i have order 1, with finite nonzero slopes b_i (the slope need not be real when θ<π/2). If the coefficient of u^(m−j) is a_j(z), then a_j is divisible by z^j. The rescaled monic characteristic polynomial
```
K(z,v)=z^(−m)G(z,zv)
```
is holomorphic in its coefficients on the full disk, with roots μ_i(z)=h_i(z)/z for z≠0 and static roots b_i. Its coefficients on |z|≤r0/2 are bounded by some explicit B≥1, for example max(1, 2^m(1+δ/r0)^m), by applying maximum modulus to a_j(z)/z^j on the circle |z|=r0/2. On |z|≤r0/4 their change from zero is at most 4B|z|/r0 by Cauchy.

## 2. A hypothetical small-slope cluster cannot be too isolated

For any rational s in (0,1], consider a slope bank with no |b_i| in (s',s], where 0<s'≤s/4, and at least one |b_i|≤s'. On |v|=s/2 the static polynomial K(0,v) has absolute value ≥(s/4)^m: small roots have distance ≥s/4, others ≥s/2. Choose
```
R_s = min(r0/4, a, r0(s/4)^m/(8mB)),   a_s=R_s/2.
```
For |z|≤R_s the coefficient perturbation bound summed over |v|≤1 is ≤(s/4)^m/2. Rouché therefore isolates the nonempty small slope cluster of k roots of K on |v|<s/2 for the whole disk |z|≤R_s. The function
```
f_s(z)=(z/k) Σ_small μ_i(z)
```
is holomorphic on that disk, f_s(0)=0, and |f_s(z)|≤R_s s/2=:B_s. Inside the stable sector Re f_s(z)≥0, since it is the average of 1−λ_i(z) over the isolated cluster. At a_s its real part is at least η_s=(η/(4d))(a_s/a)^2 by the full spectral-gap lemma.

Now use the scalar powered-disk Harnack/Cauchy argument for f_s itself. On the narrower β-sector, Re f_s(a_s t)≥(η_s/2)t^β for 0<t≤1. Cauchy gives |f_s(a_s t)−a_s t f'_s(0)|≤(B_s/2)t². Choose a positive dyadic t_s≤1 with t_s^(2−β)≤η_s/(2B_s); rational-power comparisons give a bounded integer choice (take a larger exponent if needed). Then
```
|f'_s(0)| ≥ L_s := (η_s/(4a_s)) t_s^(β−1) >0.
```
In contrast all small slopes have |b_i|≤s', so |f'_s(0)|≤s'. Therefore such an isolated nonempty slope cluster cannot exist if s'<L_s.

## 3. Pigeonhole across a bounded ladder

Start s0=1. For j=0,...,m−1 compute the above tariff at s_j, and choose
```
s_(j+1)=min(s_j/8, (η_(s_j)/(8a_(s_j))) t_(s_j)).
```
This is rational, positive, ≤s_j/4, and strictly below L_(s_j), since 0<t≤1 and β−1<1. If the smallest slope modulus were ≤s_m, then among the m disjoint intervals (s_(j+1),s_j] one would contain no slope: there are only m slopes and at least one below or at the bottom. That interval's lower cluster is nonempty. Section 2 contradicts its emptiness. Thus every |b_i|>s_m. It follows that
```
|[z^m] det(I−W(z))| ≥ δ^(d−m) s_m^m.
```
Every choice is bounded by rational operations, integer powers and m iterations. For β=p/q rational, the dyadic exponent can be selected using (2q−p)j and the rational comparison against (2B_s/η_s)^q; one may take a size bound on its numerator and denominator rather than logarithms. This is PR in the explicitly supplied finite data. It is much coarser than the direct determinant remainder tariff when κ<1+1/m, but works for every κ<2 with a supplied static gap.

The threshold is sharp for a uniform slope bound in general even at m=1: exp(−εz−z²) is stable at angle π/4, has uniform disk sup and real gap, but first slope ε→0. Higher static multiplicities can repeat that scalar block. This theorem does not show that any actual synthetic even pivot passes sector stability or has a quantitative static gap or an effective cost-completed matrix/tail representation.

Three structural links: the singular-lattice primitive separation bank (finite bounded clusters instead of an unproved uniform global root spacing), the Gaussian orientation cube's named complementary sector, and the first-excess carousel window where a joint observation becomes locally scalar only after an actual gap is certified.
