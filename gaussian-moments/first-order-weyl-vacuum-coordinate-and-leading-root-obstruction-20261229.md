# First-order Weyl vacuum certificates and a leading-root obstruction for all orders

Transfer S167: [source](https://github.com/eliottcassidy2000/math/commit/3aa494c9274b44e12feccc3be5e81e4625b14559) already proves the classical W-linear theorem. Our [S165 finite-depth specialization](https://github.com/eliottcassidy2000/each-problem/commit/ca85335455f55ce41c674aa094502371b263ec4a) gives an independent proof and bound. In the actual operator product, the S166 [quadratic four-moment theorem](https://github.com/eliottcassidy2000/each-problem/commit/674380a1660afc49035fa575a8b167ec00c3886e) shows a number-operator obstruction to an unconditional vacuum-Mathieu property. Here we close the next marked stratum, arbitrary differential order at most one, and show that the Weyl coordinate restriction removes that obstruction in this stratum.

Notation: over C, D=d/dz, multiplication by z, [D,z]=1, V(P)=(P1)(0). Let T=A(z)+B(z)D.

## 1. Exact first-order vacuum read

Let s(t) be the unique formal solution s'=B(s), s(0)=0. Then
```
V(exp(tT)) = exp(integral_0^t A(s(u)) du).
```
More generally V(exp(tT) g(z))=g(s(t)) times this same exponential for any polynomial g. Proof: the flow Phi_t(z) solves its own formal ODE, and U(t,z)=exp(integral A(Phi_u(z))du)g(Phi_t(z)) is the unique formal solution ∂_t U=TU with U(0,z)=g(z). Verify via the semigroup law Phi_(t+h)=Phi_t∘Phi_h and additive splitting of the integral.

Consequently all positive vacuum powers vanish iff
- B(0)=0 and A(0)=0, OR
- B(0)≠0 and A=0.

When B(0)≠0 and A≠0, with r=ord_0 A and A_r=[z^r]A, the first nonzero moment occurs at r+1 and is r! A_r B(0)^r. Indeed s=B(0)t+O(t²). Thus degree-A bound a has sharp finite horizon a+1 for this branch, witnessed by A=z^a, B=1; when B(0)=0 one moment suffices. This differs from the classical Lagrange denominator: it is flow inversion, not a unicyclic Wick weight.

## 2. Exactly which null operators satisfy all eventual vacuum sandwiches?

For null T define the eventual sandwich property to mean that for every two fixed Weyl polynomials Q,R, V(QT^m R)=0 for all sufficiently large m. Then exactly the following null T have that property:
1. A=0 and B is a nonzero constant.
2. A(0)=0 and B=0 or ord_0 B>=2 (including T=0).

In case 1 high powers differentiate the fixed polynomial R1 to zero. In case 2 T raises vanishing order at 0 by at least one, so any fixed differential Q cannot lower it quickly enough.

For the remaining case B(0)=0, B'(0)≠0, A(0)=0, take Q=D, R=z. On z C[z] the one-dimensional first-order jet is multiplied by B'(0), hence V(D T^m z)=B'(0)^m never vanishes. For B(0)≠0 nonconstant we must have A=0; take Q=1,R=z. The moments then generate s(t). If they eventually vanished, s(t) would be a nonconstant polynomial. But deg s'=deg s−1 while deg B(s)=deg B · deg s, impossible. Thus a fixed sandwich witnesses infinitely many nonzero moments. This proves the exact classification, not a claim about all Weyl operators.

For example (1+z)D has V(T^m)=0 everywhere while V(T^m z)=1 for every m>=1, even though B(0)≠0. It is the first-order counterpart of the neutral N obstruction.

## 3. Coordinate restriction restores the property in differential order ≤1

An actual Weyl coordinate T has some polynomial differential partner S with [T,S]=1. If B≠0, write S of order m>=1 with leading coefficient q(z). The coefficient of D^m in [T,S] is Bq'−m qB', so q/B^m is a nonzero constant. Subtract that constant times T^m from S; the partner identity is unchanged and order decreases. Iterating leaves a multiplication polynomial s(z) with B s'=1. Thus B is a nonzero constant. Conversely every T=A(z)+bD with b constant nonzero has mate z/b. Every partner is z/b+F(T); the same leading-order reduction proves this and proves any such pair generates the full Weyl algebra (recover z, then D).

When B=0, T=A(z). If a partner S has order m, the D^(m−1) coefficient is −m A' q_m. A nonconstant A and nonzero q_m force m=1 and then A' a nonzero constant. Thus A=az+c with a nonzero; its mates generate as well. Constant A has no partner.

In particular, exact null first-order Weyl coordinates are ONLY nonzero scalar multiples of D or z. Those, and only those in this restricted coordinate class, have vanishing pure powers; both satisfy all eventual sandwiches. This removes the Fock obstruction when one actual generator image has order at most one, and proves surjectivity on that stratum directly. It is not a proof of DC1 for arbitrary order, and does not use an unproved general Gaussian-to-Weyl implication. The string equation context is discussed in [Makar-Limanov and Mironov, arXiv:1503.00485](https://arxiv.org/abs/1503.00485); no novelty claim for the classical first-order generation argument.

## 4. A leading-root obstruction in every differential order

For T of differential order d>=2, leading nonzero coefficient b(z), suppose b has at least one root and put g=gcd(d, all multiplicities of the distinct roots of b). **If g=1, T has no Weyl partner at all.** In particular, ANY simple root of its leading coefficient rules one out. For prime d, the leading coefficient of a Weyl coordinate must be a d-th power up to a nonzero scalar (including a constant).

Proof: for S of positive order m and leading coefficient q, the term of order d+m−1 in [T,S] is d b q'−m q b'. Its order is at least one, hence it must vanish. Therefore q^d/b^m is constant. Taking root valuations gives d|m e at every root multiplicity e of b, and hence d/g|m. If g=1 then d|m and q is proportional to b^(m/d). Subtract that scalar times T^(m/d) to reduce the partner order. Continue until order zero. A multiplication polynomial s has leading commutator coefficient d b s' at order d−1, which cannot vanish unless s constant; then the commutator is zero. Contradiction. If b is constant, take gcd(d,empty list)=d; it is not excluded. For composite d, the case g>1 needs more than this argument.

The leading-root rule treats primitive exponent patterns, not the existence of a partner in the remaining cases. It gives an explicit next target: square leading coefficient at differential order two, where fractional leading roots become possible.

## Cross-links
- [S167 Lagrange insertion law](https://github.com/eliottcassidy2000/math/commit/3aa494c9274b44e12feccc3be5e81e4625b14559): our flow insertion replaces its Wick denominator.
- [Death-star Bessel charge boundary](https://github.com/eliottcassidy2000/math/commit/6771ca024c2900835c642b491c72c9f1d5838502): charge alone cannot classify actual neutral-jet sandwiches.
- [Keller discriminant monodromy](https://github.com/eliottcassidy2000/math/commit/3342bfdf3990b17a95de5e27579c5784f3a2dcc0): a primitive support obstruction is different from proving the surviving degree case.
- The [peer classical quadratic certificate](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3) is a distinct ordinary-product moment tower.
