# Exact 3- and 7-numerator splitter counts; a base-42 covering counterexample

Transfer 760/5413, index 496: [Opus S73](https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec). The archived base-42 note claims a two-identity empirical covering and gives the 3/N divisor characterization. Correct both the omitted gcd branch and the fixed-shift failure, while retaining its useful modular splitting idea. Later archive work [cylindrical divisor walk](https://github.com/eliottcassidy2000/math/blob/a12a308b50c144b9cfe0d41998ade60990f92938/research/erdos-straus-cylindrical-divisor-walk-safe-prime-gate.md) and [heterogeneous pair antipode](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/research/erdos-straus-mixed-pair-antipode-matching.md) already develop the centered log-divisor model; the present note gives explicit counts and an audit of the original four shifts.

## General reduced splitter and exact count

For positive reduced k/N, (k b−N)(k c−N)=N², so all positive solutions correspond exactly to positive divisors d|N² with d≡−N mod k. Both factors are positive for genuine solutions, since each unit fraction is strictly smaller than k/N; conversely the second factor automatically has the required residue by inversion. Ordered denominators correspond to d, unordered to d↔N²/d. The diagonal occurs iff k|2N, i.e. k=1 or 2. In prime-unit coordinates d/N=∏_q q^{j_q}, −e_q≤j_q≤e_q, for N=∏q^{e_q}. The condition is d/N≡−1 mod k. This handles composite numerator too by the unit group; reduce gcd(k,N) first.

For k=3 and 3∤N, put T=τ(N²)=∏(2e_q+1) and A=∏_{q≡1 mod3}(2e_q+1). Since the sum of the nontrivial quadratic character over j=−e..e is (−1)^e for a nonresidue, the signed imbalance is χ₃(N)A. Thus the exact number of unordered splits is
 (T−χ₃(N)A)/4.
This is positive iff some prime q≡2 mod3 divides N. If 3|N, reduce to 1/(N/3); it always splits (e.g. equal denominators 2N/3), and has (τ((N/3)²)+1)/2 unordered splits. This is the missing gcd branch in the archived statement.

For k=7 and 7∤N, use generator 3 of the unit group C₆. Let E₁ be the total multiplicities of primes q≡3,5 mod7 (logs ±1), E₂ for q≡2,4 (logs ±2), E₃ for q≡6 (log3). The exact criterion is
 E₃>0 OR [E₁>0 AND (E₂>0 OR E₁≥3)].
If E₃>0 use a single sign. If both E₁,E₂ positive choose a ±1 and a ±2 with aligned signs. If E₁≥3 choose three 1 steps. Conversely with no odd steps all sums are even; with only at most two ±1 steps and no ±2 or 3 steps they cannot reach 3 mod6. If 7|N the reduction to numerator1 again always splits.

There is an equally explicit count at 7. Let S_e(θ)=Σ_{j=−e}^e exp(ijθ), real. For h=0,1,2,3 put D_h=∏_q S_{e_q}(2π h log₃(q)/6). Then the exact unordered count is (D₀−2D₁+2D₂−D₃)/12. This follows from the six-character projector onto target 3 and pairing conjugate characters, then inversion-pair division by 2. D₀=τ(N²); the local factors for angle π/3 repeat 1,2,1,−1,−2,−1 as e runs modulo6; angle 2π/3 repeats 1,0,−1 modulo3; angle π gives (−1)^e. So no transcendental computation is necessary. This exact count is stronger than the support yes/no criterion and keeps repeated prime factors.

## Original fixed-shift coverage fails

For hard p≡1 mod12, let a=(p+c)/4 with c=3,7,11,15. Then 4/p−1/a=c/(pa), not always 3/(pa). One may not apply the three-numerator criterion to the shifted residuals. Also reducing p mod42 does not determine p mod4: the correct joint modulus is 84, whose hard prime classes are 1,13,25,37,61,73 (49 is divisible by7). The archived note lists only four and conflates moduli.

The smallest hard prime where **all four of these fixed shifts fail** is 1201. For each shift the exact divisor-residue set of N² modulo c is shown below (all gcds are one). Columns: c, a, factorization of N, required residue −N mod c, available residues.
```
[[3,301,[[7,1],[43,1],[1201,1]],2,[1]],[7,302,[[2,1],[151,1],[1201,1]],3,[1,2,4]],[11,303,[[3,1],[101,1],[1201,1]],10,[1,2,3,4,5,6,7,8,9]],[15,304,[[2,4],[19,1],[1201,1]],11,[1,2,4,8]]]
```
At c=3 all prime factors split; c=7 they lie in the odd-order subgroup; c=11 two ±1 logs and one ±2 cannot reach 5; c=15 the generated subgroup <2> excludes the antipode. Nevertheless p=1201 satisfies Erdős–Straus:
  4/1201 = 1/306 + 1/15980 + 1/172727820,
obtained by a=306, reduced residual 23/367506, d=34 (34 divides the square). This is a counterexample to the four-shift covering, not the conjecture or any adaptive search algorithm.

Exact census for every hard prime ≤200,000, bit strings in order (3,7,11,15):
```
{"counts":{"1000":55,"1001":101,"1010":621,"1011":342,"1100":57,"1101":212,"1110":1125,"1111":853,"0111":381,"0101":250,"0110":160,"0011":62,"0000":61,"0100":84,"0001":21,"0010":87},"examples":[[13,"1100"],[37,"1010"],[73,"0111"],[97,"1101"],[157,"1110"],[193,"0101"],[241,"0110"],[337,"1011"],[397,"1000"],[577,"1111"],[1129,"0011"],[1201,"0000"],[1321,"0100"],[2137,"1001"],[2689,"0001"],[3049,"0010"]]}
```
All 16 patterns occur; 61 hard primes in this range fail all four fixed shifts. The original two-identity claim cannot survive that. The original code's precise empirical total may include a fallback search and is not independently reproduced. There were also 10,000 direct comparison checks for N≤5000, testing the 3-count and 7-existence formulas against literal divisors of the reduced denominator square. These checks include both gcd branches.

## Cross-links
The archived [cylindrical divisor walk](https://github.com/eliottcassidy2000/math/blob/a12a308b50c144b9cfe0d41998ade60990f92938/research/erdos-straus-cylindrical-divisor-walk-safe-prime-gate.md) provides the centered exponent walk; [heterogeneous antipode matching](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/research/erdos-straus-mixed-pair-antipode-matching.md) tracks paired steps; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) warns against extrapolating modular coverage. The peer's [seven-small fixed threshold census](https://github.com/eliottcassidy2000/each-problem/commit/a6bce10ed063574d3d3cf68870ac6a92a6958668) obtains actual unbounded-height confinement, unlike a fixed finite list of shifts. The remaining Erdős–Straus issue is a certificate for an adaptive first denominator or genuinely complete new family; no unrestricted proof follows.
