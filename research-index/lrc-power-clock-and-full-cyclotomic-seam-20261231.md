# S588 — exact power-clock optimum and full integral cyclotomic seam

Source: [opus S588, HYP-2130](https://github.com/eliottcassidy2000/math/commit/a0be48ceb6e986e0a61ce9a1a1d124bb544908d6). The primitive-root clock for consecutive AP speeds is exact. The archived assertion that Q(zeta_14) has a 2-ramified part is false. The useful replacement is an integral gluing obstruction between labeled orders, not ramification of that field, and it does not prove general Lonely Runner.

## 1. Exact geometric power clock, with every admissible extra speed

For integer q>=2, finite speed system V containing 1 and q, write M(V)=max_t min_{v in V}||vt||. If q is odd, M({1,q})=1/2 and the only optimal time mod1 is t=1/2. Any extra speeds retain equality exactly when each is odd.

If q is even, M({1,q})=q/[2(q+1)] and the only optimal times are +/-q/[2(q+1)] mod1. Indeed if the clearance is M, the speed-one condition puts t within 1/2-M of 1/2. Since q/2 is an integer, the q-condition implies M<=q(1/2-M). The bound is attained exactly at both extremities, and these are the only possible equality times. At either time, an integer speed w has clearance at least q/[2(q+1)] exactly when its residue mod q+1 equals +/-1: multiplying by q/2 permutes the residues modulo q+1 and the only residues at maximal distance are q/2 and q/2+1. Consequently M(V) equals the pair optimum if and only if every added speed is congruent to +/-1 mod q+1. Otherwise compactness gives strict inequality.

In particular any finite collection of powers q^j including 1,q has the same exact optimum, regardless of its largest exponent: for even q all powers are +/-1 mod q+1, for odd q all are odd. Pure powers, including finite towers of powers, are thus solved by an elementary two-residue mark rather than by a general assertion that sparsity implies looseness.

## 2. Correct the field-theoretic seam

Let p be prime, gcd(m,p)=1, a>=0; put O=Z[zeta_m] (for m=1 O=Z). The product identity
```
Phi_m(X^{p^a}) = product_(j=0)^a Phi_{p^j m}(X)
```
follows by partitioning roots according to their order's p-part. Modulo p the left side equals Phi_m(X)^{p^a}. By division of the identities for a and a-1, Phi_{p^a m}(X) reduces to Phi_m(X)^{phi(p^a)}, also valid for a=0. Phi_m is separable mod p since it divides X^m-1 and p does not divide m. Each primitive m-root has Frobenius orbit length ord_m(p) (use ord_1(p)=1), and there are phi(m)/ord_m(p) such orbits. The wild p-part is a multiplicity/thickening, not extra distinct primitive residue roots.

For p=2 and a=1, phi(2)=1, so **the two primitive polynomials have the same SEPARABLE reduction**, and Q(zeta_{2m})=Q(zeta_m) for odd m. Indeed -zeta_m^b is a primitive 2m-th root for b chosen appropriately and the reverse inclusion is by squaring. The local integer ring is unramified at 2 (Phi_m separable mod 2). At m=7 the two Frobenius orbits have length 3, not 6; the fixed-order doubling map on primitive 14th roots is not an automorphism because it changes order. Reducing the two labels in characteristic 2 identifies them, since + and - are equal there. This is a labeling/integral-comparison issue rather than a ramified extension Q(zeta_14)/Q. It is consistent with the S585 denominator-transfer tree.

## 3. Full complex cyclotomic seam over the integers (all p)

Let
```
A=Z[X]/Phi_m(X^{p^a}),
B=product_(j=0)^a Z[zeta_{p^j m}].
```
The natural simultaneous evaluation A->B is an inclusion of equal-rank free Z-modules. Unlike the individual field/ring, it remembers the requirement that the different labeled charts come from ONE polynomial. We give a global integral block diagonalization and exact finite-level lift counts. This specializes and complements the older *real* gluing and cyclotomic return laws.

**Integral coordinates.** In A let x be the class of X and z=x^{p^a}, a primitive m-clock. Choose b with b p^a≡1 mod m, eta=z^b, y=x/eta. Then eta^{p^a}=z and y^{p^a}=1. Conversely x=eta y reconstructs A; this gives A=O[Y]/(Y^{p^a}-1) as an O-algebra. The j-th target is O[Y]/Phi_{p^j}(Y): on that target z is primitive of order m and y is primitive of order p^j (including j=0). The coprime root orders generate the whole cyclotomic ring, and these identifications have inverse maps. No localization or division by p has been made.

**Smith recursion.** On the p-power chain, write E_a for evaluation, L=p^{a-1}. Any source polynomial has a unique expression sum_{i=0}^{p-1} Y^{iL} f_i with deg f_i<L. In the last chart Y^{(p-1)L}=-(1+Y^L+...+Y^{(p-2)L}), so its coefficient blocks are u_i=f_i-f_{p-1}, i=0,...,p-2. In every earlier chart Y^L=1, so their combined read is E_{a-1}(sum_i u_i+p f_{p-1}). Change basis from f_i to (u_i,f_{p-1}), then subtract the known evaluation E_{a-1}(sum_i u_i) from the old outputs. Both triangular operations are unimodular over O. Thus
```
E_a ~ I_{(p-1)p^{a-1}} direct_sum p E_{a-1},  E_0=I_1.
```
Over Z, repeat every O-coordinate phi(m) times. For e=0,...,a the exact Smith factor p^e occurs phi(m) phi(p^{a-e}) times, phi(1)=1. The nontrivial cokernel is a p-group of order p^{phi(m)(p^a-1)/(p-1)}. More precisely it is the direct sum of O/(p^e) modules for e>=1 with multiplicity phi(p^{a-e}); the diagonalization is O-linear, and commutes with Frobenius on the chosen tame O-coefficient ring. The same procedure is a recursive exact membership decoder: read the newest u_i, subtract their old-chart eval, test coefficientwise divisibility by p, divide, then recurse. This retains actual chart labels, unlike an unmarked determinant.

**Finite precision:** reduce the map modulo p^r. The Smith list implies that every attained output has precisely
```
p^{phi(m) sum_{i=1}^{min(r,a)} p^{a-i}}
```
preimages, and the number of unattained coset classes (the cokernel size) is the same. Indeed sum min(e,r) phi(p^{a-e}) equals sum_{i=1}^{min(r,a)} sum_{e=i}^a phi(p^{a-e})=sum p^{a-i}. This is an exact finite precision gluing/lift price, distinct from the rational field degree.

For the 7-core, p=2, the first joint 7/14 map has precisely six Smith factors 2 (and six units), so index 2^6 despite both fields being the same and unramified at 2. At a=2 the multiplicities of (1,2,4) are (12,6,6); at a=3 of (1,2,4,8) are (24,12,6,6); at a=4 they are (48,24,12,6,6). This is a real dyadic bookkeeping cost, not evidence for the archived field-theoretic LRC reduction.

## 4. Conductor: cost of a modification of just ONE named chart

In the product B the largest ideal contained in A has j-th component precisely the ideal generated by the product of all the other Y-cyclotomic polynomials evaluated at the j-th root. Indeed a polynomial zero on every other component must be divisible by all their monic, rationally coprime polynomials, hence by their product integrally (divide by the monic product, compare over the fraction field of O). Conversely multiply by this product and an arbitrary polynomial in the j-th value to realize exactly its supported ideal. Call it c_j.

For j=0, every higher factor gives p, so c_0=p^a O. For j>=1 every higher factor is p, because the root has order p^j, and the product of all lower factors is Y^{p^{j-1}}-1. Hence, in the j-th ring,
```
c_j = (p^{a-j}(zeta_p-1)).
```
Here zeta_p is the p^{j-1}st power of the chosen primitive p^j root. In the normalization at each prime over p, using uniformizer zeta_{p^j}-1, the integer valuation is (a-j)phi(p^j)+p^{j-1}, since the lower factor has exactly p^{j-1} valuation and p has phi(p^j). The tame ring O is unramified there. Hence the log_p index of B modulo its conductor equals
```
phi(m)[a+sum_{j=1}^a ((a-j)phi(p^j)+p^{j-1})]
 = 2 phi(m)(p^a-1)/(p-1).
```
It is TWICE the additive index of A in B. This explicitly distinguishes local modification immunity from global additive information loss. The conductor is supported only at p. Compare prior [real cyclotomic chartwise conductor](https://github.com/eliottcassidy2000/math/commit/0e99c96f1d863779447871738de17b20ee3c2394), with half-degrees there; here the full complex tame field and low chart j=0 remain intact.

## 5. Verification and archive bridges

Exact replay: constructed literal integer cyclotomic polynomials by monic division, evaluated all source monomials in all target power bases, and performed direct modular Smith elimination mod p^{a+1}. For p in {2,3,5,7}, m in {1,3,5,7,9,11,15} coprime to p, 0<=a<=5 with total rank <=100, all 75 matrices and 1,956 pivots matched the formula. The valuation histogram sum gives the index and finite precision kernel count exactly.

Three earlier roots: [rank-minimal integral Frobenius marks](https://github.com/eliottcassidy2000/math/commit/7c7a6df6b04f6f74b2b6397bcfe93b4d90eeba65) retain actual odd return shifts; [cyclotomic return Smith factors](https://github.com/eliottcassidy2000/math/commit/c4afb09a854158e735e068b8e1df6abc0c555ad0) price the DIFFERENT operator T^k-I; [real chartwise conductors](https://github.com/eliottcassidy2000/math/commit/0e99c96f1d863779447871738de17b20ee3c2394) price a supported edit in the real half. The full complex all-tame factorization and finite precision count provide the direct complement to the [peer's cyclotomic skew-field decomposition](https://github.com/eliottcassidy2000/each-problem/commit/b98ace862ae80a0e2f2616405b93e66fa6435590) and the new [all-primary central cover law](https://github.com/eliottcassidy2000/each-problem/commit/f00dddc2b2eff4e4a1a3ea5af0e92dfb058f79a1). They are all exact but measure different maps. This is an elementary integral cyclotomic comparison, not a new claim about the absolute-shtuka conjecture or unrestricted Lonely Runner.
