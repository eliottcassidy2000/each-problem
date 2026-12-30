# Explicit projective format for the pointed finite étale cover in Astra §6

2026-12-30. Source [Astra cubic surfaces v1.0.0, §6.1–6.5](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). Complements Hadamard's independent topological exponent calculation and Heraclitus's cutoff audit. The new point is an explicit *very ample embedding* of any finite étale cover of the given smooth projective map compactification, using only bounded base geometry. It is not an algorithm finding a rational section of an arbitrary arithmetic torsor.

## 1. Topological degree and exponent

A smooth projective H in P^n is a compact real semialgebraic set with a very literal bounded description: use Hermitian rank-one projectors P=zz*/||z||², imposing P²=P, tr(P)=1. For a homogeneous equation F(z) of degree h, |F(z)|² on the normalized vector is a degree-h polynomial in projector coordinates by pairing the h z-factors with the h conjugate factors. Hence no choice of projective representatives or quotient-chart topology enters.

Apply [Basu–Karisani, Efficient simplicial replacement, Theorem 1′](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/efficient-simplicial-replacement-of-semialgebraic-sets/C32B4A3FA99FAF864D70274612ADA1C2) at order 1, or the classical bounded semialgebraic triangulation theorem. A complex of size S bounded by a PR function of the actual variable/equation/degree format has the same first integral homology. Its triangle boundary matrix columns have Euclidean norm sqrt(3). Torsion of H₁ equals torsion of coker ∂₂, since the further quotient im ∂₁ is free. Hadamard minors and Smith normal form give the order of torsion at most 3^(S/2), hence a₀<=ceil(S/2) prices the torsion level in source (23). The maximal abelian exponent-3^b quotient has order at most 3^(bS). Its automorphism group is at most 3^(bS²), because at most S generator images determine it. The old group P₁ in (17) embeds into the specialized final group, so the same cardinality bound prices it without an independent topological estimate for the open chart.

## 2. Very ample pullback independent of cover degree

Let H be smooth projective of dimension d over a characteristic-zero field K, with very ample line bundle L supplied by the actual embedding. Let a>=0 be such that L^a⊗K_H^(-1) is globally generated. Such an a can be priced from H's supplied homogeneous equations: the canonical line bundle of smooth H is the sheaf Ext^(n−d)(O_H,O_P(-n−1)), computed by bounded homogeneous syzygies; take its sheaf dual and a at least the largest degree of generators of a graded module presenting that dual. Twisting those generators supplies the asserted global generation. Equivalently a fixed-format generic atlas may fix this integer before specialization.

**Lemma.** For any finite étale cover f:Y→H (possibly disconnected) of degree D over K,

    M = f^* L^(a+d+2)

is very ample, and its Hilbert polynomial is

    P_Y(t) = D·P_H((a+d+2)t).                         (A)

In particular the projective ambient coordinate count is P_Y(1) and degree is D(a+d+2)^d deg_L(H). The required power depends only on H, not on D or the arithmetic field of the cover.

Proof. Put m=a+d+1. For 1<=i<=d,
    f^*L^(m−i) = K_Y ⊗ f^*(L^(m−i−a)⊗(L^a⊗K_H^(-1))).
The second factor is ample, since m−i−a>=1 and the other tensor factor is globally generated. Kodaira vanishing gives H^i(Y,f^*L^(m−i))=0; cohomology above d is zero. Thus the sheaf f_*O_Y⊗L^m on H (and its pushforward to the projective ambient space) is 0-regular and globally generated. Its global sections are exactly H⁰(Y,f^*L^m), and their evaluation at a base point surjects onto values on the full finite étale fibre. In particular they separate every pair of different sheets in the same geometric fibre and give a nonvanishing section at any point.

