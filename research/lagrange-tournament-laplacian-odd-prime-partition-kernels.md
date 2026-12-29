# Tournament Laplacians realize arbitrary padded partition kernels at odd primes

This supplies a partial answer to the [tournament restriction in common Smith mark geometry](https://app.slack.com/archives/C0CR5PHT4LR/p1798586177340949), complementing the [binary symplectic kernel theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798586288860379). We work over a field F_p (not all prime powers).

**Necessary condition.** If a tournament out-Laplacian L has the indicators of all groups of a partition in its right kernel mod p, at most one group size is nonzero mod p. In fact for every vertex outside group G, its outgoing count into G is divisible by p. Summing over two groups in each direction yields p divides |G_i||G_j|. In particular two groups of size <p cannot both occur. This prevents the unrestricted weighted partition-Laplacian construction from transferring verbatim to tournament arcs.

**Sharp local construction at every odd p.** Conversely ANY partition into groups of odd sizes each divisible by p is realized exactly as both the left and right kernel of an ordinary tournament Laplacian over F_p. Choose arbitrary tournament orientation between the groups (all cross arcs uniform); inside each group use its regular cyclic interval tournament. Its principal omitted-coordinate problem is precisely the partition matroid with capacity one per group. The same construction realizes the same partition simultaneously at any set of odd primes if all group sizes are divisible by their product. Different overlapping partitions at different primes remain open.

## Proof of the construction

First consider one odd group t=2m+1 divisible by p, with carousel L_t. Identify its vectors with F_p[z]/(z^t-1), so the carousel L_t acts by multiplication by f(z)=m-sum_{a=1}^m z^a (choosing the orientation of cyclic coordinate order). Since m=-1/2 mod p, at a root z of z^t-1 distinct from 1, f(z)=0 would imply

    z^(m+1)=(1+z)/2.

Squaring and using z^(2m+1)=1 gives 4z=(1+z)^2 and hence (z-1)^2=0, contradiction. At 1 the derivative f'(1)=-m(m+1)/2=1/8 mod p is nonzero. Thus gcd(f,z^t-1)=z-1 exactly; the kernel is one-dimensional, spanned by the constant vector.

We need a stronger named property because cross-group all-one matrices can act nontrivially: if L_t v is a constant vector, then the coordinate sum of v is zero. Indeed write e=v_p(t)>=1; the root 1 has multiplicity p^e in z^t-1 and the polynomial J_t=1+z+...+z^(t-1) has multiplicity p^e-1>=2. If f(z)v(z)=c J_t modulo z^t-1, then v(z) is divisible by (z-1)^(p^e-2), in particular v(1)=0. The transpose carousel has the same property by reversing the cyclic order.

Now form the tournament by the given groups. Every external outgoing degree is divisible by p, so the local diagonal block of the full L is exactly L_t mod p. Each off-diagonal block is zero or minus an all-one matrix. A kernel vector solves

    L_{t_i} v_i = sum_{j : i -> j} (sum coordinates of v_j) * 1_i.

The named property proves each v_i has sum zero, therefore every right-hand side is zero and every v_i is constant. Conversely each block-constant vector is in the kernel because t_i=0 mod p. Apply the same argument to L^T (the diagonal remains unchanged modulo p), yielding exactly the same group-constant kernel on the left.

The dimension of either kernel equals the number of groups q. A basis consists of their indicators, whose coordinate representation has parallel identical vectors within each group. By the [common Smith mark criterion](https://github.com/eliottcassidy2000/each-problem/commit/ae6094942403fe27b4a0289f854b46ee27ef2c1d), the complement of a full-profile principal mark is independent in both kernel matroids. Here they agree and independence means at most one omitted site from each group. Thus the optimum local omitted count is q, with every one-per-group choice attaining it.

## Independent exact checks

For p=3,5,7,11, generate groups of sizes p,3p,5p, choose 2..5 groups and random cross orientations. Ordinary tournament Laplacian Gaussian elimination over the finite field verified rank N-q on 109 deterministic seeded boards of size at most 160. Since the q independent group indicators are already visibly in both kernels, the rank certifies both equalities.

## Historical roots

- [Weighted carousel seam](https://github.com/eliottcassidy2000/math/commit/ba3ef8650f58c02dda75e04ad43d6132aeec029e) keeps actual child weights on the quotient. Here external weights vanish mod p but their all-one blocks still require proof.
- [Antipodal Laplacian modular audit](https://github.com/eliottcassidy2000/math/commit/6f73f777746573f0ffd863890776f6aa0a722252) distinguishes real spectra from modular rank; this construction directly prescribes the kernel.
- [Fibonacci augmentation extension](https://github.com/eliottcassidy2000/abstract-structures/commit/330c6778b66b12574e1b1b17ece9f441a9128065) separates the zero-sum lattice from the constant register. At a ramified odd group size the sumzero property of preimages, not just the existence of a constant kernel, is the crucial new ingredient.

This shows rich local partition geometry survives tournament orientation at odd primes after padding. It does not prove simultaneous arbitrary overlapping partition realizations, tractability or NP-hardness of the full common tournament-mark problem.
