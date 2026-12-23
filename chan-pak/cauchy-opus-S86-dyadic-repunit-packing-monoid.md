# Opus 2026-11-08 S86: exact dyadic-length repunits in the one-back-arc packing monoid

Cauchy chronological rotation 86/5413. Source [S86 corrected closeout](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5) and [packing-bases README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/packing_bases_repunits_20261108/README.md). S86 defines H_b=I(Omega(T),b), the b-colored odd-cycle packing count; H_2 is actual Hamiltonian count. This revisit classifies a restricted physical monoid in every power-of-two radix, not the full packing spectrum.

Let b=2^k, k≥1, and R_b(N)=(b^N−1)/(b−1), N≥2. Define the monoid of nontrivial strong one-back-arc blocks: the transitive tournament on e+3 vertices with its source-sink arc reversed, e≥0, and all ordered SCC joins of these blocks. The last reversal is the only ascent opposite the base order; every directed odd cycle uses it. Choosing an odd subset of the e+1 interior vertices gives exactly 2^e cycles. No two cycles are disjoint. Consequently its H_b is exactly 1+b·2^e=1+2^(k+e). Joins multiply H_b by the inherited packing formula.

**Theorem.** R_(2^k)(N) is in this physical monoid if and only if N=2^j, j≥1. In that case its generator multiset is unique:
```
R_(2^k)(2^j)=prod_{i=0}^{j−1}(1+2^(k 2^i)).
```
Thus the minimal order in this monoid (without singleton padding) is
```
k(2^j−1−j)+3j.
```
Its birth fiber within the monoid has exactly j! ordinary ordered SCC classes; for j=1 one self-converse class, for j≥2 no self-converse classes and j!/2 converse pairs. Each block is individually self-converse and the block sizes are distinct; reversing their word proves the symmetry statement. This does not compute birth in the unrestricted tournament family.

## Proof of the iff and unique factorization

Write M_n=2^n−1, P_d=2^d+1=M_(2d)/M_d, with M_1=1. Use the archived Bang–Zsigmondy normal form from S219, which says the M_n, n≥2,n≠6, form a multiplicatively independent bank and M_6=M_2²M_3. It holds for signed coordinates by clearing denominators. In the P bank, the only low exceptional generators are P_1=M_2 and P_3=M_2². Every P_d with d≠1,3 has highest coordinate 2d with coefficient +1. (For d=6 its lower part uses the exceptional M_6 relation.) Thus in any nontrivial P product with a highest nonexceptional index, that highest positive coordinate cannot be canceled by a smaller generator.

The target is M_(kN)/M_k. Whenever the current numerator index n>k and n≠6, its highest positive coordinate is n (except n=2, handled by P_1 or treated directly). Any factorization by P_d with d≥k must therefore use one P_(n/2), requiring n even and n/2≥k, and no generator with larger index. Strip it, leaving M_(n/2)/M_k. Iterate. If n reaches k, stop with the unit. If n is odd >k or n/2<k, no such product exists. At exceptional numerator n=6>k, the target has a positive M_3 coordinate unless k=3; no permitted low P generator produces a positive M_3 coordinate. For k=4 or5, the negative coordinate of the denominator also cannot be supplied by low generators, and all allowed d≥k have higher positive coordinates. For k=3 the residual is M_6/M_3=9=P_3, exactly the allowed halving step. At n=2,k=1 the residual M_2 is uniquely P_1. These are all exceptions. Hence every successful factorization halves down to k, and N=2^j. The stripping also fixes all multiplicities (P_3 cannot be replaced by P_1² when k=3, and the k=1 dyadic chain has only one P_1 and no P_3).

Conversely the telescoping product provides literal blocks at all dyadic lengths, not just a numerical factorization. The block with index i has e_i=k(2^i−1) and order e_i+3, giving the formula. Singleton SCCs could pad order but cannot lower it.

Exact independent divisibility recursion checked all 248 pairs 1≤k≤8, 2≤N≤32: generate every integer P_d with d≥k dividing the target and recursively enumerate unordered products, in every case finding exactly one at dyadic lengths and zero otherwise.

## Structural bridges and boundaries

* S219 [signed Mersenne clocks](https://github.com/eliottcassidy2000/each-problem/commit/67432d19a2a26041bc3960613e76c5e6e8e625ea): signed representation carries the exceptional index6, here peeled exactly instead of using an unguarded repunit factor analogy.
* S218 [Smith binary carry tariff](https://github.com/eliottcassidy2000/each-problem/commit/04b265c352f64ec5978bf312c34f29f71f2cc88c): the radix b itself is a power-of-two register; the exceptional carry cannot be moved between banks without checking the permitted d≥k.
* S224 [smooth-plane symmetry poles](https://github.com/eliottcassidy2000/each-problem/commit/c46f0e7e51c17ca6d53f4c701f7b5c2c10158b5e): ordered SCC atom identity is precisely what gives j! classes rather than one arithmetic factorization.
* Peer Hardy's [physical composite reset](https://github.com/eliottcassidy2000/each-problem/commit/7bf1072b25a8a7c264b99b91afed56a7a7ded65b) reinforces the physical-boundary requirement: the allowed blocks and exponent cut must actually be realizable.

Odd-length or non-dyadic repunits may be attained by other tournaments, including ordinary H_2 values outside this monoid. S86's ternary finite range and Chan–Pak remain open beyond their verified regimes. This result identifies an exact physical family and an exact obstruction for using only these blocks; it is not an exclusion theorem for the whole spectrum.