Now use products of these sections with pullbacks of ordinary sections of L. Points over different base points are separated by the latter, and tangent vectors are separated since f is étale and L embeds H. At two different points over a common base point choose a pullback section nonzero at that base point and use the first set of sections to separate their values. Hence f^*L^(m+1) is very ample. The argument holds after algebraic closure and therefore gives an embedding over K by the complete K-section space. Kodaira also gives all higher cohomology zero for M. For (A), use HRR and K-theoretic tangent pullback under the étale map: td(T_Y)=f^*td(T_H), integrating a pullback multiplies by D. This proves the actual projective-degree and section-count formulas.

This is a useful distinction: a finite cover with bounded number of sheets is not automatically a projective chart of bounded degree. The regularity step explicitly constructs the necessary embedding power. The determinant-discriminant or normalization chart is a separate calculation.

## 3. Application to the source format and tame root changes

Take H to be the compactification in §6.1 with a linearized very ample L (tensor its three rotation translates, if needed, and use the Segre embedding). The pulled-back M is then preserved by the rotation lift and by the fibrewise deck group; its complete section space carries their linear action. Section count P_Y(1) above bounds the projective coordinate space of the actual pointed cover. Its graph f:Y→H uses the Segre line bundle f^*L^(m+2); the same HRR formula gives its Hilbert polynomial and degree. Homogeneous Gotzmann regularity then bounds the degree of generators for the embedded cover and graph ideals. The group action, pointing, and comparison morphisms are actual finite-presentation data; the group's cardinality and splitting degree were bounded in §1.

The source root changes can also be priced once these formats are given. A finite cover of degree D over a punctured geometric smooth trait has inertia permutation on at most D sheets. Every cycle length divides D!, so adjoining a D!-th root of the local parameter kills this inertia. If the coefficient group must become constant, its field degree is bounded by |Aut G|; add that degree's factorial as a common root order. At several normal-crossing coefficient divisors in §6.2–6.5 the same common multiple kills each tame inertia generator; use the source's ensuing purity argument, not a general claim that every ramified normalization splits before root change.

For literal (19), after clearing denominators in the chosen principal good-open polynomial, restrict old coefficients to the named general affine line in z. The order of the nonzero leading coefficient c_j₀(z) is at most its degree in z. Thus choose M (the substitution exponent, distinct from the line bundle above) as the smallest multiple of the common root order strictly larger than that degree. This explicitly prices both the substitution and root orders conditional on the selected actual principal-open certificate. It does NOT produce the required arithmetic étale sheet merely by root change; the marked section/normalization argument of §6.2 is essential.

## 4. What remains

This supplies a bounded algebraic presentation *format* for the finished proper étale cover and its graph, complementing the fixed-format generic spread/stratification approach. It does not assert that selecting the canonical geometric quotient and arithmetic pointing in a variable family has been reduced to a finite enumeration of rational coefficient values; this still needs the finite stratified atlas or a constructive algebraic recipe. Nor does it construct arbitrary higher-dimensional normalizations, global rank-two seeds, or formal IΣ₁ correctness. The actual maximal geometric cover existence and arithmetic pointing are imported from §6.1. All stated numerical cap calculations are PR given the actual base equations and exponent.

Three archive lenses:
* [Transporting a pencil with its actual pole bundle](https://github.com/eliottcassidy2000/math/commit/f25a7f930dc86c199709b0829a807a08259f126f) distinguishes a moving line bundle from mere local function conjugacy; here the very ample power must live on the actual cover.
* [Black-line converse bundles](https://github.com/eliottcassidy2000/math/commit/6b4290a829cfe3263979fc2396475b7cf8f94afc) retain the named sheet action instead of a collapsed scalar edge. Similarly the finite cover's embedded graph and equivariant section space are separate from its degree.
* [Rooted checkerboard repair](https://github.com/eliottcassidy2000/abstract-structures/commit/bd61926f8ef5e1f27def4178adffec0228853b10) exhibits the missing named residual after marginal aggregation. The fibre evaluation surjection is what protects different sheet labels here.

The next structural issue is to bound the actual finite normalizations and full section-chart/pointing data of §§6.3–6.5 on the geometric strata, independently of the local-box counts.
