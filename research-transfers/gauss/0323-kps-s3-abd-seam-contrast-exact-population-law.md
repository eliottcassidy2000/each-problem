# Exact seam contrast for the old A–B–D near-cancellation

Transfer 323, [March KPS S3](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363), OPEN-Q-011. Its random n=7 sample gave mean A−D≈0.097 but individual large failures. The near-cancellation is not per-board algebraic; nevertheless the **population mean is exactly zero at every order**, and the marked fluctuation has an exact quadratic observer.

Let U=T−v, l=|U|. For the core, Q(a,b) is the number of ordered pairs of nonempty disjoint directed paths covering U, first ending at a, second starting at b. For a→b in U let w_ab=number of Hamilton paths of U using that arc, so w_ab=Q(a,b): cut/solder at that arc. Set γ_ab=Q(a,b)−Q(b,a) on the directed arc a→b. Write x_a=1 if v→a, and y_a=2x_a−1. A is the archived TypeII count over U Hamilton paths and D=(H(T)−H(U))/2 by the established OCF vertex-deletion identity.

**Theorem.**
    A−D = (1/2)Σ_(a→b in U) γ_ab x_a(1−x_b)
        = (1/8)[Σγ + Σ_a div(γ)_a y_a − Σ_(a→b) γ_ab y_a y_b],
where div is signed outflow minus inflow. Thus conditioned on U with fair independent apex contacts,
    E(A−D |U) = Σγ/8 = [2(l−1)H(U)−F₂(U)]/8,
    Var(A−D |U) = [Σ_a div(γ)_a² + Σ_arcs γ²]/64.
Here F₂ is the number of ordered covers by two nonempty paths. The variance is an exact Walsh sum, not a small-n approximation.

Proof: Insertion of v into a core Hamilton path gives 1+#TypeII legal positions, by telescoping its alternating 0/1 apex word including its endpoint options. Total insertable paths = H(U)+A. All remaining paths go through a→v→b where the core has reverse arc b→a (otherwise deleting v would be a core Hamilton path). Cutting at v gives Q(a,b) such paths. After renaming the directed core arc as a→b, this missing count is C=Σ_(a→b)Q(b,a)x_a(1−x_b). Therefore H(T)=H(U)+A+C, D=(A+C)/2, yielding the formula. The quadratic expansion and orthogonality under independent fair y_a give the conditional moments. Finally Σ_(a→b) Q(a,b)=(l−1)H(U), while Σ_all ordered a≠b Q(a,b)=F₂(U). QED.

The conditional function is identically zero for all possible apex orientations iff every γ_ab=0 (all its degree-two Fourier coefficients must vanish). This characterizes exactly when the old TypeII equality holds for an entire one-apex cube, not merely at one board.

## Exact population cancellation
If the core itself is uniformly random, the quantity Q(a,b) does not depend on the orientation of the pair {a,b}, because the two endpoints belong to two distinct paths. The same is true for Q(b,a). The fair orientation of that edge changes the chosen arc's γ sign without changing either Q. Hence EΣγ=0; in particular E(A−D)=0 for all n, even though the conditional mean and variance need not vanish. Alternatively E A=(n−2)(n−1)!/2^n from (n−2) eligible positions and probability 1/4 of TypeII, and E D equals this by the usual random Hamilton count mean. This establishes the statistical cancellation the old sample was trying to see.

The pairwise contrast is a more useful object than old separate A−B/B−D means: it explicitly isolates the noninsertable sector, which does not correspond one-for-one to a longer odd cycle. It also shows why approximate cancellation on average gives no proof of the per-board equality.

Archive lenses: [old Claim B alternating convolution](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db), [signed local skeins](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), and [quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The [S94 quantitative star MaxCut obstruction](https://github.com/eliottcassidy2000/each-problem/commit/58a00667f8295c3f2c835969286ca9cc4c987b62) uses the sum Q(a,b)+Q(b,a); this new observer uses the **difference**, so the two exact Walsh laws are complementary. No new OCF proof or native Collatz descent follows.
