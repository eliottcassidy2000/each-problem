# Rational deck Frobenius visibility and exact boundary-point congruences

Pass 595, frozen index 4306, [boxeph S150](https://github.com/eliottcassidy2000/math/commit/0d2a3fa0a8b8fbafa7649599361328b95b4e0018). The prior [transfer 781](https://github.com/eliottcassidy2000/each-problem/commit/da25fd1ac494b37b93b4217e27f46a5bdb4aa5a6) already proves polynomial deck poverty in every dimension and the Euler congruence for a rational deck group. This note extends the latter to finite-field points and keeps the Galois action on the group: no rediscovery claimed.

Let F be a Keller map over a number field K. Let L be a finite Galois extension of K over which a finite geometric rational deck subgroup D is defined, assume D stable under Gal(L/K), and suppose D acts faithfully. A rational deck means an automorphism of the function field over the target field, not necessarily an automorphism of the affine source. Over the algebraic closure use the normalization of the target in the source function field, as in transfer 781. The affine source U is an open subset of this normalization, D acts on the normalization, and
$$
 W=\bigcap_{g\in D}gU\subset U
$$
is D-invariant and D acts freely on W. The equalizer of an automorphism and identity over the separated étale map is open and closed; one fixed point forces identity on the connected open W. All statements descend to a model outside finitely many bad primes of K (spread the finitely presented open action, group-product equations and the empty fixed-loci; after localization the relevant algebraic identities and Nullstellensatz certificates remain valid). The Galois-stable group can be descended as a finite étale group scheme; outside the finite bad-prime set its geometric points are D and arithmetic Frobenius acts by an automorphism σ of D. The open W descends to the finite field, and its complement B in affine space is a proper closed subset, with bounded degree for all good primes. This uses the normalization only to obtain the characteristic-zero open; the finite-presentation spreading argument does not require normalization to commute with every special fiber.

Fix a good residue field F_q. For r≥1 let H_r=Fix_D(σ^r). Then:

1. Every geometric D-orbit in W with at least one rational point over F_(q^r) contains **exactly |H_r|** such points. Indeed if x is rational, g x is rational iff σ^r(g)x=gx, which by freeness is equivalent to σ^r(g)=g. This works for nonabelian D; H_r is a subgroup.
2. Exact finite-field boundary condition:
$$
 |B(\mathbf F_{q^r})|\equiv q^{nr}\pmod{|H_r|}.
$$
It is not just an Euler congruence or a numerical limiting shape. The free H_r-action partitions W(F_(q^r)) into |H_r|-element orbits.
3. Since F is constant on every D-orbit, regardless of additional collisions between orbits,
$$
 |\operatorname{im} F(\mathbf F_{q^r})|
 \le \frac{q^{nr}-|B(\mathbf F_{q^r})|}{|H_r|}
       + |B(\mathbf F_{q^r})|
 \le \frac{q^{nr}}{|H_r|}+O(q^{r(n-1)}).
$$
The constant is uniform for good primes: a single nonzero bounded-degree polynomial vanishes on B, and the standard finite-field polynomial zero count suffices. If |H_r|>1, all sufficiently large such extensions detect genuine collisions in the actual affine chart. At good primes also avoiding |D|, item 2 forces a rational boundary point whenever H_r is nontrivial. One cannot have an empty rational pole boundary at such a prime. The result survives descent to a prime-field extension even though some deck maps are not defined over the prime field.
4. If the action of Frobenius on D has order a, every extension level r divisible by a sees all of D. At such r the full debt q^(nr) mod |D| appears. At smaller r the accessible group may be strictly smaller. For cyclic D=C_l, l prime, with σ given by multiplication by c∈F_l^*, H_r has order l exactly when ord_l(c)|r and 1 otherwise. This is an exact extension-level observer clock, not a conjecture that D exists for a characteristic-zero counterexample.

For the arithmetic density of primes entirely splitting L/K, classical Chebotarev gives 1/[L:K]; on each such good prime H_1=D. Hence any nontrivial rational deck group of a fixed characteristic-zero Keller map gives a positive-density subsequence of primes with normalized image size ≤1/|D|+o(1). This says nothing about the converse, and is not the false single-prime criterion from earlier S144. It also does not imply that infinitely many bijective reductions are impossible when Frobenius has no visible nontrivial deck element. See [earlier height-aware modular correction](https://github.com/eliottcassidy2000/each-problem/commit/f5c3a0b57510933f650b13b9d7723447d3e4c9b8).

## Exact positive-characteristic control

For F(x)=x^(p^a)−x over F_p, W is the entire affine line, B empty, and D=(F_(p^a),+) acts by translations. Its Frobenius is z↦z^p and H_r=F_(p^gcd(a,r)). The image is a linear subspace of size p^(r−gcd(a,r)). The bound in item 3 is equality at every extension level, and the congruence is exact. It illustrates why prime-field numerical visibility and extension-level geometric group need not coincide, including noncyclic additive D. This is not a characteristic-zero deck example; there the polynomial-deck theorem forbids a nontrivial globally regular group.

A second model of invisibility under descent (étale open carrier, not affine-space Keller): on G_m in characteristic not dividing odd l, F(x)=x^l and D=μ_l. Frobenius acts by multiplication by q; the image size in F_(q^r)^* is exactly (q^r−1)/gcd(l,q^r−1). For l=5,q=2, visible group orders at r=1,2,3,4 are 1,1,1,5. For l=7,q=2 they are 1,1,7,1,1,7. The missing zero point is a literal boundary, not a characteristic-zero étale map of the full affine line.

## Links and remaining obligation

The [source Galois reduction](https://github.com/eliottcassidy2000/math/commit/0d2a3fa0a8b8fbafa7649599361328b95b4e0018), [ghost meridian principle](https://github.com/eliottcassidy2000/math/commit/81c74af7976afe35be305d23040ccd64741e8973), and [Euler defect ledger](https://github.com/eliottcassidy2000/math/commit/8bb74a3cd3ed5f1dba8ae195b715572ebe6f09c7) keep the actual missing site. Atlas [anti-involution marked quotient](https://github.com/eliottcassidy2000/abstract-structures/commit/bb839271fcde4f4fda5b630e414b7bed9a7bba7c) distinguishes literal fixed points from a quotient count. Peer [prime-power stride clock](https://github.com/eliottcassidy2000/each-problem/commit/9b73c05847291a2994b6b431614556de46b12ed9) similarly changes visibility with extension/stride, not geometric existence. Next: exploit a prescribed pole-component Galois action to contradict the boundary congruence uniformly across extension levels, or show the boundary Frobenius traces admit that congruence. Neither full rational-deck poverty nor JC2 is proved here.
