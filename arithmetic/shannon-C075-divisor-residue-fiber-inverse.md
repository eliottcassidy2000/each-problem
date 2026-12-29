# C075: exact inverse information in the divisor residue board

Source convo.md lines 32693–33184, the 10→8 divisor cube p²qr and the real–dyadic–ternary transmission. Reconstructing an arithmetic carrier from a complete modular address bank need not reconstruct its exponents. Here we give exact residual fibers at every modular depth (including powers 2 and 4).

Let N=∏_{i=1}^r p_i^{e_i}, with r≥3 distinct **named** primes, e_i≥1, T_i=e_i+1, T=∏T_i=τ(N). For an integer q≥2, record the full histogram B_q of the exponent vectors of proper nontrivial divisors modulo q (remove exponent vectors 0 and e). Let M_i(s) be the named coordinate marginal for s=0,...,q−1.

**Theorem.** The marginal bank determines T and exactly which coordinates have q|T_i. It reconstructs every T_i for which q∤T_i. For k remaining coordinates with q|T_i, it retains only their joint product P. There is no extra exponent information in the full joint histogram beyond these marginals. Set μ=P/q^k. If k≥1, its exact number of compatible exponent-length vectors is
```
Π_{ℓ^a || μ} binom(a+k−1,k−1).
```
For k=0 the number is one. Thus the least supplemental fixed-length read is the ceiling of the base-two logarithm of this value, and uniqueness holds exactly when k≤1 or μ=1.

**Proof.** Sum all cells to read T=|proper divisor board|+2. Fix i, let L_i=T/T_i≥4 (because r≥3), T_i=q h+u, 0≤u<q. Counting the unreduced exponents in each residue gives
```
M_i(s)=L_i(h+[s<u])−[s=0]−[s=(T_i−1) mod q].
```
If u=0, the marginal values differ by at most one; for q=2 they agree, since both residues lose one endpoint. If u>0, all endpoint subtractions are in the high interval 0≤s<u, and its lowest value is at least L_i h+L_i−2≥L_i h+2, strictly larger than any low entry. Thus u>0 is exactly detected by max−min≥2, and u equals the number of entries strictly above the minimum. Read
```
L_i = M_i(0)−min_s M_i(s)+1+[u=1],
T_i = T/L_i .
```
The unresolved coordinates have full unreduced residue profiles uniform of size T_i/q per cell; multiplying their coordinate profiles depends only on their joint product. Their excluded endpoint residues are 0 and q−1, independent of the missing T_i. The full board is the product of all coordinate profiles less two named endpoint atoms. Hence no further information can distinguish allocations with the same P. Write T_i=qv_i in the unresolved coordinates. All v_i positive integer and independent except ∏v_i=μ, so distribute each prime's exponent among k named factors by stars and bars. The fixed-length budget follows from injectivity and the matching finite enumeration. QED.

**Consequences.**
1. In the p²qr example, q=2 names the even exponent 2 by its nonuniform marginal; the two remaining lengths are both 2 because μ=1. Thus the full ten-to-eight binary-fiber board already determines the exponent pattern. This distinguishes the geometry of the two doubled addresses from the information needed for exact reconstruction.
2. For binary refinement q=2^h, unresolved exponents are precisely those with v₂(e_i+1)≥h. If at least two remain, with μ>1, exact ambiguity survives. The first h with k≤1 or μ=1 is the exact reconstruction rung. It may be arbitrarily large: take lengths (2^H·3,2^H,2), then swap the factor 3 between the first two named primes. For every h≤H the two boards are identical, but h=H+1 resolves both. Thus no universal fourth-power residue observation separates general divisor diagrams.
3. The finite residue entropy is not an assertion about the actual primes themselves. Even complete modulo-q information forgets precisely multiplicative allocations in high-divisibility coordinates, as a physical Collatz word can forget endpoint trits at a fixed precision.

## Typed archive/peer lenses
- [F=U+S arithmetic classification](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/trijection_reset_20261020/arithmetic.md): one special exponent pattern lies on the unique-recovery rung.
- [Factorial radix overlap](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15): distributing prime exponents is the literal orbit fiber, not just an entropy bound.
- [Prime-power partial masked fibers](https://github.com/eliottcassidy2000/each-problem/commit/a5345e6449e94de5023f3faee564d3ab8269c2c1): a complete lift fiber is invisible; here complete residue profiles retain only their product.
- [Peer ternary lift address tariff](https://github.com/eliottcassidy2000/each-problem/commit/736086f02506b944422642cbc834fe26484a2dcf): two receipts might cover the same coarse endpoint with different physical costs. The divisor example exposes exactly what extra address is required, without asserting a Collatz bound.
- [Order information tariff](https://github.com/eliottcassidy2000/each-problem/commit/f08e10b9e0b5b2ca9120de4c7d76067ba6ef5548): the compatible exponent tuple count is exact, so the supplement is an optimal fixed-length information budget.

The restriction r≥3 is substantive: L_i≥4 separates high and low marginal levels despite removal of endpoints. No universal prime or Fermat cutoff follows.
