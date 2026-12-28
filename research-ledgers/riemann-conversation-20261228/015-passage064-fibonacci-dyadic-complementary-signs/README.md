# Conversation 15/87 — complete complementary Fibonacci/dyadic sign criterion and scalar period

Passage 64, lines 35177–35600, bytes 840530–849923, SHA256 5fe8d2e85596142cfc28eef9454e8d312896cf384333c0a8e4d6ce92d525923b. Entire chunk read: Fibonacci/shear carry invariance; 8/55 modulo 63; signed progression and its squared fold; Burnside cycle-pack contractions and realizability limits. Source [golden-norm Ferrers archive](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md); peer [all-rung 7×ternary clock](https://github.com/eliottcassidy2000/each-problem/commit/9b24756798ee251f48975fbdb82d3fdfe8c5d4e3). Here we classify the complementary midpoint phenomenon for every odd composite modulus, not only the ternary tower. No private transcript quoted.

## 1. Local scalar-order theorem

Let F=[[1,1],[1,0]], N=p^e for odd prime p. Let T_N=ord_N(F) and D_N=ord_N(2); write a_p=v₂(T_p), b_p=v₂(D_p). The reduction kernels from GL₂(Z/p^e) to GL₂(F_p) and from the unit groups are p-groups. Consequently the 2-parts of both orders are independent of e.

The number σ_p of scalar powers in <F> mod p^e is

σ_p=1 if a_p=1; 4 if a_p=2; 2 if a_p≥3.

Thus the first strictly positive scalar exponent is T_N/σ_p, and the midpoint F^(T_N/2) is scalar precisely if a_p≥2, in which case it is −I.

Proof first modulo p≠5. Diagonalize over the splitting field: the eigenvalues λ, μ satisfy λμ=−1. Write ord(λ)=2^r d with d odd. The order of μ=−λ⁻¹ has the same odd part, and 2-part respectively 2,1,2^r when r=0,1,≥2. Therefore the matrix 2-order is 2^a with a=max(1,r). Scalar exponents are the multiples of the order of λ/μ=−λ². Its odd part is d, and its 2-part is 2 when a=1, 1 when a=2, and 2^(a−1) when a≥3. This proves the three counts; when a≥2 both eigenvalues have even equal 2-parts, so the midpoint is −I. At p=5 the sole eigenvalue is 3 of order four, and the nontrivial Jordan block gives order 20; F^5 is scalar, giving exactly four scalar powers. To lift: a local scalar power has determinant ±1, hence its scalar is a fourth root of unity and its reduction preserves its order. Conversely lift such a scalar modulo p to the unique corresponding root of unity by Hensel. The appropriate power of F has this scalar reduction; after dividing by its scalar lift it is in the p-group kernel and has order dividing four, hence is identity. Therefore the scalar subgroup size is unchanged under prime-power lifting.

In the inert case (5/p)=−1 one needs only the residue of p modulo powers of two, not any discrete log. Because μ=λ^p and λ^(p+1)=−1, exactly a_p=1+v₂(p+1). In the split case λ lies in F_p, so a_p=max(1,v₂(ord(λ))); choosing the other root gives the same maximum.

For global odd M=∏p^e, T=lcm T_(p^e), let A=max a_p. The first scalar exponent equals lcm(T_(p^e)/σ_p). Thus it is T if A=1; T/4 if every a_p=2; T/2 in every other case. This includes non-scalar matrix midpoints and scalar fourth-root phases, which the original 63 example could not distinguish.

## 2. Complete complementary criterion

Let D=lcm D_(p^e), B=max b_p. Both midpoints are defined when D is even. At a local factor p^e, the global Fibonacci midpoint is +I if a_p<A, and the local order-two matrix if a_p=A (−I exactly when A≥2). Similarly the global dyadic midpoint is +1 if b_p<B and −1 if b_p=B. This follows because the quotient of the global and local order is even precisely at the smaller 2-parts and otherwise odd.

Therefore

F^(T/2) = −2^(D/2) I (mod M)

if and only if A≥2, B≥1, and the two sets {p:a_p=A}, {p:b_p=B} are disjoint and exhaust all prime divisors of M. Necessity and sufficiency are literal local checks, no statistical inference. The least positive scalar representatives then sum to M and their product is −1 mod M, as at 8+55=63. Neither can be the global ±1 since both maximum sets are nonempty and disjoint. Prime-power thickness changes the clock lengths but NEVER changes whether this complementary relation holds.

Concrete unbounded classes: permit any prime p≡3 mod40 and any prime q≡7 mod80, with at least one of each type and arbitrary positive exponents. These are inert since p≡3 and q≡2 mod5; their Fibonacci 2-orders are a=3 and 4, respectively. The classical supplement (2/p)=−1 for p≡3 mod8 gives b=1 in the first type; q≡7 mod8 has (2/q)=1 and q−1 has 2-part 2, so b=0. Thus all such mixed moduli satisfy the criterion, irrespective of odd order factors. In particular all 3^i7^j, i,j≥1, extend the peer tower in both directions.

For this last family the exact orders are T=16·3^(i−1)·7^(j−1) and D=2·3^max(i−1,1)·7^(j−1). F^8 is −I mod7, F^16−I has an entry of valuation exactly one at 7; likewise F^8−I has an entry of valuation exactly one at 3. Odd-prime binomial lifting gives the matrix periods; 2^3−1=7 and 2²−1=3 give the dyadic periods. These formulas include i=1, where the dyadic 3-factor must not be omitted.

## 3. The paired signs have an exact orbit and information law

Put M_F=∏_{a_p=A}p^e, M_D=∏_{b_p=B}p^e, so M=M_F M_D. Under the complementary hypothesis, the two midpoint scalar maps act on the marked two-coordinate Ferrers register (Z/M)^2 as independent negations on the two CRT factors. Their Klein four orbits number

((M_F²+1)/2)·((M_D²+1)/2).

There is one singleton, (M_F²−1)/2+(M_D²−1)/2 two-site orbits, and (M_F²−1)(M_D²−1)/4 four-site orbits. Reason: in odd modulus negation has just the zero fixed vector, and the two actions are independent. At 63 this gives 25·41=1025 orbits: 1 singleton, 64 two-site orbits, 960 four-site orbits, covering 3969 literal paired addresses. The simultaneous scalar unit subgroup is still just these four signs, not the full unit group.

The archive proves that the Zeckendorf companion pair (n,B(n)) is uniformly distributed across residue pairs and that the three-valued carry c(x,y) has the same limiting conditional weights in every fixed pair of such residue boxes: α²/2, 1−(α²+α⁴)/2, α⁴/2 for α=1/φ. The new sign-address observations, whether keeping both orbits or one, are finite unions of those boxes. All three weights therefore remain unchanged after conditioning on any nonempty observed combination. The complementary clocks are exact arithmetic involutions but their finite quotient is provably insufficient to force a particular carry chamber. This is a limitation of that observer, not of physical Collatz dynamics itself.

## 4. Cross-repo lenses

* [CRT cubic-period sign regimes](https://github.com/eliottcassidy2000/abstract-structures/commit/982f1d51beb0c5dc9988d396b9198167964953fc) separates actual CRT signs from a topological sign guess. Here separate maxima are the exact local guard.
* [Prime-five Fibonacci Smith augmentation](https://github.com/eliottcassidy2000/numerology/commit/9a69913538c0aaa5ab96001000773b82af62fe6d): at the ramified prime five the scalar order is four but the matrix order is twenty; the nilpotent part is invisible to the scalar phase just as a split invariant-factor guess can fail.
* [Commuting involution defect coset](https://github.com/eliottcassidy2000/translations/commit/408addd2afa5acb8090bcd32cb8e02744e14c3a5) marks fixed and exchanged pair orbits before aggregation. Our CRT splitting gives the exact orbit sizes without replacing them by the aggregate count.
* Peer [7×ternary midpoint](https://github.com/eliottcassidy2000/each-problem/commit/9b24756798ee251f48975fbdb82d3fdfe8c5d4e3) recovers the 63 phase from a named prime-power path. The classification explains why more examples such as 15,21,35,39,45,51,63 occur, and exactly when a prime-power extension cannot alter the outcome. No general Collatz, Chan–Pak, Fermat completeness, or tournament-realizability proof.

## Exact replay

For all 2499 odd moduli 3≤M≤5000, factor M, compute each local F order by reducing (p²−1)p^(e−1) for p≠5 or 4·5^e for p=5, compute the local 2 order, and compare the theorem with direct modular exponentiation. 699 local prime-power evaluations with scalar and inert checks; 687 moduli satisfy complementarity. A separate 2499-modulus first-scalar test checks the predicted exponent is scalar and removal of any prime factor from it is nonscalar. Twelve direct mixed 3^i7^j clock checks (1≤i≤4,1≤j≤3). No finite check used in the proof of the general criterion.
