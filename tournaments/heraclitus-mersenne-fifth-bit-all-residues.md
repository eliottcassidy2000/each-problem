# Fifth Mersenne bit: full residue realization at every rung n≥15

Extend the [fourth-bit pack and valuation filter](https://github.com/eliottcassidy2000/each-problem/commit/e77107637541d632591c9b0e9b457d9918383d82) and [Lagrange's fifth-bit table](https://github.com/eliottcassidy2000/math/commit/40d2e8256754b1bde20a239595e6264bea5cc1f0). We sharpen the latter down to a≥4 and realize all eight admissible residues by actual tournament families.

For n=2^a−1=8q−1, q=2^(a−3), a≥4, let Y=Z_n/2^(n−a) with the source's signed Hamilton sum. Let c_d count single directed odd cycles of *defect* d (length d+1); P_d, Q_d count unordered disjoint packs of respectively two and three odd cycles with total defect d. Then, modulo 32,
    Y = 31+28c_(4q)+8c_(2q)+24c_(6q)
        +16(c_q+c_(3q)+c_(5q)+c_(7q))
        +24P_(4q)+16(P_(2q)+P_(6q)+Q_(4q)).
Here only packs actually fitting n are counted.

Indeed the source formula for a nonempty r-pack is 2^(r+a)(2^K−1)(2B_K)/K, K=2^a−d, its valuation r+a−v₂(d). Thus the surviving defects are exactly the indicated multiples, and the needed Bernoulli residues are just 2B_K≡1 mod8 for K multiple4, and 2B_(2^a)≡1 mod32 for a≥4. For the first use Faulhaber's formula at 4: after dividing the power sum by 2, the term j=1 is 2B_K, j=2 vanishes (K−1 odd≥3), and j≥3 has 2-adic valuation at least 2(j−1)−v₂(j)≥4 by von Staudt–Clausen. The odd fourth powers are 1 mod16, so sum/2≡1 mod8. At 8 the same argument proves 2B_K≡sum_{0≤x<8}x^K/4 mod32; K≥32 power of two gives odd powers all 1 mod128, and K=16 gives (0,1,0,65,0,65,0,1) mod128. This proves the claimed baseline and units. The remaining coefficients use only oddness or reduction mod4/mod8.

## Uniform realization for q≥4

On a transitive block of length d+1 reverse its endpoint arc. It contains binom(d−1,j−1) cycles of defect j for even 2≤j≤d, all sharing the marked arc. Take any subset of the three blocks of lengths q+1,2q+1,4q+1, with ordinal joining and transitive padding to n. All three fit since 7q+3≤8q−1 for q≥4. There are no interblock cycles, so each pack picks at most one cycle per block.

The first, second, and third optional blocks contribute (relative to baseline) 16,24,20 respectively modulo32. This follows from binomial oddness at power-of-two d and binom(4q−1,2q−1)≡−1 mod4. More generally binom(2^b−1,k)≡(−1)^k mod4 for k<2^(b−1), whereas at k=2^(b−1) it is −(−1)^k; use the product ∏_(j=1)^k(2^b/j−1), cancelling odd powers in Z₂.

For two blocks, in the small/medium or small/large pair every surviving weight-16 term counts q/2 possible even defects, hence is even; the small/large P_(4q) term is the sum of the small block's odd-index binomial coefficients because the large binomial coefficient is 1 mod4 throughout. That sum is 2^(q−2), hence zero mod4. For medium/large, P_(2q) and P_(6q) are odd and cancel modulo2 in their combined term. P_(4q) sums the medium odd-index coefficients with large coefficients +1 except the terminal d_m=2q, where the coefficient is −1 mod4. The sum is 2^(2q−2)−2≡2 mod4. Thus this pair contributes precisely 16. No other two-block contribution survives. For the triple term Q_(4q), each choice of positive even d_s≤q and d_m≤2q determines legal d_l=4q−d_s−d_m; (q/2)q choices is even. Consequently for optional block bits (s,m,l) the complete normalized residue is
    Y ≡ 31+16s+24m+20l+16ml (mod32).
The eight bit patterns enumerate exactly 3,7,11,15,19,23,27,31, each once. (The low bit of weight4 depends on l, the next bit on m, and the last on s.)

## The first rung q=2

The following ordinal block length lists (each block one backward endpoint, remaining vertices transitive padding) give all eight residues at n=15. Signed sums were independently replayed by direct signed Hamilton subset DP:
- Y≡3: blocks [3,3,9], Z_15=-865658880
- Y≡7: blocks [3,5,5], Z_15=-964085760
- Y≡11: blocks [3,9], Z_15=-940419072
- Y≡15: blocks [3], Z_15=-1724811264
- Y≡19: blocks [6,9], Z_15=-705128448
- Y≡23: blocks [3,3,3,5], Z_15=-1071138816
- Y≡27: blocks [5,9], Z_15=-774383616
- Y≡31: blocks [], Z_15=-1903757312
The normalization divisor is 2^11=2048. Exact signed DP initializes D(1<<i,i)=1; extend to any unused j by multiplying by +1 for the arc i→j, −1 otherwise. Sum full-mask endpoint counts. No numerical approximation used.

Together with the valuation filter, no residue outside these eight is possible. This is a realizability result for the signed observer, not unrestricted Hamilton counts or strong-only realizability.

Three historical lenses: [MRB cycle transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md), [Bernoulli divisor chain](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50), [physical central operators](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/session197/triangle-content/dependencies/CENTRAL_OPERATORS.md). The last archive root is distinct from Lagrange's fifth-bit observer: it prices generated lattice coordinates; here three actual ordinal blocks hit each allowed residue.
