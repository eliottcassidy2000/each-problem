# Seeded cubic twists: exact neutral-prime gate and a root-weighted density

2026-12-30. Extends [Shannon's seeded scalar u=1/f(t) construction](https://github.com/eliottcassidy2000/each-problem/commit/c7849dbfb172e6c5290af135d0681b995b2a128e) and [Astra §§10.2–11.1 joint local Selmer variation](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). This identifies the precise global prime-factor constraint for one seeded Selmer step. It does not guarantee that an arbitrary admissible scalar class has a seed.

## 1. The exact harmless extra-prime gate

Work away from the finite old bad/support bank, over the cyclotomic field k, at a good place of residue characteristic not 3. Let F be its Frobenius and V,T,U be Astra's coefficient modules; denote v=dim V^F, t=dim T^F, a=dim U^F, and e the common rank of its connecting maps D_F,E_F.

The old and ramified-twist local Kummer conditions have equal dimensions v,t,a. Their intersections have dimensions 0,e,e respectively (source Lemma Kummer images at a ramified twist). Consequently **all three local Kummer subspaces are unchanged if and only if**
    v=0,   e=t=a.
This is a test of the actual subspaces, not just equality of their dimensions. For retaining the marked local degree-one norm condition one must also check source's local branch/third condition; the condition v=t=a=e=0 plus a fixed branch label on both covers is a particularly simple sufficient subclass: the first fixed label supplies a rational ramification point, the second fixed label supplies a point and its required ordinary third exists because U_F=0. At unramified good twists the source's unramified local conditions are unchanged.

For the first monic branch polynomial f of degree d divisible by 3 and a proposed seed t0, set the additional scalar w=(u d0 f(t0))^(-1) modulo cubes, so the new first-cover equation has the point (t0,1). Any extra good prime with v(w) not divisible by 3 must have t0 integral: for nonintegral t0 the valuation of f(t0) is d v(t0), divisible by 3. Here the old scalar u d0 and leading coefficient are units away from the finite bank. At an integral extra ramified prime, reduction f(t0)=0 forces a fixed first branch label.
Thus a sufficient seed-preserving one-step condition is:
- at the intended prime and old finite bank obtain exactly the prescribed local cube classes;
- every *other* prime with noncube valuation of w passes the neutral gate and the marked local-point/norm conditions.
Then the global Selmer variation is exactly the intended variation, because all additional local Kummer subspaces remain literally the old ones. The independent non-torsion avoidance in Shannon's construction can be imposed on the seed. This does not solve the search for t0 satisfying the second condition, and still only seeds the first curve, not the independent second Prym.

## 2. An explicit safe subclass with computable density

In the actual joint Galois group (29) over k, the linear quotient is S_d × S_s × Sp(2h,F_3), with all compatible translations. Use the following subclass of good primes:
- first branch type (1,d-1);
- second branch type (1,s-1);
- no fixed nonzero vector in U under the symplectic component.

A permutation of either branch set with a fixed label has invariant dimension (#cycles-2) on the augmentation module modulo constants, by the source's literal marked quotient formula. The two branch types therefore give v=t=0. The symplectic condition gives a=0 and hence e=0. Since both branches have fixed labels and U_F=0, this subclass meets the local-point/norm requirement above.

Its exact Chebotarev density over k is
    nu(d,s,h)= Q_h / ((d-1)(s-1)),
where Q_h is the proportion of Sp(2h,F_3) with no fixed nonzero vector. Indeed the proportion of cycle type (1,d-1) is 1/(d-1) for d>=3, and likewise on s; the three coordinates have the full independent product image in the source, the translation bank has constant fiber size. For split primes of K the density conditional on splitting in k is the same. For the joint prime/integral *root* distribution the coefficient is also nu: weighting by the number of fixed first branch labels multiplies this subclass by 1 and the total root weight of uniform S_d has mean 1. This is for the explicit sufficient subclass, not a count of all neutral primes.

### Exact fixed-free symplectic proportion

For odd q and genus h put
    Q_h(q) = sum_(j=0)^h (-1)^j q^(-j^2) / product_(i=1)^j(1-q^(-2i)).
We give the finite group proof to make the density quantitative without a random-independence assumption.

Möbius inversion on the lattice of F_q-subspaces says that the indicator of zero fixed space is the sum over pointwise fixed subspaces W of (-1)^r q^(r(r-1)/2), r=dim W. (The subspace Möbius formula follows by the q-binomial identity sum_j [r choose j]_q*(-1)^j q^(j(j-1)/2)=0 for r>0.) Average over the finite symplectic group. Subspaces are classified by nondegenerate rank 2a and radical dimension b, embeddability a+b<=h. By Witt extension, the group is transitive on each such type and the setwise stabilizer surjects onto its form-preserving automorphism group. That group has order
    q^(2ab) |GL_b(F_q)| |Sp_(2a)(F_q)|,
by the radical block, symplectic quotient block and free cross entries. Therefore the entire contribution of the type is its subspace Möbius weight divided by this order (number of such subspaces times probability of fixing one pointwise).

Using the standard elementary order products for GL and Sp, this simplifies to
    Q_h(q) = sum_(a+b<=h) [q^(-2a)/prod_(i=1)^a(1-q^(-2i))]
                            * [(-1)^b q^(-b(b+1)/2)/prod_(i=1)^b(1-q^(-i))].
For completeness the ordinary generating series in h is 1/(1-z) times the two power series in a and b. Expanding each by its coefficient recurrence gives respectively product_(i>=1)(1-z q^(-2i))^(-1) and product_(i>=1)(1-z q^(-i)); cancel even factors. The remaining product over odd i gives coefficient (-1)^j q^(-j²)/prod_(i=1)^j(1-q^(-2i)). Dividing by 1-z proves the first finite formula.

For q=3 we get Q_1=5/8, Q_2=409/640, and Q_h alternates rapidly towards product_(i>=1)(1-3^(-(2i-1))) = 0.639004576637... . In all positive dimensions 5/8<=Q_h<=409/640 by the decreasing alternating term bound. Thus the explicitly safe root-weighted subclass is of size about 0.639/((d-1)(s-1)) even with large genera. It is not "most extra primes."

## 3. Finite local steering alone cannot certify the global seed constraint

Take an arbitrary finite bank of compatible local congruence conditions on t0, at which the prescribed ramification pattern has already been secured. Choose a fresh good prime of k over a split place of K with first branch cycle type (1,d-1), second branch identity, and symplectic fixed space zero. Such classes occur by full joint monodromy. The extra first root is simple. Its residue lift can be chosen to make v(f(t0))=1 (avoid the unique root lift to precision two); weak approximation/CRT combines this with all previously specified finite conditions, as well as any compatible archimedean open using rational t0. At that extra prime t=s-2>0 and a=e=0, so the neutral gate fails for the second module. There are infinitely many such new primes by Chebotarev.

This proves only that a finite local data prescription cannot, for all its allowed t0, force absence of nonneutral extra prime factors. It does not exclude a particular chosen t0 passing global factor checks, or an arithmetic prime-value/existence theorem that supplies one. The missing step in converting local seeded steering into a common-twist proof is exactly that *global restricted-factor* search (and then an independent seed for the second factor). This differs from the other sufficient route using a global analytic bound on the central coefficient.

## Three archive lenses
- [Joint full Pfaffian flag probability](https://github.com/eliottcassidy2000/math/blob/da645a99ce09ccda409eee67a34cb73c850f868b/05-knowledge/results/kaczynski_full_pfaffian_flag_joint_probability_and_paley_coprime_factor_20261212.md): one common marked flag is not independent at its rungs. Here the finite product in three Frobenius coordinates is justified by the actual source's joint group, while the distribution of all factors of f(t0) is NOT taken independent.
- [Marked wild twin lift density](https://github.com/eliottcassidy2000/math/blob/da645a99ce09ccda409eee67a34cb73c850f868b/research/wild-twin-twelve-vertex-marked-lift-density.md): exact invariant planes depend on retained balance data. The fixed-space Möbius sum here counts the whole actual symplectic action rather than separate tests at lines.
- [Chan–Pak paired central sieve](https://github.com/eliottcassidy2000/math/blob/da645a99ce09ccda409eee67a34cb73c850f868b/research/chan-pak-paired-central-sieve.md): one needs an actual joint arithmetic factor condition, not just a high surviving local density. The neutral gate identifies what any proposed polynomial-value sieve must retain; such a sieve is not constructed here.
