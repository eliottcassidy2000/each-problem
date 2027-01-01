# Ordered Hadwiger–Nelson reading VI: §9, exact prime-power mesh quotient metric and first collision shell

Owner-supplied 248-page PDF, 1,786,180 bytes, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75. Identical [public pinned PDF](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Personally read full §9 pp36–46, including Fig.5 sign/rail chart and §10 transition. Personal ledger now 9/47. This is source reading and a scoped mathematical extension, not SAT replay.

## §9 docket

Proposition 9.1 is one-sided: every actual cover and simultaneous sample extends to a Fan model, including monadic slots with fixed observations. The formal mesh has h phases, each an A2 hexagonal step system; distinct formal locations may map to the same physical point. Regular sample recurrence is simultaneous per phase and sense, not separate per rail. Vertex palettes, blockers, live pair graph, contact probes, alternating reachability, beam choices and recurrence core/union are carried explicitly. §§9.3–4 distinguish approaching cells and arriving rails using the angular deflection ±arcsin(r/2), with the five-atom two-rail sign chart. Completeness of tangents, through tangents, interface edges needs the different limiting witnesses; the through-rail confinement argument cannot be replaced by arbitrary point perturbation. §9.5 fuzzy halves select pointwise strict projection after a small offset; the two opposite beams exclude the sampled palettes, probes and tame shared colors. §9.6 arc law uses through colors for exclusion throughout a side and tangent colors for point-stroke exclusions; they are not interchangeable. §9.7 twist rule compares opposite iterated signs and uses connected through components, with separate bond constraints for two rails; side_hints adds strict-side probe and intermediary-path witnesses. Fixed vertex and fixed-phase samples share global truth while patch and auxiliary choices can vary across slots. None asserts that every Boolean model is a physical configuration.

## Prime-power specialization of the formal mesh

Choose equally spaced directions, h=p^a with prime p>3 and a≥1, ζ=exp(2πi/(6h)), η=ζ^h. Let O=Z[η], whose unit steps are the six sixth roots. Formal addresses are P(T)∈O[T] of degree<h; evaluation at ζ is the physical displacement. For a+bη the shortest hexagonal step length is
    N(a,b)=max(|a|,|b|,|a+b|)=(|a|+|b|+|a+b|)/2.
Indeed opposite-sign coordinates can use the step (1,−1) to cancel the smaller absolute value, and same signs use the basis steps; the norm supplies a matching lower bound. The full address norm sums these lengths over phases.

Ramanujan's [prime kernel result](https://app.slack.com/archives/C0CR5PHT4LR/p1798832937946829) and Gauss's [all-h shortest-collision theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798832989068029) are inherited peer results. Extend the exact metric, not merely the rank or shortest nonzero kernel.

Write b=h/p, and select λ∈μ6 with λ^p=η. Then the monic polynomial
    Q(T)=(T^h−η)/(T^b−λ)
        = Σ_(j=0)^(p−1) λ^(p−1−j) T^(b j)
annihilates ζ: ζ^b is a primitive 6p-th root, not a sixth root. Its degree h−b is [Q(ζ):Q(η)]=φ(6h)/2, hence Q is minimal over Q(η). Division by the monic Q gives that the integral kernel consists exactly of Q(T)R(T) with R∈O[T] of degree<b. Its b independent residue fibers of exponents i mod b consist of p coordinates, and in each the kernel coefficients differ by fixed sixth-root unit factors. Multiplying each coordinate by the inverse of that factor is an isometry of its hex norm. Thereafter the physical quotient is the direct product of b copies of
    O^p / {(w,...,w): w∈O}.
This is an integral diagonal-repetition quotient. It recovers rank 2(h−b) and minimum kernel norm p, with 6b oriented minimum kernel vectors.

## Exact quotient distance, no infinite representative enumeration

In any normalized p-fiber with representative coordinates x_j=(a_j,b_j), the shortest formal address length representing its physical displacement is exactly
    min_(s,t in Z) Σ_j N(a_j−s,b_j−t)
  = min_(s,t in Z) (Σ|a_j−s|+Σ|b_j−t|+Σ|a_j+b_j−s−t|)/2.
Sum these minima independently over the b fibers. This follows from the complete integral kernel, not just a necessary quotient relation.

The minimum can be obtained by checking O(p²) candidate centers: intersect two nonparallel lines from the three families s=a_j, t=b_j, s+t=a_j+b_j. The objective is affine on each closed cell of this line arrangement, continuous and coercive. A global minimum lies in a bounded minimizing face of some closed cell and hence can be attained at an arrangement vertex (a constant face can be moved to its boundary; no infinite minimizing ray by coercivity). All such vertices integral, because the two independent line normals have determinant ±1. This proves exact real-to-integral rounding for the hexagonal median at every address, not an approximation by Euclidean median. Direct evaluation costs O(p³) elementary operations per fiber, with no dependence on the magnitude of the coordinates except their bit length. Flat strings of minimizers can occur.

## Sharp first collision shell (new exact count)

Let p=2k+1 and take the formal address ball of radius R=k+1 around zero. If two addresses of this ball have the same physical displacement, their difference belongs to the kernel and has norm ≤p+1. Thus precisely ONE fiber can change, by one common unit w on its p coordinates; any two-unit diagonal or two changed fibers cost ≥2p. All unchanged coordinates must be zero, because they cost twice their own lengths in the sum of the two address norms, while the changed fiber already costs ≥p.

For a fixed changed fiber and fixed oriented unit w, choose one of the two colliding addresses with coordinates x_i. The pair of local distances N(x_i),N(x_i+w) has sum ≥1.
- With zero extra cost, each coordinate is 0 or −w. The number of negative choices is k or k+1, so there are 2 binom(p,k) addresses for this ordered displacement.
- With one extra cost, exactly one coordinate is at distance one from both 0 and −w. In the triangular lattice adjacent vertices have exactly two common neighbors (the two equilateral triangles sharing that edge); the other p−1 coordinates are endpoints, split equally into k each. This gives 2p binom(p−1,k) addresses.

No triple collision occurs: relative shifts of three distinct equal-image addresses must lie in the same changed fiber (otherwise two of them differ on two fibers). Each coordinate's distances to three distinct translated points sum to at least two, since at most one distance is zero and other nonzero graph distances are ≥1. Total lengths of three addresses would thus be ≥2p, but 3(k+1)<2p for p>3. So every colliding class is a doubleton. Count oriented differences and divide by two, giving exactly

    C(h) = 6 (h/p) [binom(p,k) + p binom(p−1,k)].

There is no collision at radius k, by the p minimum kernel norm. At R=k+1 these are precisely all doubleton fibers; every other image class has one formal address in the ball. The total formal ball count is
    [t^R] (1+4t+t²)^h / (1−t)^(2h+1),
because one hex shell of positive radius r has 6r points and we take the product and cumulative count. Thus subtract C(h) to count distinct physical points at the first collision radius. For h=5 one gets R=3, 4,141 addresses, 240 doubletons, 3,901 distinct points. For h=7 R=4, 110,041 addresses, 1,050 doubletons, 108,991 distinct points. For Fermat phases h=17 the first collision radius9 has 6[binom(17,8)+17 binom(16,8)] = 1,458,600 doubletons. These are exact integers; no claim that the source Fan test uses balls of these radii.

The two shared equilateral triangles literally account for the one-extra shell, alongside the 5 and 17 Fermat-prime collision thresholds. For general composite h with several primes, the minimum relation is inherited from Gauss, but this near-minimal doubleton classification is not asserted here.

## Exact replay

Enumerated every formal address of radii2,3 at h=5 and radii3,4 at h=7; use shell N(a,b)=r and recurse over coordinates with a remaining radius budget. Normalize each quotient key by subtracting the last coordinate from the others, then count fiber sizes. 126,226 addresses in total, with histograms:
    h=5,R=2: 451 singles.
    h=5,R=3: 3661 singles, 240 doubles.
    h=7,R=3: 11593 singles.
    h=7,R=4: 107941 singles, 1050 doubles.
No triple. This exact integer replay does not test floating-point positions or the Boolean verifier. The h=17 value follows from the theorem, not explicit enumeration.

## Three source archive lenses

Actual source draws at 687c3017d0d196dd2b09f51bebb17da29016f407:
- [Two triangles, one lattice](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/the-god-tridiagonalized-two-triangles-one-lattice.md) suggests the coupled hexagonal norm rather than a square Euclidean norm. Only the lattice observation is invoked, not the reflection's speculative LRC equivalences.
- [Moser lattice bridge ring](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/the-moser-lattice-is-the-bridge-ring-s4.md) separates physical 2D geometry from a higher-rank formal number-field address; the exact diagonal quotient provides another such separation.
- [Hex packing versus hidden integral isogeny distance](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/kaczynski_hexagonal_crt_two_isogeny_exponents_20261214.md): similar planar metrics can hide very different integral transport, motivating literal address-length optimization.

Next §10 pp46–57. The HN proof intentionally retains multiple formal locations for one physical point; deleting or merging rails requires preserving the full actual sampling obligations. The quotient metric and shell count alone do not justify changing the solver or any geometric exclusion.
