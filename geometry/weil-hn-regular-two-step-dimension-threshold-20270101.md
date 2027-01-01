# Hadwiger–Nelson §5: two-step spherical averaging, sharp 2→3 regularity

Read all of [regular.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/regular.tex) (from measurable colorings to regular covers; compact fields, minimizing supports, continuous averages, persistence and recurrence). Actual proof read, not a rerun of Lean/SAT. It invokes the external Transfer result for measurable colorability. We isolate the two-step smoothing in the compact-field and continuous-average lemmas.

Let S_d average translations by a uniform unit vector on S^(d-1). Put k_d for the density of the sum of two independent such vectors. For d≥2, with alpha=(d-3)/2 and c_d=Gamma(d/2)/(sqrt(pi)Gamma((d-1)/2)), its radial density with respect to Lebesgue measure is

k_d(x) = [c_d/|S^(d-1)|] |x|^(-1) (1-|x|²/4)^alpha 1_(0<|x|<2).

Indeed the cosine z of the angle between the vectors has density c_d(1-z²)^alpha; r²=2+2z gives dz=r dr and the Jacobian factor 1-z²=r²(1-r²/4). Divide the resulting radial density by sphere area times r^(d-1).

**Sharp theorem.** For 0<h≤1, the translation modulus M_d(h)=||k_d(·-he)-k_d||_1 for any unit e satisfies
- M_2(h)=Theta(sqrt(h));
- for every d≥3, M_d(h)=Theta_d(h), and more precisely M_d(h)=2 Pr(|X·e|≤h/2) where X is the sum of two independent uniform unit vectors.
- At d=3 exactly M_3(h)=h-h²/8 for 0≤h≤4 (and 2 beyond 4).

Proof in the plane: k_2(r)=1/(pi² r sqrt(4-r²)). The mass in r<2h is O(h), in r>2-2h is O(sqrt(h)). On the truncated annulus 2h≤r≤2-2h, extend by zero. Its total variation (radial derivative plus two jumps) is O(1+log(1/h)+h^(-1/2)), from |k_2'(r)|=O(r^-2) near zero and O((2-r)^(-3/2)) near 2. The L1 translation inequality for BV follows by integrating its directional derivative along segments (or first mollifying); the omitted masses contribute at most twice their mass. This proves the upper estimate as h→0. For the lower bound take the cap r≥2-h/4 and x·e≤-r/2: its entire translated-out part has |x-he|>2, since r²+rh+h²>4 there. The cap's angular measure is fixed positive; integrating k_2 in this outer shell gives a constant times sqrt(h). Thus no uniform Lipschitz bound for two-step planar averaging is possible.

For d≥3 the density is nonincreasing radially (alpha≥0). Its difference under shift has known sign on either side of the bisector x·e=h/2. Integrating the positive half yields exactly Pr(-h/2≤X·e≤h/2), twice which gives M_d. The projection of a uniform sphere direction has density c_d(1-t²)^alpha on [-1,1]; its convolution with itself is continuous, bounded and positive at zero. In d=3 this density is uniform, the convolution is (2-|t|)/4 on [-2,2], giving the explicit quadratic tariff.

By L1-L∞ duality, sup_{||f||∞≤1}|S_d² f(he)-S_d² f(0)|=M_d(h), attained for the sign of the translated density difference. For indicator or [0,1]-valued f the sharp supremum is M_d(h)/2. Thus the first spherical spatial smoothing changes from half-Hölder to Lipschitz exactly at ambient dimension 3. It is not a 3D extension of the coloring contradiction.

**Important separation:** the source bounds changes of Se_i using S²|f_j(·+h)-f_j| rather than just S²f_j. No uniform rate for that intermediate absolute-difference term follows from the kernel modulus. For a field of alternating strips of width h, f(x)=1_{floor((x·e)/h) even}, its h-shift complements f almost everywhere, and S²|f(·+he)-f|=1. This example concerns arbitrary bounded fields, not a weak proper coloring. The source only needs per-field continuity (local L1 translation continuity plus truncation). Persistence is an additional variational/Baire step, not obtained by this smoothing bound.

Related ideas: the two-tip rhombus tariff separates transverse and tangency behavior; here the boundary singularity changes exponent rather than simply losing both tips. [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain the actual shared input. [Square/triangle transition](https://github.com/eliottcassidy2000/math/commit/29d36f57856ee4e5f6778a79721307e1e994530b) is a separate discrete transition; the explicit kernel gives a genuine analytic dimension threshold instead. [Fine modal cancellation](https://github.com/eliottcassidy2000/each-problem/commit/f3f416ae8fc70c36c41437d666ec67e02ce57e67) cautions that smoothed means cannot bound a nonlinear residual. No claim of uniform convergence over regular covers or a new HN proof.
