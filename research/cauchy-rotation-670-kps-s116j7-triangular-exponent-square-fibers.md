# S116j7 transfer 670: the triangular exponent ladder has exact quadratic residue fibres

Source: [S116j7](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5) proposes N_d=2·3^d·7^(d(d+1)/2) for d≥1, starting 42,6174,6353046. This is a scalar sequence, not a Cayley–Dickson iteration: quaternion unit multiplication is noncommutative, octonion unit multiplication nonassociative, and the exponent update cannot model those without additional operations/marks. The scalar itself has a useful exact residue geometry.

Put A_d=3^d 7^(d(d+1)/2) for d≥0. Including its d=0 term makes a convenient periodic sequence; the archived separate N_0=1 is not part of 2A_d.

## General modulus period

Let gcd(M,21)=1, r=ord_M(7). A positive t is a period iff
7^t=1 and 3^t 7^(t(t+1)/2)=1 mod M.
This follows by taking the ratio A_(d+t)/A_d and comparing successive d. If t=rh, then t(t+1)/2−h r(r+1)/2=r² h(h−1)/2 is divisible by r. Thus the least period is exactly r·ord_M(3^r 7^(r(r+1)/2)). For moduli with 3- or 7-primary factors, those primary factors become permanently zero once d or d(d+1)/2 reaches the exponent, and the remaining coprime factor controls the eventual period.

## Complete dyadic collision law

Let u=−7∈1+8Z₂. By the elementary lifting identity v₂(u^t−1)=3+v₂(t) for nonzero integer t, the powers of u generate each finite quotient (1+8Z₂)/(1+2^k Z₂). There is a unique α∈Z₂ with u^α=9 (compatibility of the unique discrete logarithms). In particular u≡25 mod32 and u³≡9 mod32, giving α≡3 mod4. Then
A_d²=u^(d²+(α+1)d).
For distinct d,e the exact valuation is
v₂(A_e²−A_d²)=3+v₂(e−d)+v₂(e+d+α+1).
The equality follows by subtracting the two exponents and the same lifting identity, valid for 2-adic exponents by continuity (value ∞ for zero). Since A_d mod4 is 1,1,3,3 on d mod4, if their mod4 signs differ then v₂(A_e−A_d)=1. Otherwise v₂(A_e+A_d)=1, and so
**v₂(A_e−A_d)=2+v₂(e−d)+v₂(e+d+α+1)**.
Moreover A_d mod8 on d=0,1,2,3 is 1,5,7,3 and repeats with period four (the general period criterion gives four for M=8).

For any k≥5, the period is exactly R=2^(k−3). First the distinct mod8 residues require a period t divisible by four. For an odd d, e=d+t then e+d+α+1≡2 mod4, so v₂(A_e−A_d)=3+v₂(t). This forces 2^(k−3)|t. Conversely t=2^(k−3) suffices for odd d by equality, and for even d the sum factor is divisible by four, giving at least one extra bit. For k=1 the period is 1; for k=2,3,4 it is 4, directly from the period criterion.

### Odd rail injective; even rail is a translated squaring map

For k≥5 put m=k−4, M₀=2^m, γ=−(α+1)/4∈Z₂. Over the full period R:

- The M₀ odd indices produce distinct residues (if modulo 8 is equal, the difference law above requires e−d divisible by R).
- Odd and even index rails never collide modulo 8.
- For d=2z,e=2w even, the collision condition modulo 2^k is exactly
  (z−γ)² ≡ (w−γ)² mod M₀.
  To see this, the difference and sum factors in the valuation each contribute a factor two, leaving 4+v₂(w−z)+v₂(w+z−2γ). A square congruence mod M₀≥2 forces w,z to have the same parity, hence d,e have identical mod4 sign, as required. If their parity differs their mod8 values already disagree.

