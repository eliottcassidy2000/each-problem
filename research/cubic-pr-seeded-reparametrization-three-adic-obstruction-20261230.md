# A 3-adic degree obstruction to universally neutral seeded reparametrizations

This is a structural obstruction to one possible improvement of the [bounded-contamination sieve](https://github.com/eliottcassidy2000/each-problem/commit/472ccb32489f38411aa5413e87427b5354a18d1b), not a proof that all seeded searches must fail.

Work over the actual upper field k of Astra §9.4, containing μ_3. Assume its two branch splitting groups contain the independent product S_d × S_s specified in (29), where both d,s are divisible by 3. Write f(t) for the first monic, irreducible, separable branch polynomial. Let B be the second branch set, a transitive S_s-set; it need not be described by a single coordinate on the base curve. Let h:P¹→P¹ be any nonconstant rational map over k of degree m prime to 3. For any finite bank of local parameter conditions on a new variable t which contain a nonempty open product, there are arbitrarily large fresh primes at which additional compatible local conditions force v(f(h(t))) not divisible by 3 while Frobenius fixes **no** second branch point. Thus a prime-to-three rational reparametrization cannot make *all* remaining noncube factors neutral, even if one only asks for the second branch rational-point gate.

## Proof

1. Let α be a named first branch root and E=k(α). The second branch splitting field has full S_s over E by the independence of the two branch actions. Decompose h^{-1}(α) over E as closed points β_i with residue degrees d_i and ramification multiplicities e_i. Since h is a finite degree-m morphism,

       Σ_i d_i e_i = m.

   At least one term is not divisible by 3. Retain a β of residue degree d_β and multiplicity e both prime to 3. It lies in the affine coordinate t since h(∞) is k-rational whereas α is not. Also k(β) contains E because α=h(β).

2. Let L=k(β), and take a finite Galois compositum Ω/k containing L and both branch splitting fields. The image H of Gal(Ω/L) on the second branch set is a subgroup of S_s of index dividing [L:E]=d_β: this is the elementary index formula via the surjective S_s image of Gal(Ω/E). In particular that index is prime to 3. Hence H contains a Sylow 3-subgroup of S_s. Because 3 divides s, S_s has a fixed-point-free element of order 3 (a product of s/3 disjoint 3-cycles). Such an element belongs to some Sylow 3-subgroup, and conjugacy of Sylows gives an element of H of that same cycle type.

   Lift it to σ∈Gal(Ω/L). This named automorphism fixes β and α, but has no fixed point on B.

3. Chebotarev supplies arbitrarily large unramified primes v of k with a **named** prime above v of Frobenius σ. Exclude all bad primes of the models, all coefficient denominators, the discriminants separating the distinct geometric points of h^{-1}(α), and the prescribed local bank. Since σ fixes β, its reduction is a k_v-residue point at which f(h(t)) has zero of multiplicity exactly e. It is not a pole of h; all other factors are units after excluding collision primes.

   The simple minimal-polynomial root defining β is a unit-derivative root at good v. Hensel supplies an actual β_v∈k_v, and in its neighbourhood the rational function has expansion

       f(h(t))=(t-β_v)^e * u(t),  u(β_v)∈O_v^×.

   Choose t≡β_v mod v but not mod v². This is a nonempty local open with valuation exactly e, prime to 3. By weak approximation it can be imposed alongside every previously prescribed local ball. For every parameter in that new open, the seeded scalar f(h(t))^{-1} has a fresh ramified factor. If the seed formula includes a fixed old scalar, discard its support from the choice of v.

4. The second branch set has no residue point at v by the choice of Frobenius. At a good place of a smooth cyclic cubic cover Y→D with uniform simple branch character, a ramified scalar twist cannot have a k_v-point unless its base reduction is on the branch locus: away from the branch divisor choose an integral local trivialization of the Kummer line; the defining section is a unit, and its valuation after multiplication by a scalar of valuation nonzero mod 3 cannot be a cube. Properness extends any D(k_v) point to the valuation ring. Thus the selected extra prime obstructs the second local point, not just an incidental Selmer rank equality. This argument needs actual good models and v not over 3, as in the source.

The proof works for any rational reparametrization with at least one factor of h^{-1}(α) whose residue degree and multiplicity are both prime to 3. A map of degree divisible by 3 might evade this necessary condition, but we have not constructed one evading all extra-place obstructions. Nor does the theorem rule out finding some t with all extra factors neutral: it shows that imposing finitely many local balls plus this reparametrization cannot guarantee the property for *every* admissible t.

## Quantitative version of the obstruction

Given explicit h,f,branch fields, the field Ω and σ may be bounded by the degree/height, splitting-field and finite group computations used previously. Append a quadratic field ramified at the finite forbidden rational-prime bank and use effective Chebotarev to bound a witness prime (or over k take the normal closure over Q and a Frobenius element fixing k pointwise, with the same marked-place argument). CRT/weak approximation and Hensel then bound a *bad* seeded parameter. Thus the obstruction can itself be certified by finite algebraic data.

Sources: [Astra §9.4, (29), §10.2](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex); [neutral gate](https://github.com/eliottcassidy2000/each-problem/commit/bbc46f01ca0c0f2f93400e73baf557431de28102); [Ahn–Kwon effective Chebotarev](https://www.numdam.org/item/AIF_2019__69_3_1411_0/).

This reveals the exact 3-adic meaning of the degree budget: the same prime-to-three degree condition that allows a cubic zero-cycle to descend prevents a rational precomposition of that degree from automatically repairing all local second-cover failures.
