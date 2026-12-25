# Transfer 607 — exact root-of-unity parameter field
Source: [KPS S116d2](https://github.com/eliottcassidy2000/math/commit/b6f4d97aae74a3dbb7caafc00ff895cf17edcd9f).

The polygon Cayley identity Q(exp(i theta))=i cot(theta/2) is correct. For every odd m (not just primes), the signed product of the m−1 finite cotangents is (-1)^((m−1)/2)/m: product(1−z)=m, product(1+z)=1 over the nonidentity m-th roots, so product Q=1/m. Even m has a zero and the identity vertex is a pole. Alkane C_(m−1)H_(2m) shares the cardinality 2m with D_m, not necessarily its molecular symmetry group. Constructibility of a rational interval and an m-gon are distinct. The five known Fermat primes do not exclude later ones.

## Exact spectral parameter law
The archived cubic is F_x(z)=z³−z²−xz−x. At x=−1 it is z³−z²+z+1, not (z+1)(z−1)². In fact F_x(−1)=−2 for all x. For a primitive m-th root z with m>=3, the unique parameter is

    x=f(z)=z²(z−1)/(z+1)=i z² tan(theta/2),  z=exp(i theta).

For any two unit-circle points u,v other than −1, equality f(u)=f(v) forces |tan(arg(u)/2)|=|tan(arg(v)/2)|, so v=u or v=u^(-1). In the latter case
    f(u)−f(u^(-1))=(u−1)(u⁴+1)/(u²(u+1)).
Thus the only distinct collisions anywhere on the circle are conjugate primitive eighth roots. On primitive m-th roots every conjugate is different except m=8, where the two conjugate pairs give x=1±sqrt(2). This proves

    Q(f(z)) = Q(z) if m>=3 and m!=8,
    Q(f(z)) = Q(sqrt(2)) if m=8.

Here Q denotes the rational field, not the Cayley transform. The source’s separate transfer polynomial has a genuine symmetry exception at 8, rather than a general cyclotomic degree loss. The only real parameter admitting a root of unity is x=0 (root 1), or x=1±sqrt(2) (primitive eighth conjugate pair). At those two quadratic parameters the third root equals x itself: F_x(z)=(z−x)(z²+(x−1)z+1) since x²−2x−1=0. The only rational case is x=0; the only parameters on the unit circle are x=±i (order four).

## Exact norm and integral levels
For m>=3, cyclotomic product over the primitive roots is
    N_(Q(z)/Q)(f(z)) = Phi_m(1)/Phi_m(−1).
The factor z² is a unit of norm one; m>=3 has even Euler totient. The standard evaluations follow inductively from the cyclotomic factorization of T^m−1 at T=1, and Phi_(2r)(T)=Phi_r(−T) for odd r>1 plus Phi_(2^a r)(T)=Phi_(2r)(T^(2^(a−1))) for r odd. The resulting norm is p for an odd prime power p^a; 1/p for twice an odd prime power 2p^a; one otherwise. At m=8 the norm in the actual quadratic parameter field is −1 instead of the full-field norm +1.

The parameter is an algebraic integer exactly when m is not twice an odd prime power. Indeed if Phi_m(−1)=1, denominator is a unit. When m=2^a, a>=2, −z is another primitive root: both 1−z and 1+z generate the unique prime above 2. For an elementary proof of this uniqueness, Phi_(2^a)(T+1) is Eisenstein at 2, and the norm of 1−z is 2; every conjugate of 1−z is its unit multiple, as (1−z^k)/(1−z) and the inverse ratio are integral for odd k coprime to m. Hence their quotient is a unit. When m=2p^a the displayed norm 1/p precludes integrality. The complete unit classification is the integral cases other than odd prime powers. This is a literal local obstruction, not a proof excluding additional Fermat primes.

## Exact independent replay
For 3<=m<=120, build monic cyclotomic polynomials by exact integer polynomial divisions of T^m−1 by the proper-divisor cyclotomic polynomials. For each gcd(k,m)=1 reduce
    (T³−T²)(T^k+1)−(T^(3k)−T^(2k))(T+1)
first modulo T^m−1 and then modulo Phi_m. Its zero status is exactly k=1 or (m,k)=(8,7). All 4,384 primitive checks agree. The 118 pairs of endpoint values Phi_m(±1) agree exactly with prime-power rules. No floating tolerance or numerical root finder used.

## Archive and peer translations
* [Wild cyclotomic valuations of divided step products](https://github.com/eliottcassidy2000/math/commit/09003a2e916744ee0312fb7d87cfb4bb42c832bc) explains why the factor 1±z retains different local information at odd prime and dyadic conductors.
* [Cotangent quasi-stationary partition functions](https://github.com/eliottcassidy2000/math/commit/83669af94d47f3d1ac76cd2bb5cbd50b6ce1a5d3) uses a marked positive chord product; retaining the sign here is needed for the actual algebraic norm.
* [Composite 217 primitive independence and Frobenius checksum](https://github.com/eliottcassidy2000/math/commit/3c5ed5393612ee480efa34c406628b61abbe613b) shows that a primitive-sector test must distinguish same-conductor conjugates before collapsing to a scalar.
* Peer [signed multiplier quotient](https://github.com/eliottcassidy2000/each-problem/commit/5de6ac38941f981c1b556d4e2d40649bc7e8a194) distinguishes native multiplier orbits from accidental contacts. Here conjugation is the only accidental contact, occurring at order 8.

Next: classify all integral transfer parameters admitting a specified root modulo p^e, distinguishing genuine cyclotomic points from finite residue coincidences. No Fermat-prime exclusion, universal Collatz result, or tournament extremum follows.
