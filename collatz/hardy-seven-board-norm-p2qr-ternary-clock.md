# The seven-board norm clock is literally a p²qr Collatz address

2026-12-30. The seven-vertex three-register field has size 128³=2²¹. Its nonzero multiplicative group is cyclic of order
N=2²¹−1=127·(128²+128+1)=7²·127·337.
The factors 7,127,337 are prime (trial division through 18 suffices); the norm-one subgroup has order 7²·337. This is the precise p²qr example, not merely a near equality 128≈125. In particular 128−125=3 and (128²+128+1)−(125²+125+1)=762=6·127. The old 32²=1024=10³+3·2³ comparison concerns a different field size.

## Divisor board

For the ten nontrivial proper divisors d of N, retain the zero-product board B(d,e)=1[N|de]. On relabeling columns by N/e this becomes the divisibility matrix 1[e|d], triangular with diagonal one in a linear extension of divisibility. Its determinant is ±1 in the original column order. It has seven nonempty squarefree divisor labels and three remaining p²-extension labels p²,p²q,p²r with p=7,q=127,r=337. Thus the literal three-extension register above the seven squarefree sites occurs on the actual field clock, not on a freely chosen modulus.

## Exact Frobenius periods

Choose a primitive field element g and set z=g^x for x∈Z/N. Frobenius z→z² becomes x→2x. Fixed point counts at the divisors 1,3,7,21 of 21 are gcd(2^d−1,N)=1,7,127,N. Exact period counts are therefore 1,6,126,2,097,018 respectively, or 1,2,18,99,858 rotation cycles. All 2,097,151 exponent labels were independently traversed to confirm these four counts.

## Actual inverse Collatz choices along the same address

For positive odd x coprime to 3 let y=(2^k x−1)/3 whenever it is a positive odd integer. Demand y also coprime to 3 so the inverse tree can continue. Here x is an integer, with residue in Z/N retained as a separate mark (not a claim that a field element itself is a Collatz seed). For k≥1, writing d for the period of x under the above multiplication by 2 modulo N, y mod N depends on k mod d, and these d phases give distinct residues because 3 is a unit modulo N.

Exactly one k parity makes y integral. Among its three k classes modulo 6, exactly one is forbidden by 2^k x≡1 mod9 (2 generates the units mod9). Thus the six possible x mod9 always allow two of the three parity-compatible classes. CRT now gives the precise number of distinct **continuable** inverse residue children modulo N:
| d | distinct children |
|---:|---:|
| 1 | 1 |
| 3 | 2 |
| 7 | 7 |
| 21 | 14 |

Proof: for d divisible by3, the k mod3 component fixes the unique parity-compatible class mod6; two of three survive. Otherwise every phase is compatible with both valid classes. CRT makes valid k arbitrarily large, ensuring positivity. The 126 cases (all six x mod9 and all 21 exponent phases) were independently checked. For d=21 every permitted phase occurs once modulo42; for d=7 each phase occurs twice modulo42. This is an exact realization by integer inverse children, at any fixed seed x coprime3, not merely a formal modular branch.

More generally choose h≥1 and target y mod3^h. As 2 is primitive modulo 3^(h+1), the equation 2^k x=1+3y mod3^(h+1) fixes one class k mod2·3^h. CRT with the phase k mod d is possible iff these match modulo gcd(d,3). For 3|d, the phase therefore determines y mod3; each permitted phase has 3^(h−1) continuing target lifts and the seven forbidden 21-clock phases have none. For 3∤d each phase allows every unit target mod3^h, totaling 2·3^(h−1). Again solutions k may be taken arbitrarily large. The ternary refinement is full after its first surviving mark.

The obstruction is clear: periodic Frobenius address cannot bound height, because adding the common exponent period to k preserves all these marks while raising 3y+1 by the corresponding power of 2. This is an exact ternary inverse address, not a proof of convergence or existence of an infinite positive escaping orbit.

## Connections
[Lagrange's all-field norm partition](https://github.com/eliottcassidy2000/each-problem/commit/7d8412c4db17a950306aa2615428369d957cb9a4), [seven-adic radial seam](https://github.com/eliottcassidy2000/each-problem/commit/0367da8add8df347cdd94505fc2db55e616314dd), [heptagrid lift](https://github.com/eliottcassidy2000/each-problem/commit/e3a973aff0f86cf6621390d8f75f82ed685d40ef). Archive roots: [7–21–63 square-sum ladder](https://github.com/eliottcassidy2000/math/blob/f269760db473b7b86fad1edb769ba7021eb509a5/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md), [prime-power binomial clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-binomial-clock-arbitrary-prime-power.md), [balanced ternary antipodes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-odd-clock-prime-power-antipodes-balanced-ternary.md).
