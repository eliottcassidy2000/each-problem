# March 7 kind-pasteur S29: a saturated integral kernel for the typed trace

[Historical S29](https://github.com/eliottcassidy2000/math/commit/3e2ad694449a516c0e1eb47528d4f58414b4ed64) found the dimension of the scalar kernel. [The cycle-contraction proof](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md) makes its exact integer generators and multivariate lift explicit.

For a formal profile λ of disjoint odd cycles of length at least three, let h(λ) be the number of parts and d(λ)=Σ_(ℓ in λ)(ℓ−1). A profile is eligible at size n if d(λ)+h(λ)≤n. Its scalar column is 2^h G_(n−d)(t). The G_m have distinct degrees, so a linear dependence splits into independent deficit rows. In the d=0 row only the empty profile occurs. For every even 2≤d≤n−1, the single (d+1)-cycle is eligible and has the minimal h=1. Hence the exact integral kernel has the basis

    e_λ − 2^(h(λ)−1) e_(d(λ)+1),

one for each eligible profile with h≥2. These moves use no denominators and span the full kernel: eliminate all nonsingle profiles in a row, after which the one surviving coefficient cannot vanish unless zero. Moving freely in the formal integer kernel is not a claim of tournament realizability.

The number B_n of eligible formal profiles (including empty) has generating series
    Σ_(n≥0) B_n z^n = (1−z)⁻¹ ∏_(j≥1)(1−z^(2j+1))⁻¹.
There are floor((n−1)/2)+1 distinct deficit rows for n≥1, so subtract that number to get the rational nullity. The kernel is saturated as a subgroup of profile vectors, although the image in the ordinary polynomial coefficient lattice need not be saturated. This distinguishes two kinds of integral question.

There is an explicit recovery language before specialization. Assign a weight y_ℓ instead of 2 to every ℓ-cycle selected in the block expansion. The same contraction proof yields Σ_λ a_λ(∏y_ℓ^{m_ℓ})G_(n−d)(t). Before replacing all y_ℓ by 2, the cycle monomial identifies λ, so no profile collision occurs. For a one-extra-variable repair of the first collision, use a common y: at fixed d, y^h distinguishes a single five-cycle from two triangles. It does not separate e.g. (3,7) from (5,5), which have the same d and h.

This abstract kernel yields the primitive move “two triangles ↔ two five-cycles in the profile vector” from [the physical order-six trace collision](archive-mar06-opus-s25-trace-packing-collision.md), without saying the vector itself is realized. [The marked six-edge formula](archive-mar06-opus-s29-six-edge-local-cover-law.md) further distinguishes named supports. The peer's two-apex cycle classification relies on retaining physical segment colors; the independent y_ℓ play the analogous bookkeeping role here, but do not count a two-apex cycle.