Thus the number of distinct residues in a full period is **M₀ + Q(m)** where Q(m) is the number of square residues mod2^m. Explicitly
Q(m)=1+Σ_(0≤2a<m) q(m−2a),   q(1)=q(2)=1, q(h)=2^(h−3) for h≥3.
Indeed separate the zero square and the exact valuation 2a, with unit square residues exactly 1 mod8 for h≥3. The latter follows by lifting an odd root x to x+2^(h−1), which changes its square by 2^h modulo2^(h+1) for h≥3 (to lift a solution from modulus2^h one may choose x or x+2^(h−1)). Hence Q(m)=M₀/6+O(1), so distinct-residue fraction tends to 7/12, not one.

The entire fibre multiset is also explicit: odd rail's M₀ singleton fibres; even zero-square fibre of size 2^floor(m/2); for each valuation 2a<m there are q(h) fibres of size 2^a r(h), h=m−2a, where r(1)=1,r(2)=2,r(h)=4 for h≥3. Each root modulo 2^h lifts 2^a times in z modulo 2^m. This separates time period from amount of remembered phase. It also identifies what a second read needs to restore: the marked square-root choice on the even rail.

## Exact replay

Periods and image sizes, k=1..17:
- 1: 1 period, 1 residues
- 2: 4 period, 2 residues
- 3: 4 period, 4 residues
- 4: 4 period, 4 residues
- 5: 4 period, 4 residues
- 6: 8 period, 6 residues
- 7: 16 period, 11 residues
- 8: 32 period, 20 residues
- 9: 64 period, 39 residues
- 10: 128 period, 76 residues
- 11: 256 period, 151 residues
- 12: 512 period, 300 residues
- 13: 1024 period, 599 residues
- 14: 2048 period, 1196 residues
- 15: 4096 period, 2391 residues
- 16: 8192 period, 4780 residues
- 17: 16384 period, 9559 residues

Checked all terms in the exhibited periods by recurrence A_0=1, next multiplier initially 21 and multiply it by 7 every step. Independently checked the translated square collisions in both directions and the disjoint odd rail at k=5..13 (2044 time points). One may find α modulo 2^(k−3) by walking powers of −7 until reaching 9 mod2^k, then recover γ modulo the needed square precision by raising clock precision two extra bits if a representative is needed (the collision law is invariant under the resulting equivalent reflection choice). For k≥5 a representative α mod2^(k−3) determines γ mod2^(k−5), sufficient for square-residue equality mod2^(k−4) because shifting γ by 2^(k−5) changes square differences by multiples of 2^(k−4).

## Historical and peer bridges

- [Wild quadratic swap and different exponent](https://github.com/eliottcassidy2000/math/commit/c0790ef812390ca0298b25ec8a91c3bf5159f7c5) separates p-adic motion valuation from projective symmetry. Here the sign sector and square valuation must likewise stay separate.
- [Triangular marked clock presentation](https://github.com/eliottcassidy2000/math/commit/6bc1d326141c42628ce35eb366c067c603dd6e1e) has a sharp hidden relation depth; here the least period cannot certify residue injectivity.
- [Square-reflection residue step](https://github.com/eliottcassidy2000/math/commit/a5d96b9bfd3b12a8c85656d1c3b97c9f23493f42) keeps exact reversal and square bins. The shifted reflection here arises directly from the two linear factors.
- [Peer signed reflected-spine residual](https://github.com/eliottcassidy2000/each-problem/commit/5cf9143cd04f079b954e6d3343a1c9984e21c5d3): a product of two separately marked leading fluctuation coordinates survives the joint residual. Here the product of difference and reflected-sum coordinates reads the valuation *exactly*, and the scalar period forgets the latter. The unsigned centered-square residual and the finite equal-H spine witnesses are separate statistical/counting results, not p-adic identities.
- [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) and [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) inspired retaining a collision profile instead of only a clock. No conclusion about arbitrary prime gaps, Fermat primes, or nonassociative algebra follows.
